import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FusionUsageWindowSchema = type({
  limit: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('Resolved allowance; null means unlimited.'),
  used: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe(
      'Best-effort enforcement counter; null means unavailable. Unlimited windows do not accumulate counts.',
    ),
  windowStart: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of the UTC calendar window.'),
  resetsAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Exclusive end of the UTC calendar window.'),
}).configure({ ref: 'FusionUsageWindow' })

export type FusionUsageWindow = typeof FusionUsageWindowSchema.infer

export const FusionUsageReadSchema = type({
  organizationId: 'string.uuid',
  freeCapsApplicable: type('boolean').describe(
    'Whether free tool-call allowances apply to this organization.',
  ),
  day: FusionUsageWindowSchema,
  month: FusionUsageWindowSchema,
}).configure({ ref: 'FusionUsageRead' })

export type FusionUsageRead = typeof FusionUsageReadSchema.infer

export const FusionSourceEnablementStateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  '+': 'reject',
}).configure({ ref: 'FusionSourceEnablementState' })

export type FusionSourceEnablementState = typeof FusionSourceEnablementStateSchema.infer

export const FusionSourceEnablementCreateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  '+': 'reject',
}).configure({ ref: 'FusionSourceEnablementCreate' })

export type FusionSourceEnablementCreate = typeof FusionSourceEnablementCreateSchema.infer

export const FusionSourceEnablementUpdateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  expectedState: FusionSourceEnablementStateSchema,
  '+': 'reject',
}).configure({ ref: 'FusionSourceEnablementUpdate' })

export type FusionSourceEnablementUpdate = typeof FusionSourceEnablementUpdateSchema.infer

export const ActorTypeSchema = type("'source' | 'destination'").configure({ ref: 'ActorType' })

export type ActorType = typeof ActorTypeSchema.infer

export const FusionSourceEnablementReadSchema = type({
  organizationId: 'string.uuid',
  workspaceId: 'string.uuid',
  actorId: 'string.uuid',
  actorType: ActorTypeSchema,
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  '+': 'reject',
}).configure({ ref: 'FusionSourceEnablementRead' })

export type FusionSourceEnablementRead = typeof FusionSourceEnablementReadSchema.infer

export const FusionDestinationEnablementStateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  enable_backfill: 'boolean',
  'backfill_start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    ),
  '+': 'reject',
}).configure({ ref: 'FusionDestinationEnablementState' })

export type FusionDestinationEnablementState = typeof FusionDestinationEnablementStateSchema.infer

export const FusionDestinationEnablementCreateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  enable_backfill: 'boolean',
  'backfill_start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    ),
  '+': 'reject',
}).configure({ ref: 'FusionDestinationEnablementCreate' })

export type FusionDestinationEnablementCreate = typeof FusionDestinationEnablementCreateSchema.infer

export const FusionDestinationEnablementUpdateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  enable_backfill: 'boolean',
  'backfill_start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    ),
  expectedState: FusionDestinationEnablementStateSchema,
  '+': 'reject',
}).configure({ ref: 'FusionDestinationEnablementUpdate' })

export type FusionDestinationEnablementUpdate = typeof FusionDestinationEnablementUpdateSchema.infer

export const FusionDestinationEnablementReadSchema = type({
  organizationId: 'string.uuid',
  workspaceId: 'string.uuid',
  actorId: 'string.uuid',
  actorType: ActorTypeSchema,
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  enable_backfill: 'boolean',
  'backfill_start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    ),
  '+': 'reject',
}).configure({ ref: 'FusionDestinationEnablementRead' })

export type FusionDestinationEnablementRead = typeof FusionDestinationEnablementReadSchema.infer

export const FusionConnectionEnablementStateSchema = type({
  enable_indexing: 'boolean',
  '+': 'reject',
}).configure({ ref: 'FusionConnectionEnablementState' })

export type FusionConnectionEnablementState = typeof FusionConnectionEnablementStateSchema.infer

export const FusionConnectionEnablementCreateSchema = type({
  enable_indexing: 'boolean',
  '+': 'reject',
}).configure({ ref: 'FusionConnectionEnablementCreate' })

export type FusionConnectionEnablementCreate = typeof FusionConnectionEnablementCreateSchema.infer

export const FusionConnectionEnablementUpdateSchema = type({
  enable_indexing: 'boolean',
  expectedState: FusionConnectionEnablementStateSchema,
  '+': 'reject',
}).configure({ ref: 'FusionConnectionEnablementUpdate' })

export type FusionConnectionEnablementUpdate = typeof FusionConnectionEnablementUpdateSchema.infer

export const FusionConnectionEnablementReadSchema = type({
  organizationId: 'string.uuid',
  workspaceId: 'string.uuid',
  connectionId: 'string.uuid',
  enable_indexing: 'boolean',
  '+': 'reject',
}).configure({ ref: 'FusionConnectionEnablementRead' })

export type FusionConnectionEnablementRead = typeof FusionConnectionEnablementReadSchema.infer

export const FusionEnablementResolveRequestSchema = type({
  organizationId: 'string.uuid',
  workspaceId: 'string.uuid',
  connectionId: 'string.uuid',
  sourceId: 'string.uuid',
  destinationId: 'string.uuid',
  dataplaneGroupId: 'string.uuid',
  workloadId: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'FusionEnablementResolveRequest' })

export type FusionEnablementResolveRequest = typeof FusionEnablementResolveRequestSchema.infer

export const FusionEnablementResolveResponseSchema = type({
  destinationEnvironment: type({ '[string]': 'string' }),
  injectAwsBootstrapCredentials: 'boolean',
  reason: "'rollout_disabled' | 'not_enabled' | 'enabled'",
}).configure({ ref: 'FusionEnablementResolveResponse' })

export type FusionEnablementResolveResponse = typeof FusionEnablementResolveResponseSchema.infer

export const PrivateLinkStatusSchema = type(
  "'creating' | 'pending_acceptance' | 'configuring' | 'available' | 'create_failed' | 'deleting' | 'delete_failed' | 'deleted'",
).configure({ ref: 'PrivateLinkStatus' })

export type PrivateLinkStatus = typeof PrivateLinkStatusSchema.infer

export const PrivateLinkServiceTypeSchema = type("'endpoint' | 'storage'").configure({
  ref: 'PrivateLinkServiceType',
})

export type PrivateLinkServiceType = typeof PrivateLinkServiceTypeSchema.infer

export const WorkspaceIdSchema = type('string.uuid').configure({ ref: 'WorkspaceId' })

export type WorkspaceId = typeof WorkspaceIdSchema.infer

export const EndpointPrivateLinkServiceConfigSchema = type({
  type: "'endpoint'",
  name: type('string')
    .and(/^com\.amazonaws\.vpce\.[a-z0-9-]+\.vpce-svc-[a-z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  region: type('string')
    .and(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/)
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
}).configure({ ref: 'EndpointPrivateLinkServiceConfig' })

export type EndpointPrivateLinkServiceConfig = typeof EndpointPrivateLinkServiceConfigSchema.infer

export const StoragePrivateLinkServiceConfigSchema = type({
  type: "'storage'",
  region: type('string')
    .and(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/)
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  bucket: type('string')
    .and(/^(?!.*\.\.)(?!\d+\.\d+\.\d+\.\d+$)[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/)
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
}).configure({ ref: 'StoragePrivateLinkServiceConfig' })

export type StoragePrivateLinkServiceConfig = typeof StoragePrivateLinkServiceConfigSchema.infer

export const PrivateLinkServiceConfigSchema = type(EndpointPrivateLinkServiceConfigSchema)
  .or(StoragePrivateLinkServiceConfigSchema)
  .describe('Variant config selected by the `type` field (endpoint or storage).')
  .configure({ ref: 'PrivateLinkServiceConfig' })

export type PrivateLinkServiceConfig = typeof PrivateLinkServiceConfigSchema.infer

export const PrivateLinkCreateRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  name: type('string')
    .and(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/)
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
  serviceConfig: PrivateLinkServiceConfigSchema,
}).configure({ ref: 'PrivateLinkCreateRequestBody' })

export type PrivateLinkCreateRequestBody = typeof PrivateLinkCreateRequestBodySchema.infer

export const PrivateLinkListRequestBodySchema = type({ workspaceId: WorkspaceIdSchema }).configure({
  ref: 'PrivateLinkListRequestBody',
})

export type PrivateLinkListRequestBody = typeof PrivateLinkListRequestBodySchema.infer

export const PrivateLinkListByStatusRequestBodySchema = type({
  status: PrivateLinkStatusSchema,
}).configure({ ref: 'PrivateLinkListByStatusRequestBody' })

export type PrivateLinkListByStatusRequestBody =
  typeof PrivateLinkListByStatusRequestBodySchema.infer

export const PrivateLinkIdRequestBodySchema = type({
  privateLinkId: 'string.uuid',
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'PrivateLinkIdRequestBody' })

export type PrivateLinkIdRequestBody = typeof PrivateLinkIdRequestBodySchema.infer

export const PrivateLinkInternalIdRequestBodySchema = type({ privateLinkId: 'string.uuid' })
  .describe('Internal-only — admin-authenticated lookups by private link id (e.g. infra-worker).')
  .configure({ ref: 'PrivateLinkInternalIdRequestBody' })

export type PrivateLinkInternalIdRequestBody = typeof PrivateLinkInternalIdRequestBodySchema.infer

export const PrivateLinkUpdateRequestBodySchema = type({
  privateLinkId: 'string.uuid',
  'status?': PrivateLinkStatusSchema,
  'endpointId?': 'string',
  'dnsName?': 'string',
  'scopedConfigurationId?': 'string.uuid',
  'clearScopedConfigurationId?': 'boolean',
})
  .describe(
    'Internal-only — partial update used by infra-worker activities. Only the supplied fields are written.\nSet `clearScopedConfigurationId: true` to null out the existing scoped configuration reference\n(mutually exclusive with `scopedConfigurationId`).\n',
  )
  .configure({ ref: 'PrivateLinkUpdateRequestBody' })

export type PrivateLinkUpdateRequestBody = typeof PrivateLinkUpdateRequestBodySchema.infer

export const PrivateLinkReadSchema = type({
  id: 'string.uuid',
  workspaceId: WorkspaceIdSchema,
  dataplaneGroupId: 'string.uuid',
  'dataplaneRegion?': type('string').describe(
    "Region where the private link's VPC endpoint is deployed.",
  ),
  name: 'string',
  status: PrivateLinkStatusSchema,
  serviceConfig: PrivateLinkServiceConfigSchema,
  'endpointId?': 'string',
  'dnsName?': 'string',
  'scopedConfigurationId?': 'string.uuid',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'PrivateLinkRead' })

export type PrivateLinkRead = typeof PrivateLinkReadSchema.infer

export const PrivateLinkReadListSchema = type({
  privateLinks: type(PrivateLinkReadSchema).array(),
}).configure({ ref: 'PrivateLinkReadList' })

export type PrivateLinkReadList = typeof PrivateLinkReadListSchema.infer

export const ScopedConfigurationReadSchema = type({
  'id?': 'string',
  'value?': 'string',
  'value_name?': 'string',
  'description?': 'string',
  'reference_url?': 'string',
  'config_key?': 'string',
  'resource_id?': 'string',
  'resource_name?': 'string',
  'resource_type?': 'string',
  'scope_id?': 'string',
  'scope_type?': 'string',
  'scope_name?': 'string',
  'origin?': 'string',
  'origin_type?': 'string',
  'origin_name?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).configure({ ref: 'ScopedConfigurationRead' })

export type ScopedConfigurationRead = typeof ScopedConfigurationReadSchema.infer

export const ScopedConfigurationListRequestBodySchema = type({
  'config_key?': type('string').describe('Key of the configuration to filter by'),
  'origin_type?': type('string').describe('Type of origin to filter by'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .narrow((data) => Object.keys(data).length <= 1)
  .configure({ ref: 'ScopedConfigurationListRequestBody' })

export type ScopedConfigurationListRequestBody =
  typeof ScopedConfigurationListRequestBodySchema.infer

export const ScopedConfigurationListResponseSchema = type({
  'scopedConfigurations?': type(ScopedConfigurationReadSchema).array(),
}).configure({ ref: 'ScopedConfigurationListResponse' })

export type ScopedConfigurationListResponse = typeof ScopedConfigurationListResponseSchema.infer

export const ScopedConfigurationCreateRequestBodySchema = type({
  value: 'string',
  'description?': 'string',
  'reference_url?': 'string',
  config_key: 'string',
  'resource_id?': 'string',
  'resource_type?': 'string',
  scope_id: 'string',
  scope_type: 'string',
  origin: 'string',
  origin_type: 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).configure({ ref: 'ScopedConfigurationCreateRequestBody' })

export type ScopedConfigurationCreateRequestBody =
  typeof ScopedConfigurationCreateRequestBodySchema.infer

export const ScopedConfigurationCreateResponseSchema = type({
  'data?': ScopedConfigurationReadSchema,
}).configure({ ref: 'ScopedConfigurationCreateResponse' })

export type ScopedConfigurationCreateResponse = typeof ScopedConfigurationCreateResponseSchema.infer

export const ScopedConfigurationContextRequestBodySchema = type({
  config_key: 'string',
  resource_id: 'string.uuid',
  resource_type: 'string',
  scope_id: 'string.uuid',
  scope_type: 'string',
}).configure({ ref: 'ScopedConfigurationContextRequestBody' })

export type ScopedConfigurationContextRequestBody =
  typeof ScopedConfigurationContextRequestBodySchema.infer

export const ScopedConfigurationContextResponseSchema = type({
  'activeConfiguration?': ScopedConfigurationReadSchema,
  'ancestorConfigurations?': type(ScopedConfigurationReadSchema)
    .array()
    .describe(
      'List of configurations that have been created that will get overridden by the scope currently being configured.',
    ),
  'descendantConfigurations?': type(ScopedConfigurationReadSchema)
    .array()
    .describe(
      'List of configurations that have been created that will override the scope currently being configured.',
    ),
}).configure({ ref: 'ScopedConfigurationContextResponse' })

export type ScopedConfigurationContextResponse =
  typeof ScopedConfigurationContextResponseSchema.infer

export const ScopedConfigurationReadRequestBodySchema = type({
  scopedConfigurationId: 'string.uuid',
}).configure({ ref: 'ScopedConfigurationReadRequestBody' })

export type ScopedConfigurationReadRequestBody =
  typeof ScopedConfigurationReadRequestBodySchema.infer

export const ScopedConfigurationReadResponseSchema = type({
  'data?': ScopedConfigurationReadSchema,
}).configure({ ref: 'ScopedConfigurationReadResponse' })

export type ScopedConfigurationReadResponse = typeof ScopedConfigurationReadResponseSchema.infer

export const ScopedConfigurationUpdateRequestBodySchema = type({
  scopedConfigurationId: 'string.uuid',
  data: ScopedConfigurationCreateRequestBodySchema,
}).configure({ ref: 'ScopedConfigurationUpdateRequestBody' })

export type ScopedConfigurationUpdateRequestBody =
  typeof ScopedConfigurationUpdateRequestBodySchema.infer

export const ScopedConfigurationUpdateResponseSchema = type({
  'data?': ScopedConfigurationReadSchema,
}).configure({ ref: 'ScopedConfigurationUpdateResponse' })

export type ScopedConfigurationUpdateResponse = typeof ScopedConfigurationUpdateResponseSchema.infer

export const ScopedConfigurationDeleteRequestBodySchema = type({
  scopedConfigurationId: 'string.uuid',
}).configure({ ref: 'ScopedConfigurationDeleteRequestBody' })

export type ScopedConfigurationDeleteRequestBody =
  typeof ScopedConfigurationDeleteRequestBodySchema.infer

export const ScopedConfigurationDeleteResponseSchema = type({
  'scopedConfigurationId?': 'string.uuid',
}).configure({ ref: 'ScopedConfigurationDeleteResponse' })

export type ScopedConfigurationDeleteResponse = typeof ScopedConfigurationDeleteResponseSchema.infer

export const ConnectorRolloutStateSchema = type(
  "'initialized' | 'workflow_started' | 'in_progress' | 'paused' | 'finalizing' | 'succeeded' | 'errored' | 'failed_rolled_back' | 'canceled'",
).configure({ ref: 'ConnectorRolloutState' })

export type ConnectorRolloutState = typeof ConnectorRolloutStateSchema.infer

export const ConnectorRolloutStrategySchema = type(
  "'manual' | 'automated' | 'overridden'",
).configure({ ref: 'ConnectorRolloutStrategy' })

export type ConnectorRolloutStrategy = typeof ConnectorRolloutStrategySchema.infer

export const ConnectorRolloutActorSelectionInfoSchema = type({
  num_actors: 'number.integer',
  num_actors_eligible_or_already_pinned: 'number.integer',
  num_pinned_to_connector_rollout: 'number.integer',
}).configure({ ref: 'ConnectorRolloutActorSelectionInfo' })

export type ConnectorRolloutActorSelectionInfo =
  typeof ConnectorRolloutActorSelectionInfoSchema.infer

export const ConnectorRolloutActorSyncInfoSchema = type({
  actor_id: 'string.uuid',
  num_succeeded: 'number.integer',
  num_failed: 'number.integer',
  num_connections: 'number.integer',
}).configure({ ref: 'ConnectorRolloutActorSyncInfo' })

export type ConnectorRolloutActorSyncInfo = typeof ConnectorRolloutActorSyncInfoSchema.infer

export const CustomerTierSchema = type("'TIER_0' | 'TIER_1' | 'TIER_2' | 'ALL'").configure({
  ref: 'CustomerTier',
})

export type CustomerTier = typeof CustomerTierSchema.infer

export const ConnectorRolloutReadSchema = type({
  'docker_repository?': 'string',
  'docker_image_tag?': 'string',
  id: 'string.uuid',
  'workflow_run_id?': 'string',
  actor_definition_id: 'string.uuid',
  release_candidate_version_id: 'string.uuid',
  'initial_version_id?': 'string.uuid',
  state: ConnectorRolloutStateSchema,
  'initial_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'current_target_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'final_target_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'has_breaking_changes?': 'boolean',
  'max_step_wait_time_mins?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  'updated_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error_msg?': 'string',
  'failed_reason?': 'string',
  'paused_reason?': 'string',
  'rollout_strategy?': ConnectorRolloutStrategySchema,
  'actor_selection_info?': ConnectorRolloutActorSelectionInfoSchema,
  'actor_syncs?': type({ '[string]': ConnectorRolloutActorSyncInfoSchema }),
  'tier?': CustomerTierSchema,
  'tag?': 'string',
}).configure({ ref: 'ConnectorRolloutRead' })

export type ConnectorRolloutRead = typeof ConnectorRolloutReadSchema.infer

export const ConnectorRolloutStateTerminalSchema = type(
  "'succeeded' | 'failed_rolled_back' | 'canceled'",
).configure({ ref: 'ConnectorRolloutStateTerminal' })

export type ConnectorRolloutStateTerminal = typeof ConnectorRolloutStateTerminalSchema.infer

export const ConnectorRolloutTierFilterSchema = type({ 'tier?': CustomerTierSchema }).configure({
  ref: 'ConnectorRolloutTierFilter',
})

export type ConnectorRolloutTierFilter = typeof ConnectorRolloutTierFilterSchema.infer

export const ConnectorRolloutJobBypassFilterSchema = type({
  'shouldIgnoreJobs?': 'boolean',
}).configure({ ref: 'ConnectorRolloutJobBypassFilter' })

export type ConnectorRolloutJobBypassFilter = typeof ConnectorRolloutJobBypassFilterSchema.infer

export const ConnectorRolloutFiltersSchema = type({
  'tierFilter?': ConnectorRolloutTierFilterSchema,
  'jobBypassFilter?': ConnectorRolloutJobBypassFilterSchema,
}).configure({ ref: 'ConnectorRolloutFilters' })

export type ConnectorRolloutFilters = typeof ConnectorRolloutFiltersSchema.infer

export const ConnectorRolloutListRequestBodySchema = type({
  'docker_repository?': 'string',
  docker_image_tag: 'string',
  actor_definition_id: 'string.uuid',
}).configure({ ref: 'ConnectorRolloutListRequestBody' })

export type ConnectorRolloutListRequestBody = typeof ConnectorRolloutListRequestBodySchema.infer

export const ConnectorRolloutListByActorDefinitionIdRequestBodySchema = type({
  actor_definition_id: 'string.uuid',
}).configure({ ref: 'ConnectorRolloutListByActorDefinitionIdRequestBody' })

export type ConnectorRolloutListByActorDefinitionIdRequestBody =
  typeof ConnectorRolloutListByActorDefinitionIdRequestBodySchema.infer

export const ConnectorRolloutListResponseSchema = type({
  'connectorRollouts?': type(ConnectorRolloutReadSchema).array(),
}).configure({ ref: 'ConnectorRolloutListResponse' })

export type ConnectorRolloutListResponse = typeof ConnectorRolloutListResponseSchema.infer

export const ConnectorRolloutReadRequestBodySchema = type({ id: 'string.uuid' }).configure({
  ref: 'ConnectorRolloutReadRequestBody',
})

export type ConnectorRolloutReadRequestBody = typeof ConnectorRolloutReadRequestBodySchema.infer

export const ConnectorRolloutReadResponseSchema = type({
  data: ConnectorRolloutReadSchema,
}).configure({ ref: 'ConnectorRolloutReadResponse' })

export type ConnectorRolloutReadResponse = typeof ConnectorRolloutReadResponseSchema.infer

export const ConnectorRolloutStartRequestBodySchema = type({
  id: 'string.uuid',
  workflow_run_id: 'string',
  rollout_strategy: ConnectorRolloutStrategySchema,
  'updated_by?': 'string.uuid',
  'migrate_pins?': 'boolean',
}).configure({ ref: 'ConnectorRolloutStartRequestBody' })

export type ConnectorRolloutStartRequestBody = typeof ConnectorRolloutStartRequestBodySchema.infer

export const ConnectorRolloutStartResponseSchema = type({
  data: ConnectorRolloutReadSchema,
}).configure({ ref: 'ConnectorRolloutStartResponse' })

export type ConnectorRolloutStartResponse = typeof ConnectorRolloutStartResponseSchema.infer

export const ActorIdSchema = type('string.uuid')
  .describe('A unique identifier for an actor.')
  .configure({ ref: 'ActorId' })

export type ActorId = typeof ActorIdSchema.infer

export const ConnectorRolloutRequestBodySchema = type({
  id: 'string.uuid',
  'actor_ids?': type(ActorIdSchema).array(),
  'target_percentage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  rollout_strategy: ConnectorRolloutStrategySchema,
  'updated_by?': 'string.uuid',
}).configure({ ref: 'ConnectorRolloutRequestBody' })

export type ConnectorRolloutRequestBody = typeof ConnectorRolloutRequestBodySchema.infer

export const ConnectorRolloutResponseSchema = type({ data: ConnectorRolloutReadSchema }).configure({
  ref: 'ConnectorRolloutResponse',
})

export type ConnectorRolloutResponse = typeof ConnectorRolloutResponseSchema.infer

export const ConnectorRolloutUpdateStateRequestBodySchema = type({
  'id?': 'string.uuid',
  'docker_repository?': 'string',
  'docker_image_tag?': 'string',
  'actor_definition_id?': 'string.uuid',
  state: ConnectorRolloutStateSchema,
  'error_msg?': 'string',
  'failed_reason?': 'string',
  'paused_reason?': 'string',
  'updated_by?': 'string.uuid',
}).configure({ ref: 'ConnectorRolloutUpdateStateRequestBody' })

export type ConnectorRolloutUpdateStateRequestBody =
  typeof ConnectorRolloutUpdateStateRequestBodySchema.infer

export const ConnectorRolloutFinalizeRequestBodySchema = type({
  id: 'string.uuid',
  state: ConnectorRolloutStateTerminalSchema,
  'error_msg?': 'string',
  'failed_reason?': 'string',
  rollout_strategy: ConnectorRolloutStrategySchema,
  'updated_by?': 'string.uuid',
  'retain_pins_on_cancellation?': 'boolean',
}).configure({ ref: 'ConnectorRolloutFinalizeRequestBody' })

export type ConnectorRolloutFinalizeRequestBody =
  typeof ConnectorRolloutFinalizeRequestBodySchema.infer

export const ConnectorRolloutGetActorSyncInfoRequestBodySchema = type({
  id: 'string.uuid',
}).configure({ ref: 'ConnectorRolloutGetActorSyncInfoRequestBody' })

export type ConnectorRolloutGetActorSyncInfoRequestBody =
  typeof ConnectorRolloutGetActorSyncInfoRequestBodySchema.infer

export const ConnectorRolloutActorSyncInfoResponseSchema = type({
  data: type({
    'actor_selection_info?': ConnectorRolloutActorSelectionInfoSchema,
    'syncs?': type({ '[string]': ConnectorRolloutActorSyncInfoSchema }),
  }),
}).configure({ ref: 'ConnectorRolloutActorSyncInfoResponse' })

export type ConnectorRolloutActorSyncInfoResponse =
  typeof ConnectorRolloutActorSyncInfoResponseSchema.infer

export const ConnectorRolloutManualRolloutResponseSchema = type({
  'status?': 'string',
  data: 'unknown',
}).configure({ ref: 'ConnectorRolloutManualRolloutResponse' })

export type ConnectorRolloutManualRolloutResponse =
  typeof ConnectorRolloutManualRolloutResponseSchema.infer

export const ConnectorRolloutManualFinalizeResponseSchema = type({
  'status?': 'string',
  data: 'unknown',
}).configure({ ref: 'ConnectorRolloutManualFinalizeResponse' })

export type ConnectorRolloutManualFinalizeResponse =
  typeof ConnectorRolloutManualFinalizeResponseSchema.infer

export const ConnectorRolloutFinalizeResponseSchema = type({
  data: ConnectorRolloutReadSchema,
}).configure({ ref: 'ConnectorRolloutFinalizeResponse' })

export type ConnectorRolloutFinalizeResponse = typeof ConnectorRolloutFinalizeResponseSchema.infer

export const ConnectorRolloutManualStartRequestBodySchema = type({
  docker_repository: 'string',
  docker_image_tag: 'string',
  actor_definition_id: 'string.uuid',
  updated_by: 'string.uuid',
  rollout_strategy: ConnectorRolloutStrategySchema,
  'initial_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'final_target_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'migrate_pins?': 'boolean',
  'filters?': ConnectorRolloutFiltersSchema,
}).configure({ ref: 'ConnectorRolloutManualStartRequestBody' })

export type ConnectorRolloutManualStartRequestBody =
  typeof ConnectorRolloutManualStartRequestBodySchema.infer

export const ConnectorRolloutManualRolloutRequestBodySchema = type({
  docker_repository: 'string',
  docker_image_tag: 'string',
  actor_definition_id: 'string.uuid',
  id: 'string.uuid',
  updated_by: 'string.uuid',
  'actor_ids?': type(ActorIdSchema).array(),
  'target_percentage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  'migrate_pins?': 'boolean',
  'filters?': ConnectorRolloutFiltersSchema,
}).configure({ ref: 'ConnectorRolloutManualRolloutRequestBody' })

export type ConnectorRolloutManualRolloutRequestBody =
  typeof ConnectorRolloutManualRolloutRequestBodySchema.infer

export const ConnectorRolloutManualFinalizeRequestBodySchema = type({
  docker_repository: 'string',
  docker_image_tag: 'string',
  actor_definition_id: 'string.uuid',
  id: 'string.uuid',
  updated_by: 'string.uuid',
  state: ConnectorRolloutStateTerminalSchema,
  'error_msg?': 'string',
  'failed_reason?': 'string',
  'retain_pins_on_cancellation?': 'boolean',
}).configure({ ref: 'ConnectorRolloutManualFinalizeRequestBody' })

export type ConnectorRolloutManualFinalizeRequestBody =
  typeof ConnectorRolloutManualFinalizeRequestBodySchema.infer

export const OrganizationIsEntitledRequestBodySchema = type({
  organization_id: 'string.uuid',
  feature_id: 'string',
}).configure({ ref: 'OrganizationIsEntitledRequestBody' })

export type OrganizationIsEntitledRequestBody = typeof OrganizationIsEntitledRequestBodySchema.infer

export const OrganizationIsEntitledResponseSchema = type({
  feature_id: 'string',
  is_entitled: 'boolean',
  'access_denied_reason?': 'string',
  'feature_name?': 'string',
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of a numeric entitlement with a finite value. Null for boolean entitlements, unlimited numeric entitlements, and entitlements that are not granted.',
    ),
  'is_unlimited?': type('boolean').describe(
    'True when the entitlement is a granted numeric entitlement that is unlimited.',
  ),
}).configure({ ref: 'OrganizationIsEntitledResponse' })

export type OrganizationIsEntitledResponse = typeof OrganizationIsEntitledResponseSchema.infer

export const GetEntitlementsByOrganizationIdRequestBodySchema = type({
  organization_id: 'string.uuid',
}).configure({ ref: 'GetEntitlementsByOrganizationIdRequestBody' })

export type GetEntitlementsByOrganizationIdRequestBody =
  typeof GetEntitlementsByOrganizationIdRequestBodySchema.infer

export const GetEntitlementsByOrganizationIdResponseSchema = type({
  entitlements: type(OrganizationIsEntitledResponseSchema).array(),
}).configure({ ref: 'GetEntitlementsByOrganizationIdResponse' })

export type GetEntitlementsByOrganizationIdResponse =
  typeof GetEntitlementsByOrganizationIdResponseSchema.infer

export const EntitlementPlanInfoSchema = type({ plan_id: 'string', plan_name: 'string' }).configure(
  { ref: 'EntitlementPlanInfo' },
)

export type EntitlementPlanInfo = typeof EntitlementPlanInfoSchema.infer

export const ListAllEntitlementPlansResponseSchema = type({
  plans: type(EntitlementPlanInfoSchema).array(),
}).configure({ ref: 'ListAllEntitlementPlansResponse' })

export type ListAllEntitlementPlansResponse = typeof ListAllEntitlementPlansResponseSchema.infer

export const UpdateOrganizationEntitlementPlanRequestBodySchema = type({
  organization_id: 'string.uuid',
  plan_name:
    "'CORE' | 'STANDARD' | 'STANDARD_TRIAL' | 'PRO' | 'PARTNER' | 'POV' | 'FLEX' | 'EMBEDDED_PAYG' | 'EMBEDDED_ANNUAL_COMMITMENT'",
}).configure({ ref: 'UpdateOrganizationEntitlementPlanRequestBody' })

export type UpdateOrganizationEntitlementPlanRequestBody =
  typeof UpdateOrganizationEntitlementPlanRequestBodySchema.infer

export const UpdateOrganizationEntitlementPlanResponseSchema = type({
  organization_id: 'string.uuid',
  plan_name: 'string',
}).configure({ ref: 'UpdateOrganizationEntitlementPlanResponse' })

export type UpdateOrganizationEntitlementPlanResponse =
  typeof UpdateOrganizationEntitlementPlanResponseSchema.infer

export const DomainVerificationCreateRequestBodySchema = type({
  organizationId: 'string.uuid',
  domain: 'string',
}).configure({ ref: 'DomainVerificationCreateRequestBody' })

export type DomainVerificationCreateRequestBody =
  typeof DomainVerificationCreateRequestBodySchema.infer

export const DomainVerificationResponseSchema = type({
  id: 'string.uuid',
  organizationId: 'string.uuid',
  domain: 'string',
  verificationMethod: "'DNS_TXT' | 'LEGACY'",
  status: "'PENDING' | 'VERIFIED' | 'FAILED' | 'EXPIRED'",
  'dnsRecordName?': 'string | null',
  'dnsRecordValue?': 'string | null',
  attempts: 'number.integer',
  'expiresAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'verifiedAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'lastCheckedAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'DomainVerificationResponse' })

export type DomainVerificationResponse = typeof DomainVerificationResponseSchema.infer

export const DomainVerificationListResponseSchema = type({
  domainVerifications: type(DomainVerificationResponseSchema).array(),
}).configure({ ref: 'DomainVerificationListResponse' })

export type DomainVerificationListResponse = typeof DomainVerificationListResponseSchema.infer

export const AirbyteReleaseCreateRequestBodySchema = type({
  version: type('string').describe('Published application version, such as 2.1.0.'),
  sourceCommit: type('string').describe('Full commit SHA the release was built from.'),
  publishedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When chart publication completed.'),
}).configure({ ref: 'AirbyteReleaseCreateRequestBody' })

export type AirbyteReleaseCreateRequestBody = typeof AirbyteReleaseCreateRequestBodySchema.infer

export const AirbyteReleaseReadSchema = type({
  version: type('string').describe('Published application version, such as 2.1.0.'),
  sourceCommit: type('string').describe('Full commit SHA the release was built from.'),
  publishedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When chart publication completed.'),
}).configure({ ref: 'AirbyteReleaseRead' })

export type AirbyteReleaseRead = typeof AirbyteReleaseReadSchema.infer

export const CustomerIdSchema = type('string.uuid').configure({ ref: 'CustomerId' })

export type CustomerId = typeof CustomerIdSchema.infer

export const NotificationTypeSchema = type("'slack' | 'customerio'").configure({
  ref: 'NotificationType',
})

export type NotificationType = typeof NotificationTypeSchema.infer

export const SlackNotificationConfigurationSchema = type({ webhook: 'string' }).configure({
  ref: 'SlackNotificationConfiguration',
})

export type SlackNotificationConfiguration = typeof SlackNotificationConfigurationSchema.infer

export const CustomerioNotificationConfigurationSchema = type({}).configure({
  ref: 'CustomerioNotificationConfiguration',
})

export type CustomerioNotificationConfiguration =
  typeof CustomerioNotificationConfigurationSchema.infer

export const NotificationSchema = type({
  notificationType: NotificationTypeSchema,
  sendOnSuccess: 'boolean',
  sendOnFailure: 'boolean',
  'slackConfiguration?': SlackNotificationConfigurationSchema,
  'customerioConfiguration?': CustomerioNotificationConfigurationSchema,
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const NotificationItemSchema = type({
  'notificationType?': type(NotificationTypeSchema).array(),
  'slackConfiguration?': SlackNotificationConfigurationSchema,
  'customerioConfiguration?': CustomerioNotificationConfigurationSchema,
}).configure({ ref: 'NotificationItem' })

export type NotificationItem = typeof NotificationItemSchema.infer

export const NotificationSettingsSchema = type({
  'sendOnSuccess?': NotificationItemSchema,
  'sendOnFailure?': NotificationItemSchema,
  'sendOnSyncDisabled?': NotificationItemSchema,
  'sendOnSyncDisabledWarning?': NotificationItemSchema,
  'sendOnConnectionUpdate?': NotificationItemSchema,
  'sendOnConnectionUpdateActionRequired?': NotificationItemSchema,
  'sendOnBreakingChangeWarning?': NotificationItemSchema,
  'sendOnBreakingChangeSyncsDisabled?': NotificationItemSchema,
  'sendOnConnectionSyncQueued?': NotificationItemSchema,
}).configure({ ref: 'NotificationSettings' })

export type NotificationSettings = typeof NotificationSettingsSchema.infer

export const WebhookConfigWriteSchema = type({
  'id?': type('string.uuid').describe(
    'ID of an existing webhook configuration in this workspace. Omit when creating a configuration.',
  ),
  'name?': type('string').describe('human readable name for this webhook e.g. for UI display.'),
  'authToken?': type('string').describe(
    'an auth token, to be passed as the value for an HTTP Authorization header. Omit when updating to preserve the existing token.',
  ),
  'validationUrl?': type('string').describe(
    'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
  ),
  'customDbtHost?': type('string').describe(
    'if the webhook is of type DBT_CLOUD, this value will be used to construct the execution URL',
  ),
}).configure({ ref: 'WebhookConfigWrite' })

export type WebhookConfigWrite = typeof WebhookConfigWriteSchema.infer

export const OrganizationIdSchema = type('string.uuid').configure({ ref: 'OrganizationId' })

export type OrganizationId = typeof OrganizationIdSchema.infer

export const WorkspaceCreateSchema = type({
  'email?': 'string.email',
  'anonymousDataCollection?': 'boolean',
  name: 'string',
  'news?': 'boolean',
  'securityUpdates?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'notificationSettings?': NotificationSettingsSchema,
  'displaySetupWizard?': 'boolean',
  'dataplaneGroupId?': 'string.uuid',
  'webhookConfigs?': type(WebhookConfigWriteSchema).array(),
  organizationId: OrganizationIdSchema,
}).configure({ ref: 'WorkspaceCreate' })

export type WorkspaceCreate = typeof WorkspaceCreateSchema.infer

export const WorkspaceCreateWithIdSchema = type({
  id: 'string.uuid',
  'email?': 'string.email',
  'anonymousDataCollection?': 'boolean',
  name: 'string',
  'news?': 'boolean',
  'securityUpdates?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'notificationSettings?': NotificationSettingsSchema,
  'displaySetupWizard?': 'boolean',
  'dataplaneGroupId?': 'string.uuid',
  'webhookConfigs?': type(WebhookConfigWriteSchema).array(),
  'organizationId?': OrganizationIdSchema.describe(
    "Required by create_if_not_exist. Absent when bootstrapping a new user's first workspace, which finds or creates the user's organization.",
  ),
}).configure({ ref: 'WorkspaceCreateWithId' })

export type WorkspaceCreateWithId = typeof WorkspaceCreateWithIdSchema.infer

export const NotificationTriggerSchema = type(
  "'sync_success' | 'sync_failure' | 'sync_disabled' | 'sync_disabled_warning' | 'connection_update' | 'connection_update_action_required' | 'breaking_change_warning' | 'breaking_change_syncs_disabled' | 'connection_sync_queued'",
).configure({ ref: 'NotificationTrigger' })

export type NotificationTrigger = typeof NotificationTriggerSchema.infer

export const NotificationReadSchema = type({
  status: "'succeeded' | 'failed'",
  'message?': 'string',
}).configure({ ref: 'NotificationRead' })

export type NotificationRead = typeof NotificationReadSchema.infer

export const WorkspaceIdRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  'includeTombstone?': 'boolean',
}).configure({ ref: 'WorkspaceIdRequestBody' })

export type WorkspaceIdRequestBody = typeof WorkspaceIdRequestBodySchema.infer

export const WorkspaceIdActorDefinitionRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  'includeTombstone?': 'boolean',
  'filterByUsed?': 'boolean',
}).configure({ ref: 'WorkspaceIdActorDefinitionRequestBody' })

export type WorkspaceIdActorDefinitionRequestBody =
  typeof WorkspaceIdActorDefinitionRequestBodySchema.infer

export const PaginationSchema = type({
  'pageSize?': 'number.integer',
  'rowOffset?': 'number.integer',
}).configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const TagIdSchema = type('string.uuid').configure({ ref: 'TagId' })

export type TagId = typeof TagIdSchema.infer

export const ListConnectionsForWorkspacesRequestBodySchema = type({
  workspaceIds: type(WorkspaceIdSchema).array(),
  userId: 'string.uuid',
  'pagination?': PaginationSchema,
  'includeDeleted?': 'boolean',
  'tagIds?': type(TagIdSchema).array(),
}).configure({ ref: 'ListConnectionsForWorkspacesRequestBody' })

export type ListConnectionsForWorkspacesRequestBody =
  typeof ListConnectionsForWorkspacesRequestBodySchema.infer

export const ListResourcesForWorkspacesRequestBodySchema = type({
  workspaceIds: type(WorkspaceIdSchema).array(),
  'includeDeleted?': 'boolean',
  pagination: PaginationSchema,
  'nameContains?': 'string',
}).configure({ ref: 'ListResourcesForWorkspacesRequestBody' })

export type ListResourcesForWorkspacesRequestBody =
  typeof ListResourcesForWorkspacesRequestBodySchema.infer

export const WebhookConfigReadSchema = type({
  id: 'string.uuid',
  'name?': type('string').describe('human-readable name e.g. for display in UI'),
  'customDbtHost?': type('string').describe(
    'If this is a dbt Cloud webhook, this is the custom host',
  ),
})
  .describe('the readable info for a webhook config; omits sensitive info e.g. auth token')
  .configure({ ref: 'WebhookConfigRead' })

export type WebhookConfigRead = typeof WebhookConfigReadSchema.infer

export const LimitSchema = type({
  current: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when the dimension has no limit.'),
}).configure({ ref: 'Limit' })

export type Limit = typeof LimitSchema.infer

export const WorkspaceLimitsSchema = type({
  sources: LimitSchema,
  destinations: LimitSchema,
  activeConnections: LimitSchema,
}).configure({ ref: 'WorkspaceLimits' })

export type WorkspaceLimits = typeof WorkspaceLimitsSchema.infer

export const WorkspaceReadSchema = type({
  workspaceId: WorkspaceIdSchema,
  customerId: CustomerIdSchema,
  'email?': 'string.email',
  name: 'string',
  slug: 'string',
  initialSetupComplete: 'boolean',
  'displaySetupWizard?': 'boolean',
  'anonymousDataCollection?': 'boolean',
  'news?': 'boolean',
  'securityUpdates?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'notificationSettings?': NotificationSettingsSchema,
  'firstCompletedSync?': 'boolean',
  'feedbackDone?': 'boolean',
  'dataplaneGroupId?': 'string.uuid',
  'webhookConfigs?': type(WebhookConfigReadSchema).array(),
  organizationId: OrganizationIdSchema,
  'tombstone?': 'boolean',
  'workspaceLimits?': WorkspaceLimitsSchema,
}).configure({ ref: 'WorkspaceRead' })

export type WorkspaceRead = typeof WorkspaceReadSchema.infer

export const WorkspaceReadListSchema = type({
  workspaces: type(WorkspaceReadSchema).array(),
  'total_workspace_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total number of non-deleted workspaces in the organization, ignoring pagination and keyword filtering. Only populated by organization-scoped list operations.',
    ),
}).configure({ ref: 'WorkspaceReadList' })

export type WorkspaceReadList = typeof WorkspaceReadListSchema.infer

export const TimeWindowRequestBodySchema = type({
  timeWindowInHours: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Time window value (in hours), e.g. 48',
  ),
})
  .describe(
    'Input to filter workspaces with most recently running jobs within the given time window',
  )
  .configure({ ref: 'TimeWindowRequestBody' })

export type TimeWindowRequestBody = typeof TimeWindowRequestBodySchema.infer

export const WorkspaceIdListSchema = type({ workspaceIds: type(WorkspaceIdSchema).array() })
  .describe('List of workspace IDs')
  .configure({ ref: 'WorkspaceIdList' })

export type WorkspaceIdList = typeof WorkspaceIdListSchema.infer

export const WorkspaceUpdateNameSchema = type({
  workspaceId: WorkspaceIdSchema,
  name: 'string',
}).configure({ ref: 'WorkspaceUpdateName' })

export type WorkspaceUpdateName = typeof WorkspaceUpdateNameSchema.infer

export const WorkspaceUpdateOrganizationSchema = type({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
}).configure({ ref: 'WorkspaceUpdateOrganization' })

export type WorkspaceUpdateOrganization = typeof WorkspaceUpdateOrganizationSchema.infer

export const EmailNotificationConfigSchema = type({ 'enabled?': 'boolean' })
  .describe('Configures an email notification.')
  .configure({ ref: 'EmailNotificationConfig' })

export type EmailNotificationConfig = typeof EmailNotificationConfigSchema.infer

export const WebhookNotificationConfigSchema = type({ 'enabled?': 'boolean', 'url?': 'string' })
  .describe('Configures a webhook notification.')
  .configure({ ref: 'WebhookNotificationConfig' })

export type WebhookNotificationConfig = typeof WebhookNotificationConfigSchema.infer

export const NotificationConfigSchema = type({
  'email?': EmailNotificationConfigSchema,
  'webhook?': WebhookNotificationConfigSchema,
})
  .describe('Configures a notification.')
  .configure({ ref: 'NotificationConfig' })

export type NotificationConfig = typeof NotificationConfigSchema.infer

export const NotificationsConfigSchema = type({
  'failure?': NotificationConfigSchema,
  'success?': NotificationConfigSchema,
  'connectionUpdate?': NotificationConfigSchema,
  'connectionUpdateActionRequired?': NotificationConfigSchema,
  'syncDisabled?': NotificationConfigSchema,
  'syncDisabledWarning?': NotificationConfigSchema,
})
  .describe('Configures workspace notifications.')
  .configure({ ref: 'NotificationsConfig' })

export type NotificationsConfig = typeof NotificationsConfigSchema.infer

export const WorkspaceUpdateSchema = type({
  workspaceId: WorkspaceIdSchema,
  'name?': 'string',
  'email?': 'string.email',
  'initialSetupComplete?': 'boolean',
  'displaySetupWizard?': 'boolean',
  'anonymousDataCollection?': 'boolean',
  'news?': 'boolean',
  'securityUpdates?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'notificationSettings?': NotificationSettingsSchema,
  'notificationsConfig?': NotificationsConfigSchema,
  'dataplaneGroupId?': 'string.uuid',
  'webhookConfigs?': type(type(WebhookConfigWriteSchema).array())
    .or('null')
    .describe(
      'Omit or set to null to preserve current webhook configurations. An empty list removes all configurations.',
    ),
})
  .describe(
    'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  )
  .configure({ ref: 'WorkspaceUpdate' })

export type WorkspaceUpdate = typeof WorkspaceUpdateSchema.infer

export const WorkspaceGetDbtJobsRequestSchema = type({
  workspaceId: WorkspaceIdSchema,
  dbtConfigId: type('string.uuid').describe(
    'The config id associated with the dbt Cloud config, references the webhookConfigId in the core API.',
  ),
})
  .describe('Get the available dbt Cloud jobs associated with the given workspace config.')
  .configure({ ref: 'WorkspaceGetDbtJobsRequest' })

export type WorkspaceGetDbtJobsRequest = typeof WorkspaceGetDbtJobsRequestSchema.infer

export const DbtCloudJobInfoSchema = type({
  accountId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account id associated with the job'),
  jobId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The the specific job id returned by the dbt Cloud API'),
  jobName: type('string').describe(
    'The human-readable name of the job returned by the dbt Cloud API',
  ),
})
  .describe('A dbt Cloud job')
  .configure({ ref: 'DbtCloudJobInfo' })

export type DbtCloudJobInfo = typeof DbtCloudJobInfoSchema.infer

export const WorkspaceGetDbtJobsResponseSchema = type({
  availableDbtJobs: type(DbtCloudJobInfoSchema).array(),
})
  .describe('The available dbt Cloud jobs for the requested workspace config')
  .configure({ ref: 'WorkspaceGetDbtJobsResponse' })

export type WorkspaceGetDbtJobsResponse = typeof WorkspaceGetDbtJobsResponseSchema.infer

export const ConsumptionTimeWindowSchema = type(
  "'lastMonth' | 'lastSixMonths' | 'lastYear'",
).configure({ ref: 'ConsumptionTimeWindow' })

export type ConsumptionTimeWindow = typeof ConsumptionTimeWindowSchema.infer

export const WorkspaceUsageRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
}).configure({ ref: 'WorkspaceUsageRequestBody' })

export type WorkspaceUsageRequestBody = typeof WorkspaceUsageRequestBodySchema.infer

export const ConnectionIdSchema = type('string.uuid').configure({ ref: 'ConnectionId' })

export type ConnectionId = typeof ConnectionIdSchema.infer

export const NamespaceDefinitionTypeSchema = type("'source' | 'destination' | 'customformat'")
  .describe('Method used for computing final namespace in destination')
  .configure({ ref: 'NamespaceDefinitionType' })

export type NamespaceDefinitionType = typeof NamespaceDefinitionTypeSchema.infer

export const SourceIdSchema = type('string.uuid').configure({ ref: 'SourceId' })

export type SourceId = typeof SourceIdSchema.infer

export const DestinationIdSchema = type('string.uuid').configure({ ref: 'DestinationId' })

export type DestinationId = typeof DestinationIdSchema.infer

export const OperationIdSchema = type('string.uuid').configure({ ref: 'OperationId' })

export type OperationId = typeof OperationIdSchema.infer

export const StreamJsonSchemaSchema = type({})
  .describe('Stream schema using Json Schema specs.')
  .configure({ ref: 'StreamJsonSchema' })

export type StreamJsonSchema = typeof StreamJsonSchemaSchema.infer

export const SyncModeSchema = type("'full_refresh' | 'incremental'").configure({ ref: 'SyncMode' })

export type SyncMode = typeof SyncModeSchema.infer

export const AirbyteStreamSchema = type({
  name: type('string').describe("Stream's name."),
  'jsonSchema?': StreamJsonSchemaSchema,
  'supportedSyncModes?': type(SyncModeSchema).array(),
  'sourceDefinedCursor?': type('boolean').describe(
    'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
  ),
  'defaultCursorField?': type('string[]').describe(
    'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
  ),
  'sourceDefinedPrimaryKey?': type('string[][]').describe(
    'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
  ),
  'namespace?': type('string').describe(
    'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
  ),
  'isResumable?': 'boolean',
  'isFileBased?': type('boolean').describe('If the stream supports FileReference.'),
  json_schema: 'unknown',
  '+': 'reject',
})
  .describe('the immutable schema defined by the source')
  .configure({ ref: 'AirbyteStream' })

export type AirbyteStream = typeof AirbyteStreamSchema.infer

export const DestinationSyncModeSchema = type(
  "'append' | 'overwrite' | 'append_dedup' | 'overwrite_dedup' | 'update' | 'soft_delete'",
).configure({ ref: 'DestinationSyncMode' })

export type DestinationSyncMode = typeof DestinationSyncModeSchema.infer

export const SelectedFieldInfoSchema = type({ 'fieldPath?': 'string[]' })
  .describe(
    'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  )
  .configure({ ref: 'SelectedFieldInfo' })

export type SelectedFieldInfo = typeof SelectedFieldInfoSchema.infer

export const SelectedFieldsSchema = type(SelectedFieldInfoSchema)
  .array()
  .describe('Paths to the fields that will be included in the configured catalog.')
  .configure({ ref: 'SelectedFields' })

export type SelectedFields = typeof SelectedFieldsSchema.infer

export const StreamMapperTypeSchema = type(
  "'hashing' | 'field-renaming' | 'row-filtering' | 'encryption' | 'field-filtering'",
).configure({ ref: 'StreamMapperType' })

export type StreamMapperType = typeof StreamMapperTypeSchema.infer

export const HashingMapperConfigurationSchema = type({
  fieldNameSuffix: type('string').describe('The suffix to append to the field name after hashing.'),
  method: type("'MD2' | 'MD5' | 'SHA-1' | 'SHA-224' | 'SHA-256' | 'SHA-384' | 'SHA-512'").describe(
    'The hashing algorithm to use.',
  ),
  targetField: type('string').describe('The name of the field to be hashed.'),
}).configure({ ref: 'HashingMapperConfiguration' })

export type HashingMapperConfiguration = typeof HashingMapperConfigurationSchema.infer

export const FieldFilteringMapperConfigurationSchema = type({
  targetField: type('string').describe('The name of the field to filter.'),
}).configure({ ref: 'FieldFilteringMapperConfiguration' })

export type FieldFilteringMapperConfiguration = typeof FieldFilteringMapperConfigurationSchema.infer

export const FieldRenamingMapperConfigurationSchema = type({
  newFieldName: type('string').describe('The new name for the field after renaming.'),
  originalFieldName: type('string').describe('The current name of the field to rename.'),
}).configure({ ref: 'FieldRenamingMapperConfiguration' })

export type FieldRenamingMapperConfiguration = typeof FieldRenamingMapperConfigurationSchema.infer

export const RowFilteringOperationTypeSchema = type("'EQUAL' | 'NOT'").configure({
  ref: 'RowFilteringOperationType',
})

export type RowFilteringOperationType = typeof RowFilteringOperationTypeSchema.infer

export const RowFilteringOperationEqualSchema = type({
  comparisonValue: type('string').describe('The value to compare the field against.'),
  fieldName: type('string').describe('The name of the field to apply the operation on.'),
  type: RowFilteringOperationTypeSchema,
}).configure({ ref: 'RowFilteringOperationEqual' })

export type RowFilteringOperationEqual = typeof RowFilteringOperationEqualSchema.infer

export const RowFilteringOperationSchema = scope({
  RowFilteringOperationEqualSchema: RowFilteringOperationEqualSchema,
  RowFilteringOperationTypeSchema: RowFilteringOperationTypeSchema,
  RowFilteringOperationSchema: [
    ['RowFilteringOperationEqualSchema', '&', { type: "'EQUAL'" }],
    '|',
    ['RowFilteringOperationNotSchema', '&', { type: "'NOT'" }],
  ],
  RowFilteringOperationNotSchema: {
    conditions: [
      ['RowFilteringOperationSchema[]', '&', 'unknown[] >= 1'],
      '@',
      'Conditions to evaluate with the NOT operator.',
    ],
    type: 'RowFilteringOperationTypeSchema',
  },
})
  .export()
  .RowFilteringOperationSchema.configure({ ref: 'RowFilteringOperation' })

export type RowFilteringOperation = typeof RowFilteringOperationSchema.infer

export const RowFilteringOperationNotSchema = scope({
  RowFilteringOperationEqualSchema: RowFilteringOperationEqualSchema,
  RowFilteringOperationTypeSchema: RowFilteringOperationTypeSchema,
  RowFilteringOperationSchema: [
    ['RowFilteringOperationEqualSchema', '&', { type: "'EQUAL'" }],
    '|',
    ['RowFilteringOperationNotSchema', '&', { type: "'NOT'" }],
  ],
  RowFilteringOperationNotSchema: {
    conditions: [
      ['RowFilteringOperationSchema[]', '&', 'unknown[] >= 1'],
      '@',
      'Conditions to evaluate with the NOT operator.',
    ],
    type: 'RowFilteringOperationTypeSchema',
  },
})
  .export()
  .RowFilteringOperationNotSchema.configure({ ref: 'RowFilteringOperationNot' })

export type RowFilteringOperationNot = typeof RowFilteringOperationNotSchema.infer

export const RowFilteringMapperConfigurationSchema = type({
  conditions: RowFilteringOperationSchema,
}).configure({ ref: 'RowFilteringMapperConfiguration' })

export type RowFilteringMapperConfiguration = typeof RowFilteringMapperConfigurationSchema.infer

export const EncryptionMapperAlgorithmSchema = type("'RSA' | 'AES'").configure({
  ref: 'EncryptionMapperAlgorithm',
})

export type EncryptionMapperAlgorithm = typeof EncryptionMapperAlgorithmSchema.infer

export const EncryptionMapperRSAConfigurationSchema = type({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: 'string',
  publicKey: 'string',
  targetField: 'string',
}).configure({ ref: 'EncryptionMapperRSAConfiguration' })

export type EncryptionMapperRSAConfiguration = typeof EncryptionMapperRSAConfigurationSchema.infer

export const EncryptionMapperAESConfigurationSchema = type({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: 'string',
  key: 'string',
  mode: "'CBC' | 'CFB' | 'OFB' | 'CTR' | 'GCM' | 'ECB'",
  padding: "'NoPadding' | 'PKCS5Padding'",
  targetField: 'string',
}).configure({ ref: 'EncryptionMapperAESConfiguration' })

export type EncryptionMapperAESConfiguration = typeof EncryptionMapperAESConfigurationSchema.infer

export const EncryptionMapperConfigurationSchema = type(
  type(EncryptionMapperRSAConfigurationSchema).and({ algorithm: "'RSA'" }),
)
  .or(type(EncryptionMapperAESConfigurationSchema).and({ algorithm: "'AES'" }))
  .configure({ ref: 'EncryptionMapperConfiguration' })

export type EncryptionMapperConfiguration = typeof EncryptionMapperConfigurationSchema.infer

export const MapperConfigurationSchema = type(
  type(
    type(type(HashingMapperConfigurationSchema).or(FieldFilteringMapperConfigurationSchema)).or(
      FieldRenamingMapperConfigurationSchema,
    ),
  ).or(RowFilteringMapperConfigurationSchema),
)
  .or(EncryptionMapperConfigurationSchema)
  .describe('The values required to configure the mapper.')
  .configure({ ref: 'MapperConfiguration' })

export type MapperConfiguration = typeof MapperConfigurationSchema.infer

export const ConfiguredStreamMapperSchema = type({
  'id?': 'string.uuid',
  type: StreamMapperTypeSchema,
  mapperConfiguration: MapperConfigurationSchema,
}).configure({ ref: 'ConfiguredStreamMapper' })

export type ConfiguredStreamMapper = typeof ConfiguredStreamMapperSchema.infer

export const AirbyteStreamConfigurationSchema = type({
  syncMode: SyncModeSchema,
  'cursorField?': type('string[]').describe(
    'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
  ),
  destinationSyncMode: DestinationSyncModeSchema,
  'namespace?': type('string').describe('Namespace of the stream.'),
  'primaryKey?': type('string[][]').describe(
    'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
  ),
  'aliasName?': type('string').describe('Alias name to the stream to be used in the destination'),
  'selected?': type('boolean').describe(
    'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
  ),
  'suggested?': type('boolean').describe(
    'Does the connector suggest that this stream be enabled by default?',
  ),
  'destinationObjectName?': type('string').describe(
    'The name of the destination object that this stream will be written to. This is used for data activation destinations.',
  ),
  'includeFiles?': type('boolean').describe(
    'Should the sync move raw files from the source to the destination?',
  ),
  'fieldSelectionEnabled?': type('boolean').describe(
    'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
  ),
  'selectedFields?': SelectedFieldsSchema.describe(
    'This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
  ),
  'hashedFields?': SelectedFieldsSchema.describe(
    'Fields that should be hashed before being written to the destination. Deprecated, use `mappers` instead.',
  ),
  'mappers?': type(ConfiguredStreamMapperSchema)
    .array()
    .describe('Mappers that should be applied to the stream before writing to the destination.'),
  'minimumGenerationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum generation Id of the stream'),
  'generationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Generation Id of the stream'),
  'syncId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sync id of the stream.'),
  '+': 'reject',
})
  .describe('the mutable part of the stream to configure the destination')
  .configure({ ref: 'AirbyteStreamConfiguration' })

export type AirbyteStreamConfiguration = typeof AirbyteStreamConfigurationSchema.infer

export const AirbyteStreamAndConfigurationSchema = type({
  'stream?': AirbyteStreamSchema,
  'config?': AirbyteStreamConfigurationSchema,
  '+': 'reject',
})
  .describe(
    'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  )
  .configure({ ref: 'AirbyteStreamAndConfiguration' })

export type AirbyteStreamAndConfiguration = typeof AirbyteStreamAndConfigurationSchema.infer

export const AirbyteCatalogSchema = type({
  streams: type(AirbyteStreamAndConfigurationSchema).array(),
})
  .describe('describes the available schema (catalog).')
  .configure({ ref: 'AirbyteCatalog' })

export type AirbyteCatalog = typeof AirbyteCatalogSchema.infer

export const ConnectionScheduleSchema = type({
  units: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  timeUnit: "'minutes' | 'hours' | 'days' | 'weeks' | 'months'",
})
  .describe('if null, then no schedule is set.')
  .configure({ ref: 'ConnectionSchedule' })

export type ConnectionSchedule = typeof ConnectionScheduleSchema.infer

export const ConnectionScheduleTypeSchema = type("'manual' | 'basic' | 'cron'")
  .describe('determine how the schedule data should be interpreted')
  .configure({ ref: 'ConnectionScheduleType' })

export type ConnectionScheduleType = typeof ConnectionScheduleTypeSchema.infer

export const ConnectionScheduleDataSchema = type({
  'basicSchedule?': type({
    timeUnit: "'minutes' | 'hours' | 'days' | 'weeks' | 'months'",
    units: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'cron?': type({ cronExpression: 'string', cronTimeZone: 'string' }),
})
  .describe('schedule for when the the connection should run, per the schedule type')
  .configure({ ref: 'ConnectionScheduleData' })

export type ConnectionScheduleData = typeof ConnectionScheduleDataSchema.infer

export const ConnectionStatusSchema = type("'active' | 'inactive' | 'deprecated' | 'locked'")
  .describe(
    'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. Locked means the connection is temporarily disabled due to external factors (e.g., payment issues). The schema field describes the elements of the schema that will be synced.',
  )
  .configure({ ref: 'ConnectionStatus' })

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const ResourceRequirementsSchema = type({
  'cpu_request?': 'string',
  'cpu_limit?': 'string',
  'memory_request?': 'string',
  'memory_limit?': 'string',
  'ephemeral_storage_request?': 'string',
  'ephemeral_storage_limit?': 'string',
})
  .describe('optional resource requirements to run workers (blank for unbounded allocations)')
  .configure({ ref: 'ResourceRequirements' })

export type ResourceRequirements = typeof ResourceRequirementsSchema.infer

export const NonBreakingChangesPreferenceSchema = type(
  "'ignore' | 'disable' | 'propagate_columns' | 'propagate_fully'",
).configure({ ref: 'NonBreakingChangesPreference' })

export type NonBreakingChangesPreference = typeof NonBreakingChangesPreferenceSchema.infer

export const SchemaChangeBackfillPreferenceSchema = type("'enabled' | 'disabled'").configure({
  ref: 'SchemaChangeBackfillPreference',
})

export type SchemaChangeBackfillPreference = typeof SchemaChangeBackfillPreferenceSchema.infer

export const TagSchema = type({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  color: 'string',
})
  .describe(
    'A tag that can be associated with a connection. Useful for grouping and organizing connections in a workspace.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const ConnectionReadSchema = type({
  connectionId: ConnectionIdSchema,
  name: 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  'operationIds?': type(OperationIdSchema).array(),
  syncCatalog: AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  'statusReason?': type('string | null').describe(
    'Optional reason explaining the current status of the connection',
  ),
  'resourceRequirements?': ResourceRequirementsSchema,
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  breakingChange: 'boolean',
  'notifySchemaChanges?': 'boolean',
  'notifySchemaChangesByEmail?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'workspaceId?': WorkspaceIdSchema,
  'dataplaneGroupId?': 'string.uuid',
  'tags?': type(TagSchema).array(),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
  'enableIndexing?': type('boolean').describe(
    'Whether Fusion indexing is enabled for this connection.',
  ),
}).configure({ ref: 'ConnectionRead' })

export type ConnectionRead = typeof ConnectionReadSchema.infer

export const SourceDefinitionIdSchema = type('string.uuid').configure({ ref: 'SourceDefinitionId' })

export type SourceDefinitionId = typeof SourceDefinitionIdSchema.infer

export const SourceConfigurationSchema = type({})
  .describe(
    'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
  )
  .configure({ ref: 'SourceConfiguration' })

export type SourceConfiguration = typeof SourceConfigurationSchema.infer

export const DeadlineActionSchema = type("'auto_upgrade' | 'disable'").configure({
  ref: 'DeadlineAction',
})

export type DeadlineAction = typeof DeadlineActionSchema.infer

export const ActorDefinitionBreakingChangeSchema = type({
  version: 'string',
  message: 'string',
  upgradeDeadline: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  migrationDocumentationUrl: 'string',
  'deadlineAction?': DeadlineActionSchema,
}).configure({ ref: 'ActorDefinitionBreakingChange' })

export type ActorDefinitionBreakingChange = typeof ActorDefinitionBreakingChangeSchema.infer

export const ActorDefinitionVersionBreakingChangesSchema = type({
  upcomingBreakingChanges: type(ActorDefinitionBreakingChangeSchema).array(),
  minUpgradeDeadline: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'deadlineAction?': DeadlineActionSchema,
}).configure({ ref: 'ActorDefinitionVersionBreakingChanges' })

export type ActorDefinitionVersionBreakingChanges =
  typeof ActorDefinitionVersionBreakingChangesSchema.infer

export const SupportStateSchema = type("'supported' | 'unsupported' | 'deprecated'").configure({
  ref: 'SupportState',
})

export type SupportState = typeof SupportStateSchema.infer

export const ActorStatusSchema = type("'active' | 'inactive'")
  .describe(
    'An actor(source/destination) is active if it has at least one active or manual connection.',
  )
  .configure({ ref: 'ActorStatus' })

export type ActorStatus = typeof ActorStatusSchema.infer

export const JobTypeSchema = type(
  "'get_spec' | 'check_connection' | 'discover_schema' | 'sync' | 'reset_connection' | 'connection_updater' | 'replicate'",
)
  .describe('enum that describes the different types of jobs that the platform runs.')
  .configure({ ref: 'JobType' })

export type JobType = typeof JobTypeSchema.infer

export const JobTypeResourceLimitSchema = type({
  jobType: JobTypeSchema,
  resourceRequirements: ResourceRequirementsSchema,
  '+': 'reject',
})
  .describe(
    'sets resource requirements for a specific job type for an actor or actor definition. these values override the default, if both are set.',
  )
  .configure({ ref: 'JobTypeResourceLimit' })

export type JobTypeResourceLimit = typeof JobTypeResourceLimitSchema.infer

export const ScopedResourceRequirementsSchema = type({
  'default?': ResourceRequirementsSchema,
  'jobSpecific?': type(JobTypeResourceLimitSchema).array(),
  '+': 'reject',
})
  .describe(
    'actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  )
  .configure({ ref: 'ScopedResourceRequirements' })

export type ScopedResourceRequirements = typeof ScopedResourceRequirementsSchema.infer

export const SourceReadSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  sourceName: 'string',
  'icon?': 'string',
  'isVersionOverrideApplied?': 'boolean',
  'isEntitled?': 'boolean',
  'breakingChanges?': ActorDefinitionVersionBreakingChangesSchema,
  'supportState?': SupportStateSchema,
  'status?': ActorStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isDraft?': 'boolean',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
  'numConnections?': 'number.integer',
  'lastSync?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'connectionJobStatuses?': type({ '[string]': 'number.integer' }).describe(
    'Map of job status to count of connections whose latest job has that status',
  ),
}).configure({ ref: 'SourceRead' })

export type SourceRead = typeof SourceReadSchema.infer

export const SupportLevelSchema = type("'community' | 'certified' | 'archived' | 'none'").configure(
  { ref: 'SupportLevel' },
)

export type SupportLevel = typeof SupportLevelSchema.infer

export const ReleaseStageSchema = type(
  "'alpha' | 'beta' | 'generally_available' | 'custom'",
).configure({ ref: 'ReleaseStage' })

export type ReleaseStage = typeof ReleaseStageSchema.infer

export const ISO8601DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ISO8601DateTime' })

export type ISO8601DateTime = typeof ISO8601DateTimeSchema.infer

export const SourceDefinitionReadSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  'documentationUrl?': 'string.url',
  'icon?': 'string',
  'protocolVersion?': type('string').describe(
    'The Airbyte Protocol version supported by the connector',
  ),
  'custom?': type('boolean').describe('Whether the connector is custom or not'),
  'enterprise?': type('boolean').describe('Whether the connector is an enterprise connector'),
  'supportLevel?': SupportLevelSchema,
  'releaseStage?': ReleaseStageSchema,
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when this connector was first released, in yyyy-mm-dd format.'),
  'sourceType?': "'api' | 'file' | 'database' | 'custom'",
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  'maxSecondsBetweenMessages?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of seconds allowed between 2 airbyte protocol messages. The source will timeout if this delay is reach',
    ),
  'lastPublished?': ISO8601DateTimeSchema.describe(
    'The time the connector was modified in the codebase.',
  ),
  'cdkVersion?': type('string').describe(
    'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
  ),
  'metrics?': type({}).describe('Public metrics for the connector'),
  'language?': type('string').describe('The language the connector is written in'),
}).configure({ ref: 'SourceDefinitionRead' })

export type SourceDefinitionRead = typeof SourceDefinitionReadSchema.infer

export const DestinationDefinitionIdSchema = type('string.uuid').configure({
  ref: 'DestinationDefinitionId',
})

export type DestinationDefinitionId = typeof DestinationDefinitionIdSchema.infer

export const DestinationConfigurationSchema = type({})
  .describe(
    'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
  )
  .configure({ ref: 'DestinationConfiguration' })

export type DestinationConfiguration = typeof DestinationConfigurationSchema.infer

export const DestinationReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: 'string',
  destinationName: 'string',
  'icon?': 'string',
  'isVersionOverrideApplied?': 'boolean',
  'isEntitled?': 'boolean',
  'breakingChanges?': ActorDefinitionVersionBreakingChangesSchema,
  'supportState?': SupportStateSchema,
  'status?': ActorStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isDraft?': 'boolean',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
  'numConnections?': 'number.integer',
  'lastSync?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'connectionJobStatuses?': type({ '[string]': 'number.integer' }).describe(
    'Map of job status to count of connections whose latest job has that status',
  ),
}).configure({ ref: 'DestinationRead' })

export type DestinationRead = typeof DestinationReadSchema.infer

export const DestinationDefinitionReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  'protocolVersion?': type('string').describe(
    'The Airbyte Protocol version supported by the connector',
  ),
  'custom?': type('boolean').describe('Whether the connector is custom or not'),
  'enterprise?': type('boolean').describe('Whether the connector is an enterprise connector'),
  'supportLevel?': SupportLevelSchema,
  'releaseStage?': ReleaseStageSchema,
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when this connector was first released, in yyyy-mm-dd format.'),
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  'lastPublished?': ISO8601DateTimeSchema.describe(
    'The time the connector was modified in the codebase.',
  ),
  'cdkVersion?': type('string').describe(
    'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
  ),
  'metrics?': type({}).describe('Public metrics for the connector'),
  'language?': type('string').describe('The language the connector is written in'),
  'supportsDataActivation?': type('boolean').describe(
    'Whether the connector supports data activation',
  ),
}).configure({ ref: 'DestinationDefinitionRead' })

export type DestinationDefinitionRead = typeof DestinationDefinitionReadSchema.infer

export const TimeframeUsageSchema = type({
  timeframeStart: 'string',
  timeframeEnd: 'string',
  quantity: 'number',
}).configure({ ref: 'TimeframeUsage' })

export type TimeframeUsage = typeof TimeframeUsageSchema.infer

export const UsageBucketSchema = type({
  free: type(TimeframeUsageSchema).array(),
  regular: type(TimeframeUsageSchema).array(),
  internal: type(TimeframeUsageSchema).array(),
}).configure({ ref: 'UsageBucket' })

export type UsageBucket = typeof UsageBucketSchema.infer

export const ConnectionUsageReadSchema = type({
  connection: ConnectionReadSchema,
  source: SourceReadSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  destination: DestinationReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  usage: UsageBucketSchema,
}).configure({ ref: 'ConnectionUsageRead' })

export type ConnectionUsageRead = typeof ConnectionUsageReadSchema.infer

export const WorkspaceUsageReadSchema = type({
  data: type(ConnectionUsageReadSchema).array(),
}).configure({ ref: 'WorkspaceUsageRead' })

export type WorkspaceUsageRead = typeof WorkspaceUsageReadSchema.infer

export const WorkspaceDataWorkerAvailabilityRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
}).configure({ ref: 'WorkspaceDataWorkerAvailabilityRequestBody' })

export type WorkspaceDataWorkerAvailabilityRequestBody =
  typeof WorkspaceDataWorkerAvailabilityRequestBodySchema.infer

export const WorkspaceDataWorkerAvailabilityReadSchema = type({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
  outOfDataWorkers: type('boolean').describe(
    'Whether the Data Worker capacity available to this workspace is exhausted.',
  ),
  enforcementEnabled: type('boolean').describe(
    "Whether Data Worker capacity enforcement is enabled for the workspace's organization.",
  ),
  currentDataWorkers: type('number').describe(
    'Data Worker usage counted against the committed capacity below.',
  ),
  committedDataWorkers: type('number').describe(
    'Committed Data Worker capacity available to this workspace.',
  ),
}).configure({ ref: 'WorkspaceDataWorkerAvailabilityRead' })

export type WorkspaceDataWorkerAvailabilityRead =
  typeof WorkspaceDataWorkerAvailabilityReadSchema.infer

export const WorkspaceGiveFeedbackSchema = type({ workspaceId: WorkspaceIdSchema }).configure({
  ref: 'WorkspaceGiveFeedback',
})

export type WorkspaceGiveFeedback = typeof WorkspaceGiveFeedbackSchema.infer

export const WebBackendWorkspaceStateSchema = type({ workspaceId: WorkspaceIdSchema }).configure({
  ref: 'WebBackendWorkspaceState',
})

export type WebBackendWorkspaceState = typeof WebBackendWorkspaceStateSchema.infer

export const WebBackendWorkspaceStateResultSchema = type({
  hasConnections: 'boolean',
  hasSources: 'boolean',
  hasDestinations: 'boolean',
}).configure({ ref: 'WebBackendWorkspaceStateResult' })

export type WebBackendWorkspaceStateResult = typeof WebBackendWorkspaceStateResultSchema.infer

export const WebBackendConnectionStatusCountsSchema = type({
  running: type('number.integer').describe('Number of connections currently running/syncing'),
  queued: type('number.integer').describe(
    'Number of connections currently queued and waiting to start',
  ),
  healthy: type('number.integer').describe('Number of connections with last sync succeeded'),
  failed: type('number.integer').describe(
    'Number of connections with last sync failed/cancelled/incomplete',
  ),
  paused: type('number.integer').describe('Number of connections that are inactive'),
  notSynced: type('number.integer').describe('Number of connections that have not yet synced'),
}).configure({ ref: 'WebBackendConnectionStatusCounts' })

export type WebBackendConnectionStatusCounts = typeof WebBackendConnectionStatusCountsSchema.infer

export const SlugRequestBodySchema = type({ slug: 'string' }).configure({ ref: 'SlugRequestBody' })

export type SlugRequestBody = typeof SlugRequestBodySchema.infer

export const ConnectorBuilderProjectIdSchema = type('string.uuid').configure({
  ref: 'ConnectorBuilderProjectId',
})

export type ConnectorBuilderProjectId = typeof ConnectorBuilderProjectIdSchema.infer

export const DeclarativeManifestSchema = type({})
  .describe('Low code CDK manifest JSON object')
  .configure({ ref: 'DeclarativeManifest' })

export type DeclarativeManifest = typeof DeclarativeManifestSchema.infer

export const DeclarativeManifestBaseImageReadSchema = type({ 'baseImage?': 'string' })
  .describe('Base image associated with a declarative manifest')
  .configure({ ref: 'DeclarativeManifestBaseImageRead' })

export type DeclarativeManifestBaseImageRead = typeof DeclarativeManifestBaseImageReadSchema.infer

export const ManifestVersionSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .configure({ ref: 'ManifestVersion' })

export type ManifestVersion = typeof ManifestVersionSchema.infer

export const DeclarativeManifestReadSchema = type({
  'manifest?': DeclarativeManifestSchema,
  'isDraft?': 'boolean',
  'version?': ManifestVersionSchema,
  'description?': 'string',
}).configure({ ref: 'DeclarativeManifestRead' })

export type DeclarativeManifestRead = typeof DeclarativeManifestReadSchema.infer

export const DeclarativeManifestRequestBodySchema = type({
  manifest: DeclarativeManifestSchema,
}).configure({ ref: 'DeclarativeManifestRequestBody' })

export type DeclarativeManifestRequestBody = typeof DeclarativeManifestRequestBodySchema.infer

export const NullableActorDefinitionVersionIdSchema = type('string.uuid | null').configure({
  ref: 'NullableActorDefinitionVersionId',
})

export type NullableActorDefinitionVersionId = typeof NullableActorDefinitionVersionIdSchema.infer

export const ConnectorBuilderProjectDetailsSchema = type({
  name: 'string',
  'draftManifest?': DeclarativeManifestSchema,
  'yamlManifest?': 'string',
  'componentsFileContent?': 'string',
  'baseActorDefinitionVersionId?': NullableActorDefinitionVersionIdSchema,
  'contributionPullRequestUrl?': 'string | null',
  'contributionActorDefinitionId?': 'string.uuid | null',
}).configure({ ref: 'ConnectorBuilderProjectDetails' })

export type ConnectorBuilderProjectDetails = typeof ConnectorBuilderProjectDetailsSchema.infer

export const ActorDefinitionIdSchema = type('string.uuid')
  .describe('A unique identifier for an actor definition.')
  .configure({ ref: 'ActorDefinitionId' })

export type ActorDefinitionId = typeof ActorDefinitionIdSchema.infer

export const BaseActorDefinitionVersionInfoSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  actorDefinitionId: ActorDefinitionIdSchema,
  'icon?': 'string',
  'documentationUrl?': 'string',
}).configure({ ref: 'BaseActorDefinitionVersionInfo' })

export type BaseActorDefinitionVersionInfo = typeof BaseActorDefinitionVersionInfoSchema.infer

export const ContributionInfoSchema = type({
  pullRequestUrl: 'string',
  actorDefinitionId: ActorDefinitionIdSchema,
}).configure({ ref: 'ContributionInfo' })

export type ContributionInfo = typeof ContributionInfoSchema.infer

export const ConnectorBuilderProjectDetailsReadSchema = type({
  name: 'string',
  builderProjectId: ConnectorBuilderProjectIdSchema,
  'sourceDefinitionId?': SourceDefinitionIdSchema,
  'activeDeclarativeManifestVersion?': ManifestVersionSchema,
  hasDraft: 'boolean',
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when reading a specific manifest version of the project.'),
  'baseActorDefinitionVersionInfo?': BaseActorDefinitionVersionInfoSchema,
  'contributionInfo?': ContributionInfoSchema,
  'componentsFileContent?': 'string',
}).configure({ ref: 'ConnectorBuilderProjectDetailsRead' })

export type ConnectorBuilderProjectDetailsRead =
  typeof ConnectorBuilderProjectDetailsReadSchema.infer

export const ConnectorBuilderProjectIdWithWorkspaceIdSchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  'version?': ManifestVersionSchema,
}).configure({ ref: 'ConnectorBuilderProjectIdWithWorkspaceId' })

export type ConnectorBuilderProjectIdWithWorkspaceId =
  typeof ConnectorBuilderProjectIdWithWorkspaceIdSchema.infer

export const ConnectorBuilderProjectForkRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  baseActorDefinitionId: SourceDefinitionIdSchema,
}).configure({ ref: 'ConnectorBuilderProjectForkRequestBody' })

export type ConnectorBuilderProjectForkRequestBody =
  typeof ConnectorBuilderProjectForkRequestBodySchema.infer

export const ExistingConnectorBuilderProjectWithWorkspaceIdSchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
}).configure({ ref: 'ExistingConnectorBuilderProjectWithWorkspaceId' })

export type ExistingConnectorBuilderProjectWithWorkspaceId =
  typeof ExistingConnectorBuilderProjectWithWorkspaceIdSchema.infer

export const ConnectorBuilderProjectWithWorkspaceIdSchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
}).configure({ ref: 'ConnectorBuilderProjectWithWorkspaceId' })

export type ConnectorBuilderProjectWithWorkspaceId =
  typeof ConnectorBuilderProjectWithWorkspaceIdSchema.infer

export const BuilderProjectForDefinitionRequestBodySchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'BuilderProjectForDefinitionRequestBody' })

export type BuilderProjectForDefinitionRequestBody =
  typeof BuilderProjectForDefinitionRequestBodySchema.infer

export const BuilderProjectForDefinitionResponseSchema = type({
  'builderProjectId?': 'string.uuid | null',
  'workspaceId?': 'string.uuid | null',
}).configure({ ref: 'BuilderProjectForDefinitionResponse' })

export type BuilderProjectForDefinitionResponse =
  typeof BuilderProjectForDefinitionResponseSchema.infer

export const ConnectorBuilderProjectTestingValuesSchema = type({})
  .describe('The config blob containing the user inputs for testing')
  .configure({ ref: 'ConnectorBuilderProjectTestingValues' })

export type ConnectorBuilderProjectTestingValues =
  typeof ConnectorBuilderProjectTestingValuesSchema.infer

export const ConnectorBuilderProjectReadSchema = type({
  builderProject: ConnectorBuilderProjectDetailsReadSchema,
  'declarativeManifest?': DeclarativeManifestReadSchema,
  'testingValues?': ConnectorBuilderProjectTestingValuesSchema,
}).configure({ ref: 'ConnectorBuilderProjectRead' })

export type ConnectorBuilderProjectRead = typeof ConnectorBuilderProjectReadSchema.infer

export const ConnectorBuilderProjectReadListSchema = type({
  projects: type(ConnectorBuilderProjectDetailsReadSchema).array(),
}).configure({ ref: 'ConnectorBuilderProjectReadList' })

export type ConnectorBuilderProjectReadList = typeof ConnectorBuilderProjectReadListSchema.infer

export const SourceDefinitionSpecificationSchema = type({})
  .describe('The specification for what values are required to configure the sourceDefinition.')
  .configure({ ref: 'SourceDefinitionSpecification' })

export type SourceDefinitionSpecification = typeof SourceDefinitionSpecificationSchema.infer

export const DeclarativeSourceManifestSchema = type({
  description: 'string',
  manifest: DeclarativeManifestSchema,
  spec: SourceDefinitionSpecificationSchema,
  version: ManifestVersionSchema,
}).configure({ ref: 'DeclarativeSourceManifest' })

export type DeclarativeSourceManifest = typeof DeclarativeSourceManifestSchema.infer

export const ConnectorBuilderPublishRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  name: 'string',
  initialDeclarativeManifest: DeclarativeSourceManifestSchema,
  'componentsFileContent?': 'string',
}).configure({ ref: 'ConnectorBuilderPublishRequestBody' })

export type ConnectorBuilderPublishRequestBody =
  typeof ConnectorBuilderPublishRequestBodySchema.infer

export const ConnectorBuilderProjectTestingValuesUpdateSchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  spec: SourceDefinitionSpecificationSchema,
  testingValues: ConnectorBuilderProjectTestingValuesSchema,
}).configure({ ref: 'ConnectorBuilderProjectTestingValuesUpdate' })

export type ConnectorBuilderProjectTestingValuesUpdate =
  typeof ConnectorBuilderProjectTestingValuesUpdateSchema.infer

export const ConnectorBuilderProjectStreamReadRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
  streamName: type('string').describe('Name of the stream to read'),
  'customComponentsCode?': type('string').describe(
    'Custom components python code to use during source execution',
  ),
  'formGeneratedManifest?': type('boolean').describe(
    'Indicates if the manifest was auto-generated from the form-based Connector Builder UI',
  ),
  'recordLimit?': type('number.integer >= 1 & number.integer <= 10000').describe(
    'Maximum number of records that will be returned to the client from connector builder test reads',
  ),
  'pageLimit?': type('number.integer >= 1 & number.integer <= 20').describe(
    'Maximum number of pages that will be returned to the client from connector builder test reads',
  ),
  'sliceLimit?': type('number.integer >= 1 & number.integer <= 20').describe(
    'Maximum number of slices that will be returned to the client from connector builder test reads',
  ),
  'state?': type(
    type({}).describe('The AirbyteStateMessage object to use as the starting state for this read'),
  ).array(),
}).configure({ ref: 'ConnectorBuilderProjectStreamReadRequestBody' })

export type ConnectorBuilderProjectStreamReadRequestBody =
  typeof ConnectorBuilderProjectStreamReadRequestBodySchema.infer

export const ConnectorBuilderHttpRequestSchema = type({
  url: type('string').describe('URL that the request was sent to'),
  'parameters?': type({}).describe(
    'The request parameters that were set on the HTTP request, if any',
  ),
  'body?': type('string').describe('The body of the HTTP request, if present'),
  'headers?': type({}).describe('The headers of the HTTP request, if any'),
  http_method: type("'GET' | 'POST' | 'PUT' | 'PATCH'").describe(
    'The http method of the request ("GET", "POST", "PUT", or "PATCH")',
  ),
}).configure({ ref: 'ConnectorBuilderHttpRequest' })

export type ConnectorBuilderHttpRequest = typeof ConnectorBuilderHttpRequestSchema.infer

export const ConnectorBuilderHttpResponseSchema = type({
  status: type('number.integer').describe('The status of the response'),
  'body?': type('string').describe('The body of the HTTP response, if present'),
  'headers?': type({}).describe('The headers of the HTTP response, if any'),
}).configure({ ref: 'ConnectorBuilderHttpResponse' })

export type ConnectorBuilderHttpResponse = typeof ConnectorBuilderHttpResponseSchema.infer

export const ConnectorBuilderAuxiliaryRequestSchema = type({
  description: 'string',
  request: ConnectorBuilderHttpRequestSchema,
  response: ConnectorBuilderHttpResponseSchema,
  title: 'string',
  type: "'HTTP' | 'AUTH' | 'PARENT_STREAM' | 'ASYNC_CREATE' | 'ASYNC_POLL' | 'ASYNC_ABORT' | 'ASYNC_DELETE'",
}).configure({ ref: 'ConnectorBuilderAuxiliaryRequest' })

export type ConnectorBuilderAuxiliaryRequest = typeof ConnectorBuilderAuxiliaryRequestSchema.infer

export const ConnectorBuilderProjectStreamReadSchema = type({
  logs: type(
    type({
      message: 'string',
      level: "'INFO' | 'WARN' | 'ERROR' | 'FATAL'",
      'internal_message?': 'string',
      'stacktrace?': 'string',
    }),
  )
    .array()
    .describe('The LOG AirbyteMessages that were emitted during the read of this slice'),
  slices: type(
    type({
      pages: type(
        type({
          records: type(type({}))
            .array()
            .describe('The RECORD AirbyteMessages coming from the read operation for this page'),
          'request?': ConnectorBuilderHttpRequestSchema,
          'response?': ConnectorBuilderHttpResponseSchema,
        }),
      )
        .array()
        .describe(
          'The pages returned from the read command. If no pagination is configured, this should contain a single item containing all of the results.',
        ),
      'slice_descriptor?': type({}).describe(
        'An object describing the current slice. This can be omitted if a stream slicer is not configured.',
      ),
      'state?': type(
        type({}).describe(
          'The STATE AirbyteMessage emitted at the end of this slice. This can be omitted if a stream slicer is not configured.',
        ),
      ).array(),
      'auxiliary_requests?': type(ConnectorBuilderAuxiliaryRequestSchema)
        .array()
        .describe(
          'Non-data requests made at the slice level, e.g. creation / polling requests for async stream slices',
        ),
    }),
  )
    .array()
    .describe(
      'The stream slices returned from the read command. If no stream slicer is configured, this should contain a single item containing all of the results.',
    ),
  test_read_limit_reached: type('boolean').describe(
    'Whether the maximum number of request per slice or the maximum number of slices queried has been reached',
  ),
  'auxiliary_requests?': type(ConnectorBuilderAuxiliaryRequestSchema).array(),
  'inferred_schema?': type({}).describe(
    'The narrowest JSON Schema against which every AirbyteRecord in the slices can validate successfully. This is inferred from reading every record in the output slices.',
  ),
  'inferred_datetime_formats?': type({}).describe(
    'Fields that match the given datetime format in every encountered record. The property names are the fields, the property values are the datetime formats.',
  ),
  'latest_config_update?': ConnectorBuilderProjectTestingValuesSchema.describe(
    'The latest configuration emitted by the platform. The connector builder uses this to update its state when a new configuration is generated, to ensure that the user always work with the latest configuration.',
  ),
}).configure({ ref: 'ConnectorBuilderProjectStreamRead' })

export type ConnectorBuilderProjectStreamRead = typeof ConnectorBuilderProjectStreamReadSchema.infer

export const ConnectorBuilderProjectFullResolveRequestBodySchema = type({
  'workspaceId?': WorkspaceIdSchema,
  'builderProjectId?': ConnectorBuilderProjectIdSchema,
  'streamLimit?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of generated streams that will be returned to the client from connector builder test reads',
  ),
  manifest: DeclarativeManifestSchema,
}).configure({ ref: 'ConnectorBuilderProjectFullResolveRequestBody' })

export type ConnectorBuilderProjectFullResolveRequestBody =
  typeof ConnectorBuilderProjectFullResolveRequestBodySchema.infer

export const ConnectorBuilderResolvedManifestSchema = type({
  manifest: type({}).describe(
    'The config-based connector manifest contents with $refs and $parameters resolved',
  ),
}).configure({ ref: 'ConnectorBuilderResolvedManifest' })

export type ConnectorBuilderResolvedManifest = typeof ConnectorBuilderResolvedManifestSchema.infer

export const ConnectorBuilderProjectResolveRequestBodySchema = type({
  'workspaceId?': WorkspaceIdSchema,
  'builderProjectId?': ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
}).configure({ ref: 'ConnectorBuilderProjectResolveRequestBody' })

export type ConnectorBuilderProjectResolveRequestBody =
  typeof ConnectorBuilderProjectResolveRequestBodySchema.infer

export const ConnectorBuilderCapabilitiesSchema = type({
  customCodeExecution: type('boolean').describe('Whether custom code execution is supported'),
}).configure({ ref: 'ConnectorBuilderCapabilities' })

export type ConnectorBuilderCapabilities = typeof ConnectorBuilderCapabilitiesSchema.infer

export const CheckContributionRequestBodySchema = type({
  connector_image_name: type('string').describe(
    'The id of the connector being submitted for contribution',
  ),
}).configure({ ref: 'CheckContributionRequestBody' })

export type CheckContributionRequestBody = typeof CheckContributionRequestBodySchema.infer

export const CheckContributionReadSchema = type({
  'connector_name?': type('string').describe('The name of the connector in Github, if it exists'),
  'connector_description?': type('string').describe(
    'The text description of the connector in Github, if it exists',
  ),
  'github_url?': type('string').describe(
    'The Github URL of the connector in the airbyte repository, if it exists',
  ),
  connector_exists: type('boolean').describe(
    'Indicates whether a connector already exists with the provided image name',
  ),
}).configure({ ref: 'CheckContributionRead' })

export type CheckContributionRead = typeof CheckContributionReadSchema.infer

export const GenerateContributionRequestBodySchema = type({
  name: type('string').describe('Name of the connector being contributed, e.g. Google Sheets'),
  connector_image_name: type('string').describe(
    'The name of the connector module, e.g. source-google-sheets',
  ),
  connector_description: type('string').describe(
    'Brief description of the connector and the API it integrates',
  ),
  github_token: type('string').describe(
    'Github Personal Access Token that should be used to create the PR',
  ),
  manifest_yaml: type('string').describe('The connector manifest in YAML form'),
  'custom_components?': type('string').describe(
    '(Optional) The file contents for any custom python CDK components',
  ),
  base_image: type('string').describe('The base image to use for the connector'),
  contribution_description: type('string').describe(
    'Message describing the content of the contribution, including any changes to the connector',
  ),
}).configure({ ref: 'GenerateContributionRequestBody' })

export type GenerateContributionRequestBody = typeof GenerateContributionRequestBodySchema.infer

export const GenerateContributionResponseSchema = type({
  pull_request_url: type('string').describe('URL of the PR that was created or updated'),
  actor_definition_id: type('string.uuid').describe(
    'The definition ID of the connector that was contributed to',
  ),
}).configure({ ref: 'GenerateContributionResponse' })

export type GenerateContributionResponse = typeof GenerateContributionResponseSchema.infer

export const AssistV1ProcessRequestBodySchema = type('unknown').configure({
  ref: 'AssistV1ProcessRequestBody',
})

export type AssistV1ProcessRequestBody = typeof AssistV1ProcessRequestBodySchema.infer

export const AssistV1ProcessSchema = type('unknown').configure({ ref: 'AssistV1Process' })

export type AssistV1Process = typeof AssistV1ProcessSchema.infer

export const SourceDefinitionIdBodySchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
}).configure({ ref: 'SourceDefinitionIdBody' })

export type SourceDefinitionIdBody = typeof SourceDefinitionIdBodySchema.infer

export const ConnectorDocumentationRequestBodySchema = type({
  actorType: ActorTypeSchema,
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  'actorId?': ActorIdSchema,
}).configure({ ref: 'ConnectorDocumentationRequestBody' })

export type ConnectorDocumentationRequestBody = typeof ConnectorDocumentationRequestBodySchema.infer

export const ConnectorDocumentationReadSchema = type({ doc: 'string' }).configure({
  ref: 'ConnectorDocumentationRead',
})

export type ConnectorDocumentationRead = typeof ConnectorDocumentationReadSchema.infer

export const SourceDefinitionIdRequestBodySchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
}).configure({ ref: 'SourceDefinitionIdRequestBody' })

export type SourceDefinitionIdRequestBody = typeof SourceDefinitionIdRequestBodySchema.infer

export const SourceDefinitionCreateSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  'connectorSpecification?': SourceDefinitionSpecificationSchema.describe(
    'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
  ),
}).configure({ ref: 'SourceDefinitionCreate' })

export type SourceDefinitionCreate = typeof SourceDefinitionCreateSchema.infer

export const SourceDefinitionUpdateSchema = type({
  'name?': 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  dockerImageTag: 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  workspaceId: WorkspaceIdSchema,
})
  .describe(
    'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  )
  .configure({ ref: 'SourceDefinitionUpdate' })

export type SourceDefinitionUpdate = typeof SourceDefinitionUpdateSchema.infer

export const SourceDefinitionReadListSchema = type({
  sourceDefinitions: type(SourceDefinitionReadSchema).array(),
}).configure({ ref: 'SourceDefinitionReadList' })

export type SourceDefinitionReadList = typeof SourceDefinitionReadListSchema.infer

export const EnterpriseConnectorStubSchema = type({
  id: type('string').describe(
    'The id of the enterprise source connector stub. We use "source-<name>-enterprise" as the ID since these connectors do not necessarily exist yet, and do not have a guaranteed definitionId',
  ),
  'definitionId?': type('string').describe(
    'The id of the source definition associated with the enterprise connector, if one exists',
  ),
  name: type('string').describe('The name of the enterprise connector'),
  url: type('string').describe(
    'A url associated with the Enterprise connector. Currently represents a link to the documentation.',
  ),
  icon: type('string').describe("The url of the connector's icon"),
  'label?': type('string').describe('The connector\'s label (ie, "enterprise")'),
  'type?': type('string').describe('The connector\'s type (ie, "enterprise_source")'),
}).configure({ ref: 'EnterpriseConnectorStub' })

export type EnterpriseConnectorStub = typeof EnterpriseConnectorStubSchema.infer

export const EnterpriseConnectorStubsReadListSchema = type({
  enterpriseConnectorStubs: type(EnterpriseConnectorStubSchema)
    .array()
    .describe('A list of source stubs fetched from a JSON file.'),
}).configure({ ref: 'EnterpriseConnectorStubsReadList' })

export type EnterpriseConnectorStubsReadList = typeof EnterpriseConnectorStubsReadListSchema.infer

export const ScopeIdSchema = type('string.uuid').configure({ ref: 'ScopeId' })

export type ScopeId = typeof ScopeIdSchema.infer

export const ScopeTypeSchema = type("'workspace' | 'organization'").configure({ ref: 'ScopeType' })

export type ScopeType = typeof ScopeTypeSchema.infer

export const CustomSourceDefinitionCreateSchema = type({
  'workspaceId?': WorkspaceIdSchema,
  'scopeId?': ScopeIdSchema,
  'scopeType?': ScopeTypeSchema,
  sourceDefinition: SourceDefinitionCreateSchema,
}).configure({ ref: 'CustomSourceDefinitionCreate' })

export type CustomSourceDefinitionCreate = typeof CustomSourceDefinitionCreateSchema.infer

export const SourceDefinitionIdWithWorkspaceIdSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'SourceDefinitionIdWithWorkspaceId' })

export type SourceDefinitionIdWithWorkspaceId = typeof SourceDefinitionIdWithWorkspaceIdSchema.infer

export const ActorDefinitionIdWithScopeSchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
  scopeId: ScopeIdSchema,
  scopeType: ScopeTypeSchema,
}).configure({ ref: 'ActorDefinitionIdWithScope' })

export type ActorDefinitionIdWithScope = typeof ActorDefinitionIdWithScopeSchema.infer

export const ActorDefinitionSpecSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'ActorDefinitionSpec' })

export type ActorDefinitionSpec = typeof ActorDefinitionSpecSchema.infer

export const ActorUpdateRequestSchema = type({
  actorType: ActorTypeSchema,
  'actorDefinitionId?': type('string.uuid').describe(
    'The actor definition ID (null for create operations, required for updates)',
  ),
  imageName: type('string').describe('The Docker image name/repository'),
  imageTag: type('string').describe('The Docker image tag'),
}).configure({ ref: 'ActorUpdateRequest' })

export type ActorUpdateRequest = typeof ActorUpdateRequestSchema.infer

export const ActorDefinitionMetadataSchema = type({
  'name?': type('string').describe('The name of the actor definition'),
  'icon?': type('string').describe('URL or path to the icon'),
  'documentationUrl?': type('string').describe('URL to the connector documentation'),
  'resourceRequirements?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'ActorDefinitionMetadata' })

export type ActorDefinitionMetadata = typeof ActorDefinitionMetadataSchema.infer

export const ActorDefinitionFinishRequestSchema = type({
  actorUpdateRequest: ActorUpdateRequestSchema,
  metadata: ActorDefinitionMetadataSchema,
  'commandId?': type('string').describe('The command ID from the spec command that was executed'),
  workspaceId: type('string.uuid').describe('The workspace ID'),
}).configure({ ref: 'ActorDefinitionFinishRequest' })

export type ActorDefinitionFinishRequest = typeof ActorDefinitionFinishRequestSchema.infer

export const ResolveActorDefinitionVersionRequestBodySchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  dockerImageTag: 'string',
}).configure({ ref: 'ResolveActorDefinitionVersionRequestBody' })

export type ResolveActorDefinitionVersionRequestBody =
  typeof ResolveActorDefinitionVersionRequestBodySchema.infer

export const GetActorDefinitionVersionDefaultRequestBodySchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
}).configure({ ref: 'GetActorDefinitionVersionDefaultRequestBody' })

export type GetActorDefinitionVersionDefaultRequestBody =
  typeof GetActorDefinitionVersionDefaultRequestBodySchema.infer

export const ListDeclarativeManifestsRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
}).configure({ ref: 'ListDeclarativeManifestsRequestBody' })

export type ListDeclarativeManifestsRequestBody =
  typeof ListDeclarativeManifestsRequestBodySchema.infer

export const DeclarativeManifestVersionReadSchema = type({
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  isActive: 'boolean',
  description: 'string',
}).configure({ ref: 'DeclarativeManifestVersionRead' })

export type DeclarativeManifestVersionRead = typeof DeclarativeManifestVersionReadSchema.infer

export const DeclarativeManifestsReadListSchema = type({
  manifestVersions: type(DeclarativeManifestVersionReadSchema).array(),
}).configure({ ref: 'DeclarativeManifestsReadList' })

export type DeclarativeManifestsReadList = typeof DeclarativeManifestsReadListSchema.infer

export const DeclarativeSourceDefinitionCreateManifestRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  setAsActiveManifest: 'boolean',
  declarativeManifest: DeclarativeSourceManifestSchema,
  'componentsFileContent?': 'string',
}).configure({ ref: 'DeclarativeSourceDefinitionCreateManifestRequestBody' })

export type DeclarativeSourceDefinitionCreateManifestRequestBody =
  typeof DeclarativeSourceDefinitionCreateManifestRequestBodySchema.infer

export const UpdateActiveManifestRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  version: ManifestVersionSchema,
}).configure({ ref: 'UpdateActiveManifestRequestBody' })

export type UpdateActiveManifestRequestBody = typeof UpdateActiveManifestRequestBodySchema.infer

export const PrivateSourceDefinitionReadSchema = type({
  sourceDefinition: SourceDefinitionReadSchema,
  granted: 'boolean',
}).configure({ ref: 'PrivateSourceDefinitionRead' })

export type PrivateSourceDefinitionRead = typeof PrivateSourceDefinitionReadSchema.infer

export const PrivateSourceDefinitionReadListSchema = type({
  sourceDefinitions: type(PrivateSourceDefinitionReadSchema).array(),
}).configure({ ref: 'PrivateSourceDefinitionReadList' })

export type PrivateSourceDefinitionReadList = typeof PrivateSourceDefinitionReadListSchema.infer

export const OAuthConfigurationSchema = type('unknown')
  .describe(
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
  )
  .configure({ ref: 'OAuthConfiguration' })

export type OAuthConfiguration = typeof OAuthConfigurationSchema.infer

export const OAuthConfigSpecificationSchema = type({
  'oauthUserInputFromConnectorConfigSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
  ),
  'completeOAuthOutputSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
  ),
  'completeOAuthServerInputSpecification?': OAuthConfigurationSchema.describe(
    'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
  ),
  'completeOAuthServerOutputSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
  ),
}).configure({ ref: 'OAuthConfigSpecification' })

export type OAuthConfigSpecification = typeof OAuthConfigSpecificationSchema.infer

export const AdvancedAuthSchema = type({
  'authFlowType?': "'oauth2.0' | 'oauth1.0'",
  'predicateKey?': type('string[]').describe(
    'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
  ),
  'predicateValue?': type('string').describe(
    'Value of the predicate_key fields for the advanced auth to be applicable.',
  ),
  'oauthConfigSpecification?': OAuthConfigSpecificationSchema,
}).configure({ ref: 'AdvancedAuth' })

export type AdvancedAuth = typeof AdvancedAuthSchema.infer

export const JobConfigTypeSchema = type(
  "'check_connection_source' | 'check_connection_destination' | 'discover_schema' | 'get_spec' | 'sync' | 'reset_connection' | 'refresh' | 'clear'",
).configure({ ref: 'JobConfigType' })

export type JobConfigType = typeof JobConfigTypeSchema.infer

export const LogFormatTypeSchema = type("'formatted' | 'structured'").configure({
  ref: 'LogFormatType',
})

export type LogFormatType = typeof LogFormatTypeSchema.infer

export const LogLevelSchema = type("'debug' | 'error' | 'info' | 'trace' | 'warn'").configure({
  ref: 'LogLevel',
})

export type LogLevel = typeof LogLevelSchema.infer

export const LogSourceSchema = type(
  "'destination' | 'source' | 'platform' | 'replication-orchestrator'",
).configure({ ref: 'LogSource' })

export type LogSource = typeof LogSourceSchema.infer

export const LogCallerSchema = type({
  'className?': 'string',
  'methodName?': 'string',
  'lineNumber?': 'number.integer',
  'threadName?': 'string',
}).configure({ ref: 'LogCaller' })

export type LogCaller = typeof LogCallerSchema.infer

export const LogEventSchema = type({
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  message: 'string',
  level: LogLevelSchema,
  logSource: LogSourceSchema,
  'caller?': LogCallerSchema,
  'stackTrace?': 'string',
}).configure({ ref: 'LogEvent' })

export type LogEvent = typeof LogEventSchema.infer

export const LogEventsSchema = type({
  events: type(LogEventSchema).array(),
  'version?': 'string',
}).configure({ ref: 'LogEvents' })

export type LogEvents = typeof LogEventsSchema.infer

export const LogReadSchema = type({ logLines: 'string[]' }).configure({ ref: 'LogRead' })

export type LogRead = typeof LogReadSchema.infer

export const FailureOriginSchema = type(
  "'source' | 'destination' | 'replication' | 'persistence' | 'airbyte_platform' | 'normalization' | 'dbt' | 'unknown'",
)
  .describe(
    'Indicates where the error originated. If not set, the origin of error is not well known.',
  )
  .configure({ ref: 'FailureOrigin' })

export type FailureOrigin = typeof FailureOriginSchema.infer

export const FailureTypeSchema = type(
  "'config_error' | 'system_error' | 'manual_cancellation' | 'refresh_schema' | 'heartbeat_timeout' | 'destination_timeout' | 'transient_error'",
)
  .describe(
    'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  )
  .configure({ ref: 'FailureType' })

export type FailureType = typeof FailureTypeSchema.infer

export const StreamDescriptorSchema = type({ name: 'string', 'namespace?': 'string' }).configure({
  ref: 'StreamDescriptor',
})

export type StreamDescriptor = typeof StreamDescriptorSchema.infer

export const FailureReasonSchema = type({
  'failureOrigin?': FailureOriginSchema,
  'failureType?': FailureTypeSchema,
  'externalMessage?': 'string',
  'internalMessage?': 'string',
  'stacktrace?': 'string',
  'retryable?': type('boolean').describe(
    'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
  ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fromTraceMessage?': 'boolean',
  'streamDescriptor?': StreamDescriptorSchema,
}).configure({ ref: 'FailureReason' })

export type FailureReason = typeof FailureReasonSchema.infer

export const SynchronousJobReadSchema = type({
  id: 'string.uuid',
  configType: JobConfigTypeSchema,
  'configId?': type('string').describe('only present if a config id was provided.'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  endedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  succeeded: 'boolean',
  'connectorConfigurationUpdated?': 'boolean',
  'logType?': LogFormatTypeSchema,
  'logs?': type(LogEventsSchema).or(LogReadSchema),
  'failureReason?': FailureReasonSchema,
}).configure({ ref: 'SynchronousJobRead' })

export type SynchronousJobRead = typeof SynchronousJobReadSchema.infer

export const SourceDefinitionSpecificationReadSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  'documentationUrl?': 'string',
  'connectionSpecification?': SourceDefinitionSpecificationSchema,
  'advancedAuth?': AdvancedAuthSchema,
  'advancedAuthGlobalCredentialsAvailable?': 'boolean',
  jobInfo: SynchronousJobReadSchema,
}).configure({ ref: 'SourceDefinitionSpecificationRead' })

export type SourceDefinitionSpecificationRead = typeof SourceDefinitionSpecificationReadSchema.infer

export const SourceIdRequestBodySchema = type({ sourceId: SourceIdSchema }).configure({
  ref: 'SourceIdRequestBody',
})

export type SourceIdRequestBody = typeof SourceIdRequestBodySchema.infer

export const SourceIdWithSecretCoordinatesRequestBodySchema = type({
  sourceId: SourceIdSchema,
  'includeSecretCoordinates?': type('boolean').describe(
    'Rather than return *** for secret properties include the secret coordinate information. Coordinates are opaque pointers, not secret values, and resolving one requires access to the secret storage that holds it. They are not stable: a coordinate changes when the secret is rewritten.',
  ),
}).configure({ ref: 'SourceIdWithSecretCoordinatesRequestBody' })

export type SourceIdWithSecretCoordinatesRequestBody =
  typeof SourceIdWithSecretCoordinatesRequestBodySchema.infer

export const SourceCloneConfigurationSchema = type({
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
}).configure({ ref: 'SourceCloneConfiguration' })

export type SourceCloneConfiguration = typeof SourceCloneConfigurationSchema.infer

export const SourceCloneRequestBodySchema = type({
  sourceCloneId: SourceIdSchema,
  'sourceConfiguration?': SourceCloneConfigurationSchema,
})
  .describe(
    'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  )
  .configure({ ref: 'SourceCloneRequestBody' })

export type SourceCloneRequestBody = typeof SourceCloneRequestBodySchema.infer

export const SourceCoreConfigSchema = type({
  'sourceId?': SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'SourceCoreConfig' })

export type SourceCoreConfig = typeof SourceCoreConfigSchema.infer

export const SourceCreateSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  'secretId?': 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
  'createAsDraft?': 'boolean',
}).configure({ ref: 'SourceCreate' })

export type SourceCreate = typeof SourceCreateSchema.infer

export const WorkloadPrioritySchema = type("'high' | 'default'").configure({
  ref: 'WorkloadPriority',
})

export type WorkloadPriority = typeof WorkloadPrioritySchema.infer

export const SourceDiscoverSchemaRequestBodySchema = type({
  sourceId: SourceIdSchema,
  'connectionId?': 'string.uuid',
  'disable_cache?': 'boolean',
  'priority?': WorkloadPrioritySchema,
}).configure({ ref: 'SourceDiscoverSchemaRequestBody' })

export type SourceDiscoverSchemaRequestBody = typeof SourceDiscoverSchemaRequestBodySchema.infer

export const DestinationDiscoverSchemaRequestBodySchema = type({
  destinationId: DestinationIdSchema,
  'disableCache?': 'boolean',
}).configure({ ref: 'DestinationDiscoverSchemaRequestBody' })

export type DestinationDiscoverSchemaRequestBody =
  typeof DestinationDiscoverSchemaRequestBodySchema.infer

export const PostprocessDiscoveredCatalogRequestBodySchema = type({
  catalogId: 'string.uuid',
  connectionId: 'string.uuid',
}).configure({ ref: 'PostprocessDiscoveredCatalogRequestBody' })

export type PostprocessDiscoveredCatalogRequestBody =
  typeof PostprocessDiscoveredCatalogRequestBodySchema.infer

export const FieldNameSchema = type('string[]')
  .describe('A field name is a list of strings that form the path to the field.')
  .configure({ ref: 'FieldName' })

export type FieldName = typeof FieldNameSchema.infer

export const FieldSchemaSchema = type({})
  .describe('JSONSchema representation of the field')
  .configure({ ref: 'FieldSchema' })

export type FieldSchema = typeof FieldSchemaSchema.infer

export const FieldAddSchema = type({ 'schema?': FieldSchemaSchema }).configure({ ref: 'FieldAdd' })

export type FieldAdd = typeof FieldAddSchema.infer

export const FieldRemoveSchema = type({ 'schema?': FieldSchemaSchema }).configure({
  ref: 'FieldRemove',
})

export type FieldRemove = typeof FieldRemoveSchema.infer

export const FieldSchemaUpdateSchema = type({
  oldSchema: FieldSchemaSchema,
  newSchema: FieldSchemaSchema,
}).configure({ ref: 'FieldSchemaUpdate' })

export type FieldSchemaUpdate = typeof FieldSchemaUpdateSchema.infer

export const FieldTransformSchema = type({
  transformType: "'add_field' | 'remove_field' | 'update_field_schema'",
  fieldName: FieldNameSchema,
  breaking: 'boolean',
  'addField?': FieldAddSchema,
  'removeField?': FieldRemoveSchema,
  'updateFieldSchema?': FieldSchemaUpdateSchema,
})
  .describe('Describes the difference in a field between two Streams.')
  .configure({ ref: 'FieldTransform' })

export type FieldTransform = typeof FieldTransformSchema.infer

export const StreamAttributePrimaryKeyUpdateSchema = type({
  'oldPrimaryKey?': type(FieldNameSchema).array(),
  'newPrimaryKey?': type(FieldNameSchema).array(),
}).configure({ ref: 'StreamAttributePrimaryKeyUpdate' })

export type StreamAttributePrimaryKeyUpdate = typeof StreamAttributePrimaryKeyUpdateSchema.infer

export const StreamAttributeTransformSchema = type({
  transformType: "'update_primary_key'",
  breaking: 'boolean',
  'updatePrimaryKey?': StreamAttributePrimaryKeyUpdateSchema,
})
  .describe('Describes the difference in an attribute between two Streams.')
  .configure({ ref: 'StreamAttributeTransform' })

export type StreamAttributeTransform = typeof StreamAttributeTransformSchema.infer

export const StreamTransformSchema = type({
  transformType: "'add_stream' | 'remove_stream' | 'update_stream'",
  streamDescriptor: StreamDescriptorSchema,
  'updateStream?': type({
    fieldTransforms: type(FieldTransformSchema)
      .array()
      .describe('list of field transformations. order does not matter.'),
    streamAttributeTransforms: type(StreamAttributeTransformSchema)
      .array()
      .describe('list of stream attribute transformations. order does not matter.'),
  }),
}).configure({ ref: 'StreamTransform' })

export type StreamTransform = typeof StreamTransformSchema.infer

export const CatalogDiffSchema = type({
  transforms: type(StreamTransformSchema)
    .array()
    .describe('list of stream transformations. order does not matter.'),
})
  .describe('Describes the difference between two Airbyte catalogs.')
  .configure({ ref: 'CatalogDiff' })

export type CatalogDiff = typeof CatalogDiffSchema.infer

export const PostprocessDiscoveredCatalogResultSchema = type({
  'appliedDiff?': CatalogDiffSchema,
}).configure({ ref: 'PostprocessDiscoveredCatalogResult' })

export type PostprocessDiscoveredCatalogResult =
  typeof PostprocessDiscoveredCatalogResultSchema.infer

export const PartialSourceUpdateSchema = type({
  sourceId: SourceIdSchema,
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
  'secretId?': 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'PartialSourceUpdate' })

export type PartialSourceUpdate = typeof PartialSourceUpdateSchema.infer

export const SourceUpdateSchema = type({
  sourceId: SourceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  'secretId?': 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'SourceUpdate' })

export type SourceUpdate = typeof SourceUpdateSchema.infer

export const SourceMetadataSchema = type({ workspaceName: 'string' }).configure({
  ref: 'SourceMetadata',
})

export type SourceMetadata = typeof SourceMetadataSchema.infer

export const SourceReadWithMetadataSchema = type(SourceReadSchema)
  .and(type({ metadata: SourceMetadataSchema }))
  .configure({ ref: 'SourceReadWithMetadata' })

export type SourceReadWithMetadata = typeof SourceReadWithMetadataSchema.infer

export const ActorListSortKeySchema = type(
  "'actorName_asc' | 'actorName_desc' | 'actorDefinitionName_asc' | 'actorDefinitionName_desc' | 'lastSync_asc' | 'lastSync_desc'",
)
  .describe('Available sort keys for actor list pagination')
  .configure({ ref: 'ActorListSortKey' })

export type ActorListSortKey = typeof ActorListSortKeySchema.infer

export const ActorListFiltersSchema = type({
  'states?': type(ActorStatusSchema)
    .array()
    .describe('Filter connections by their active/inactive state'),
  'searchTerm?': type('string').describe(
    'Search term to filter connections by name, source name, destination name, etc.',
  ),
}).configure({ ref: 'ActorListFilters' })

export type ActorListFilters = typeof ActorListFiltersSchema.infer

export const ActorListCursorPaginatedRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  'cursor?': ConnectionIdSchema,
  'sortKey?': ActorListSortKeySchema.describe('Sort key that determines the order of results'),
  'filters?': ActorListFiltersSchema.describe('Filters for list of of results'),
  'pageSize?': type('number.integer').describe('Number of actors to return in the list'),
}).configure({ ref: 'ActorListCursorPaginatedRequestBody' })

export type ActorListCursorPaginatedRequestBody =
  typeof ActorListCursorPaginatedRequestBodySchema.infer

export const SourceSnippetReadSchema = type({
  sourceId: SourceIdSchema,
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceName: 'string',
  'icon?': 'string',
}).configure({ ref: 'SourceSnippetRead' })

export type SourceSnippetRead = typeof SourceSnippetReadSchema.infer

export const SourceReadListSchema = type({
  sources: type(SourceReadSchema).array(),
  'page_size?': 'number.integer',
  'num_connections?': 'number.integer',
}).configure({ ref: 'SourceReadList' })

export type SourceReadList = typeof SourceReadListSchema.infer

export const SourceDiscoverSchemaWriteRequestBodySchema = type({
  catalog: AirbyteCatalogSchema,
  'sourceId?': SourceIdSchema,
  'connectorVersion?': 'string',
  'configurationHash?': 'string',
})
  .describe('to write this requested object to database.')
  .configure({ ref: 'SourceDiscoverSchemaWriteRequestBody' })

export type SourceDiscoverSchemaWriteRequestBody =
  typeof SourceDiscoverSchemaWriteRequestBodySchema.infer

export const DestinationOperationSchema = type({
  objectName: 'string',
  syncMode: DestinationSyncModeSchema,
  schema: StreamJsonSchemaSchema,
  'matchingKeys?': type(FieldNameSchema).array(),
}).configure({ ref: 'DestinationOperation' })

export type DestinationOperation = typeof DestinationOperationSchema.infer

export const DestinationCatalogSchema = type({
  operations: type(DestinationOperationSchema).array(),
}).configure({ ref: 'DestinationCatalog' })

export type DestinationCatalog = typeof DestinationCatalogSchema.infer

export const DestinationDiscoverSchemaWriteRequestBodySchema = type({
  catalog: DestinationCatalogSchema,
  'destinationId?': DestinationIdSchema,
  'connectorVersion?': 'string',
  'configurationHash?': 'string',
})
  .describe('write this requested object to the database')
  .configure({ ref: 'DestinationDiscoverSchemaWriteRequestBody' })

export type DestinationDiscoverSchemaWriteRequestBody =
  typeof DestinationDiscoverSchemaWriteRequestBodySchema.infer

export const SourceDiscoverSchemaReadSchema = type({
  'catalog?': AirbyteCatalogSchema,
  'jobInfo?': SynchronousJobReadSchema,
  'catalogId?': 'string.uuid',
  'catalogDiff?': CatalogDiffSchema,
  'breakingChange?': 'boolean',
  'connectionStatus?': ConnectionStatusSchema,
})
  .describe(
    'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo is present when a discover job ran, and its status can be used to determine if the job was successful or not. It is absent when the catalog was diffed against a connection.',
  )
  .configure({ ref: 'SourceDiscoverSchemaRead' })

export type SourceDiscoverSchemaRead = typeof SourceDiscoverSchemaReadSchema.infer

export const DestinationDiscoverReadSchema = type({
  catalog: DestinationCatalogSchema,
  catalogId: 'string.uuid',
}).configure({ ref: 'DestinationDiscoverRead' })

export type DestinationDiscoverRead = typeof DestinationDiscoverReadSchema.infer

export const SourceAutoPropagateChangeSchema = type({
  catalog: AirbyteCatalogSchema,
  catalogId: 'string.uuid',
  sourceId: 'string.uuid',
  workspaceId: 'string.uuid',
})
  .describe(
    'Input of the source propagation, it contains the discovered catalog and a list of diff that need to be applied to the existing catalog.',
  )
  .configure({ ref: 'SourceAutoPropagateChange' })

export type SourceAutoPropagateChange = typeof SourceAutoPropagateChangeSchema.infer

export const SourceSearchSchema = type({
  'sourceDefinitionId?': SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
  'sourceName?': 'string',
}).configure({ ref: 'SourceSearch' })

export type SourceSearch = typeof SourceSearchSchema.infer

export const DestinationDefinitionIdRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
}).configure({ ref: 'DestinationDefinitionIdRequestBody' })

export type DestinationDefinitionIdRequestBody =
  typeof DestinationDefinitionIdRequestBodySchema.infer

export const DestinationDefinitionSpecificationSchema = type({})
  .describe(
    'The specification for what values are required to configure the destinationDefinition.',
  )
  .configure({ ref: 'DestinationDefinitionSpecification' })

export type DestinationDefinitionSpecification =
  typeof DestinationDefinitionSpecificationSchema.infer

export const DestinationDefinitionCreateSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  'connectorSpecification?': DestinationDefinitionSpecificationSchema.describe(
    'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
  ),
}).configure({ ref: 'DestinationDefinitionCreate' })

export type DestinationDefinitionCreate = typeof DestinationDefinitionCreateSchema.infer

export const DestinationDefinitionUpdateSchema = type({
  'name?': 'string',
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'DestinationDefinitionUpdate' })

export type DestinationDefinitionUpdate = typeof DestinationDefinitionUpdateSchema.infer

export const DestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(DestinationDefinitionReadSchema).array(),
}).configure({ ref: 'DestinationDefinitionReadList' })

export type DestinationDefinitionReadList = typeof DestinationDefinitionReadListSchema.infer

export const CustomDestinationDefinitionCreateSchema = type({
  'workspaceId?': WorkspaceIdSchema,
  destinationDefinition: DestinationDefinitionCreateSchema,
  'scopeId?': ScopeIdSchema,
  'scopeType?': ScopeTypeSchema,
}).configure({ ref: 'CustomDestinationDefinitionCreate' })

export type CustomDestinationDefinitionCreate = typeof CustomDestinationDefinitionCreateSchema.infer

export const DestinationDefinitionIdWithWorkspaceIdSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'DestinationDefinitionIdWithWorkspaceId' })

export type DestinationDefinitionIdWithWorkspaceId =
  typeof DestinationDefinitionIdWithWorkspaceIdSchema.infer

export const PrivateDestinationDefinitionReadSchema = type({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: 'boolean',
}).configure({ ref: 'PrivateDestinationDefinitionRead' })

export type PrivateDestinationDefinitionRead = typeof PrivateDestinationDefinitionReadSchema.infer

export const PrivateDestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(PrivateDestinationDefinitionReadSchema).array(),
}).configure({ ref: 'PrivateDestinationDefinitionReadList' })

export type PrivateDestinationDefinitionReadList =
  typeof PrivateDestinationDefinitionReadListSchema.infer

export const DestinationDefinitionSpecificationReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'documentationUrl?': 'string',
  'connectionSpecification?': DestinationDefinitionSpecificationSchema,
  'advancedAuth?': AdvancedAuthSchema,
  'advancedAuthGlobalCredentialsAvailable?': 'boolean',
  jobInfo: SynchronousJobReadSchema,
  'supportedDestinationSyncModes?': type(DestinationSyncModeSchema).array(),
}).configure({ ref: 'DestinationDefinitionSpecificationRead' })

export type DestinationDefinitionSpecificationRead =
  typeof DestinationDefinitionSpecificationReadSchema.infer

export const DestinationIdRequestBodySchema = type({
  destinationId: DestinationIdSchema,
}).configure({ ref: 'DestinationIdRequestBody' })

export type DestinationIdRequestBody = typeof DestinationIdRequestBodySchema.infer

export const DestinationCoreConfigSchema = type({
  'destinationId?': DestinationIdSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'DestinationCoreConfig' })

export type DestinationCoreConfig = typeof DestinationCoreConfigSchema.infer

export const DestinationCreateSchema = type({
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
  'createAsDraft?': 'boolean',
}).configure({ ref: 'DestinationCreate' })

export type DestinationCreate = typeof DestinationCreateSchema.infer

export const DestinationUpdateSchema = type({
  destinationId: DestinationIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'DestinationUpdate' })

export type DestinationUpdate = typeof DestinationUpdateSchema.infer

export const PartialDestinationUpdateSchema = type({
  'destinationId?': DestinationIdSchema,
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'PartialDestinationUpdate' })

export type PartialDestinationUpdate = typeof PartialDestinationUpdateSchema.infer

export const DestinationCloneConfigurationSchema = type({
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
}).configure({ ref: 'DestinationCloneConfiguration' })

export type DestinationCloneConfiguration = typeof DestinationCloneConfigurationSchema.infer

export const DestinationCloneRequestBodySchema = type({
  destinationCloneId: DestinationIdSchema,
  'destinationConfiguration?': DestinationCloneConfigurationSchema,
})
  .describe(
    'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  )
  .configure({ ref: 'DestinationCloneRequestBody' })

export type DestinationCloneRequestBody = typeof DestinationCloneRequestBodySchema.infer

export const DestinationSnippetReadSchema = type({
  destinationId: DestinationIdSchema,
  name: 'string',
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationName: 'string',
  'icon?': 'string',
}).configure({ ref: 'DestinationSnippetRead' })

export type DestinationSnippetRead = typeof DestinationSnippetReadSchema.infer

export const DestinationReadListSchema = type({
  destinations: type(DestinationReadSchema).array(),
  'page_size?': 'number.integer',
  'num_connections?': 'number.integer',
}).configure({ ref: 'DestinationReadList' })

export type DestinationReadList = typeof DestinationReadListSchema.infer

export const DestinationSearchSchema = type({
  'destinationDefinitionId?': DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
  'destinationName?': 'string',
}).configure({ ref: 'DestinationSearch' })

export type DestinationSearch = typeof DestinationSearchSchema.infer

export const ActorDefinitionVersionIdSchema = type('string.uuid').configure({
  ref: 'ActorDefinitionVersionId',
})

export type ActorDefinitionVersionId = typeof ActorDefinitionVersionIdSchema.infer

export const ConnectorIPCOptionsSchema = type({})
  .describe('Connector IPC Options.')
  .configure({ ref: 'ConnectorIPCOptions' })

export type ConnectorIPCOptions = typeof ConnectorIPCOptionsSchema.infer

export const ActorDefinitionVersionReadSchema = type({
  dockerRepository: 'string',
  dockerImageTag: 'string',
  supportsRefreshes: 'boolean',
  isVersionOverrideApplied: 'boolean',
  'supportLevel?': SupportLevelSchema,
  supportState: SupportStateSchema,
  'breakingChanges?': ActorDefinitionVersionBreakingChangesSchema,
  'lastPublished?': ISO8601DateTimeSchema.describe(
    'The time the connector was modified in the codebase.',
  ),
  'cdkVersion?': type('string').describe(
    'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
  ),
  supportsFileTransfer: 'boolean',
  supportsDataActivation: 'boolean',
  'connectorIPCOptions?': ConnectorIPCOptionsSchema,
}).configure({ ref: 'ActorDefinitionVersionRead' })

export type ActorDefinitionVersionRead = typeof ActorDefinitionVersionReadSchema.infer

export const ResolveActorDefinitionVersionResponseSchema = type({
  versionId: ActorDefinitionVersionIdSchema,
  dockerRepository: 'string',
  dockerImageTag: 'string',
  supportRefreshes: 'boolean',
  supportFileTransfer: 'boolean',
  supportDataActivation: 'boolean',
  'connectorIPCOptions?': ConnectorIPCOptionsSchema,
}).configure({ ref: 'ResolveActorDefinitionVersionResponse' })

export type ResolveActorDefinitionVersionResponse =
  typeof ResolveActorDefinitionVersionResponseSchema.infer

export const ConnectionIdRequestBodySchema = type({ connectionId: ConnectionIdSchema }).configure({
  ref: 'ConnectionIdRequestBody',
})

export type ConnectionIdRequestBody = typeof ConnectionIdRequestBodySchema.infer

export const JobIdSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .configure({ ref: 'JobId' })

export type JobId = typeof JobIdSchema.infer

export const ConnectionAndJobIdRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
}).configure({ ref: 'ConnectionAndJobIdRequestBody' })

export type ConnectionAndJobIdRequestBody = typeof ConnectionAndJobIdRequestBodySchema.infer

export const ConnectionUptimeHistoryRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  'numberOfJobs?': 'number.integer',
}).configure({ ref: 'ConnectionUptimeHistoryRequestBody' })

export type ConnectionUptimeHistoryRequestBody =
  typeof ConnectionUptimeHistoryRequestBodySchema.infer

export const ConnectionDataHistoryRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  numberOfJobs: 'number.integer',
}).configure({ ref: 'ConnectionDataHistoryRequestBody' })

export type ConnectionDataHistoryRequestBody = typeof ConnectionDataHistoryRequestBodySchema.infer

export const ConnectionStreamHistoryRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  timezone: 'string',
}).configure({ ref: 'ConnectionStreamHistoryRequestBody' })

export type ConnectionStreamHistoryRequestBody =
  typeof ConnectionStreamHistoryRequestBodySchema.infer

export const ConnectionLastJobPerStreamRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
}).configure({ ref: 'ConnectionLastJobPerStreamRequestBody' })

export type ConnectionLastJobPerStreamRequestBody =
  typeof ConnectionLastJobPerStreamRequestBodySchema.infer

export const ConnectionStreamSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
}).configure({ ref: 'ConnectionStream' })

export type ConnectionStream = typeof ConnectionStreamSchema.infer

export const ConnectionStreamRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  streams: type(ConnectionStreamSchema).array(),
}).configure({ ref: 'ConnectionStreamRequestBody' })

export type ConnectionStreamRequestBody = typeof ConnectionStreamRequestBodySchema.infer

export const RefreshModeSchema = type("'Truncate' | 'Merge'").configure({ ref: 'RefreshMode' })

export type RefreshMode = typeof RefreshModeSchema.infer

export const ConnectionStreamRefreshRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  refreshMode: RefreshModeSchema,
  'streams?': type(ConnectionStreamSchema).array(),
}).configure({ ref: 'ConnectionStreamRefreshRequestBody' })

export type ConnectionStreamRefreshRequestBody =
  typeof ConnectionStreamRefreshRequestBodySchema.infer

export const DbMigrationRequestBodySchema = type({ database: 'string' }).configure({
  ref: 'DbMigrationRequestBody',
})

export type DbMigrationRequestBody = typeof DbMigrationRequestBodySchema.infer

export const WebBackendConnectionRequestBodySchema = type({
  'withRefreshedCatalog?': 'boolean',
  connectionId: ConnectionIdSchema,
}).configure({ ref: 'WebBackendConnectionRequestBody' })

export type WebBackendConnectionRequestBody = typeof WebBackendConnectionRequestBodySchema.infer

export const ConnectionCreateSchema = type({
  'name?': type('string').describe('Optional name of the connection'),
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  'operationIds?': type(OperationIdSchema).array(),
  'syncCatalog?': AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  'resourceRequirements?': ResourceRequirementsSchema,
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'dataplaneGroupId?': 'string.uuid',
  'notifySchemaChanges?': 'boolean',
  'notifySchemaChangesByEmail?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'tags?': type(TagSchema).array(),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
  'enableIndexing?': type('boolean').describe(
    'Enables Fusion indexing for this connection. Defaults to false. Setting this to true is validated the same way as POST /v1/connections/{connectionId}/enablement: an ineligible organization is rejected before anything is created. If eligible, the connection is created and indexing is then synced to Sonar/Agents; if that sync fails, the create still succeeds and the error is returned, but the connection is left with indexing disabled.',
  ),
}).configure({ ref: 'ConnectionCreate' })

export type ConnectionCreate = typeof ConnectionCreateSchema.infer

export const OperatorTypeSchema = type("'normalization' | 'dbt' | 'webhook'").configure({
  ref: 'OperatorType',
})

export type OperatorType = typeof OperatorTypeSchema.infer

export const OperatorWebhookSchema = type({
  'webhookConfigId?': type('string.uuid').describe(
    'The id of the webhook configs to use from the workspace.',
  ),
  'webhookType?': "'dbtCloud'",
  'dbtCloud?': type({
    accountId: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The account id associated with the job'),
    jobId: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The job id associated with the job'),
  }),
  'executionUrl?': type('string').describe('DEPRECATED. Populate dbtCloud instead.'),
  'executionBody?': type('string').describe('DEPRECATED. Populate dbtCloud instead.'),
}).configure({ ref: 'OperatorWebhook' })

export type OperatorWebhook = typeof OperatorWebhookSchema.infer

export const OperatorConfigurationSchema = type({
  operatorType: OperatorTypeSchema,
  'webhook?': OperatorWebhookSchema,
}).configure({ ref: 'OperatorConfiguration' })

export type OperatorConfiguration = typeof OperatorConfigurationSchema.infer

export const OperationCreateSchema = type({
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
}).configure({ ref: 'OperationCreate' })

export type OperationCreate = typeof OperationCreateSchema.infer

export const WebBackendConnectionCreateSchema = type({
  'name?': type('string').describe('Optional name of the connection'),
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  'operationIds?': type(OperationIdSchema).array(),
  'syncCatalog?': AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  'resourceRequirements?': ResourceRequirementsSchema,
  'operations?': type(OperationCreateSchema).array(),
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'dataplaneGroupId?': 'string.uuid',
  'notifySchemaChanges?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'tags?': type(TagSchema).array(),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
}).configure({ ref: 'WebBackendConnectionCreate' })

export type WebBackendConnectionCreate = typeof WebBackendConnectionCreateSchema.infer

export const ConnectionStateTypeSchema = type(
  "'global' | 'stream' | 'legacy' | 'not_set'",
).configure({ ref: 'ConnectionStateType' })

export type ConnectionStateType = typeof ConnectionStateTypeSchema.infer

export const StateBlobSchema = type({}).configure({ ref: 'StateBlob' })

export type StateBlob = typeof StateBlobSchema.infer

export const StreamStateSchema = type({
  streamDescriptor: StreamDescriptorSchema,
  'streamState?': StateBlobSchema,
}).configure({ ref: 'StreamState' })

export type StreamState = typeof StreamStateSchema.infer

export const GlobalStateSchema = type({
  'shared_state?': StateBlobSchema,
  streamStates: type(StreamStateSchema).array(),
}).configure({ ref: 'GlobalState' })

export type GlobalState = typeof GlobalStateSchema.infer

export const ConnectionStateSchema = type({
  stateType: ConnectionStateTypeSchema,
  connectionId: ConnectionIdSchema,
  'state?': StateBlobSchema,
  'streamState?': type(StreamStateSchema).array(),
  'globalState?': GlobalStateSchema,
})
  .describe(
    'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  )
  .configure({ ref: 'ConnectionState' })

export type ConnectionState = typeof ConnectionStateSchema.infer

export const ConnectionStateCreateOrUpdateSchema = type({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
}).configure({ ref: 'ConnectionStateCreateOrUpdate' })

export type ConnectionStateCreateOrUpdate = typeof ConnectionStateCreateOrUpdateSchema.infer

export const ConnectionUpdateSchema = type({
  connectionId: ConnectionIdSchema,
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'name?': type('string').describe('Name that will be set to this connection'),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'operationIds?': type(type(OperationIdSchema).array()).or('null'),
  'syncCatalog?': AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'status?': ConnectionStatusSchema,
  'resourceRequirements?': ResourceRequirementsSchema,
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'dataplaneGroupId?': 'string.uuid',
  'notifySchemaChanges?': 'boolean',
  'notifySchemaChangesByEmail?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'breakingChange?': 'boolean',
  'tags?': type(type(TagSchema).array()).or('null'),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
  'enableIndexing?': type('boolean').describe(
    "Enables or disables Fusion indexing for this connection. Omitted or null leaves the current value unchanged. A value that differs from the current one is validated and applied the same way as PUT /v1/connections/{connectionId}/enablement (organization eligibility, synced to Sonar/Agents); the rest of the update is applied first and stays applied even if this validation or sync then fails, in which case this field's error is returned instead of the update's.",
  ),
})
  .describe(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  )
  .configure({ ref: 'ConnectionUpdate' })

export type ConnectionUpdate = typeof ConnectionUpdateSchema.infer

export const ConnectionUpdateWithReasonSchema = type({
  connectionUpdate: ConnectionUpdateSchema,
  'updateReason?': 'string',
  'autoUpdate?': 'boolean',
}).configure({ ref: 'ConnectionUpdateWithReason' })

export type ConnectionUpdateWithReason = typeof ConnectionUpdateWithReasonSchema.infer

export const WebBackendOperationCreateOrUpdateSchema = type({
  'operationId?': OperationIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
}).configure({ ref: 'WebBackendOperationCreateOrUpdate' })

export type WebBackendOperationCreateOrUpdate = typeof WebBackendOperationCreateOrUpdateSchema.infer

export const WebBackendConnectionUpdateSchema = type({
  'name?': type('string').describe('Name that will be set to the connection'),
  connectionId: ConnectionIdSchema,
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'syncCatalog?': AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'status?': ConnectionStatusSchema,
  'resourceRequirements?': ResourceRequirementsSchema,
  'skipReset?': 'boolean',
  'operations?': type(type(WebBackendOperationCreateOrUpdateSchema).array()).or('null'),
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'dataplaneGroupId?': 'string.uuid',
  'notifySchemaChanges?': 'boolean',
  'notifySchemaChangesByEmail?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'tags?': type(type(TagSchema).array()).or('null'),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
})
  .describe(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  )
  .configure({ ref: 'WebBackendConnectionUpdate' })

export type WebBackendConnectionUpdate = typeof WebBackendConnectionUpdateSchema.infer

export const ConnectionStatusesRequestBodySchema = type({
  connectionIds: type(ConnectionIdSchema).array(),
}).configure({ ref: 'ConnectionStatusesRequestBody' })

export type ConnectionStatusesRequestBody = typeof ConnectionStatusesRequestBodySchema.infer

export const ConnectionSyncStatusSchema = type(
  "'running' | 'queued' | 'failed' | 'paused' | 'pending' | 'incomplete' | 'synced'",
)
  .describe(
    "The first of the following that matches for a given connection:\n  * `RUNNING` - a job is currently running\n  * `QUEUED` - a job is currently queued and waiting to start\n  * `FAILED` - user action is required due to a breaking change or config error\n  * `PAUSED` - connection is not active (inactive or deprecated)\n  * `PENDING` - there is no previous sync job or the last completed job was a reset\n  * `INCOMPLETE` - the last sync job's status is `failed`, user is not expected to be able to fix the issue\n  * `SYNCED` - connection did not meet any of the above conditions, it has synced and is currently at rest\n",
  )
  .configure({ ref: 'ConnectionSyncStatus' })

export type ConnectionSyncStatus = typeof ConnectionSyncStatusSchema.infer

export const JobStatusSchema = type(
  "'pending' | 'queued' | 'running' | 'incomplete' | 'failed' | 'succeeded' | 'cancelled'",
).configure({ ref: 'JobStatus' })

export type JobStatus = typeof JobStatusSchema.infer

export const ResetConfigSchema = type({ 'streamsToReset?': type(StreamDescriptorSchema).array() })
  .describe(
    'contains information about how a reset was configured. only populated if the job was a reset.',
  )
  .configure({ ref: 'ResetConfig' })

export type ResetConfig = typeof ResetConfigSchema.infer

export const JobRefreshConfigSchema = type({
  'streamsToRefresh?': type(StreamDescriptorSchema).array(),
})
  .describe(
    'contains information about how a refresh was configured. only populated if the job was a refresh.',
  )
  .configure({ ref: 'JobRefreshConfig' })

export type JobRefreshConfig = typeof JobRefreshConfigSchema.infer

export const JobAggregatedStatsSchema = type({
  recordsEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsRejected: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'JobAggregatedStats' })

export type JobAggregatedStats = typeof JobAggregatedStatsSchema.infer

export const StreamStatsSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
  recordsEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsRejected: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'wasBackfilled?': 'boolean',
  'wasResumed?': 'boolean',
}).configure({ ref: 'StreamStats' })

export type StreamStats = typeof StreamStatsSchema.infer

export const StreamAggregatedStatsSchema = type(StreamStatsSchema)
  .array()
  .configure({ ref: 'StreamAggregatedStats' })

export type StreamAggregatedStats = typeof StreamAggregatedStatsSchema.infer

export const JobReadSchema = type({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: 'string',
  'enabledStreams?': type(StreamDescriptorSchema).array(),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: JobStatusSchema,
  'resetConfig?': ResetConfigSchema,
  'refreshConfig?': JobRefreshConfigSchema,
  'aggregatedStats?': JobAggregatedStatsSchema,
  'streamAggregatedStats?': StreamAggregatedStatsSchema,
}).configure({ ref: 'JobRead' })

export type JobRead = typeof JobReadSchema.infer

export const AttemptNumberSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).configure({ ref: 'AttemptNumber' })

export type AttemptNumber = typeof AttemptNumberSchema.infer

export const ConnectionStatusReadSchema = type({
  connectionId: ConnectionIdSchema,
  connectionSyncStatus: ConnectionSyncStatusSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'lastSuccessfulSync?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'activeJob?': JobReadSchema,
  'lastSyncJobId?': JobIdSchema,
  'lastSyncAttemptNumber?': AttemptNumberSchema,
  'lastSyncJobCreatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'failureReason?': FailureReasonSchema,
}).configure({ ref: 'ConnectionStatusRead' })

export type ConnectionStatusRead = typeof ConnectionStatusReadSchema.infer

export const ConnectionStatusesReadSchema = type(ConnectionStatusReadSchema)
  .array()
  .configure({ ref: 'ConnectionStatusesRead' })

export type ConnectionStatusesRead = typeof ConnectionStatusesReadSchema.infer

export const StreamSyncProgressReadItemSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsRejected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  configType: JobConfigTypeSchema,
}).configure({ ref: 'StreamSyncProgressReadItem' })

export type StreamSyncProgressReadItem = typeof StreamSyncProgressReadItemSchema.infer

export const ConnectionSyncProgressReadSchema = type({
  connectionId: 'string.uuid',
  'jobId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  streams: type(StreamSyncProgressReadItemSchema).array(),
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsRejected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'syncStartedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'configType?': JobConfigTypeSchema,
}).configure({ ref: 'ConnectionSyncProgressRead' })

export type ConnectionSyncProgressRead = typeof ConnectionSyncProgressReadSchema.infer

export const ConnectionContextReadSchema = type({
  'connectionId?': type('string.uuid').describe('The ID of the relevant connection.'),
  'sourceId?': type('string.uuid').describe('The ID of the relevant source.'),
  'destinationId?': type('string.uuid').describe('The ID of the relevant destination.'),
  'sourceDefinitionId?': type('string.uuid').describe('The ID of the relevant source definition.'),
  'destinationDefinitionId?': type('string.uuid').describe(
    'The ID of the relevant destination definition.',
  ),
  'workspaceId?': type('string.uuid').describe('The ID of the workspace related to this workflow'),
  'organizationId?': type('string.uuid').describe(
    'The ID of the organization related to this workflow',
  ),
})
  .describe('Ids of related contextual domain models for a connection given connection.')
  .configure({ ref: 'ConnectionContextRead' })

export type ConnectionContextRead = typeof ConnectionContextReadSchema.infer

export const ConnectionSyncResultReadSchema = type({
  status: JobStatusSchema,
  streamName: 'string',
  'streamNamespace?': type('string').describe('Absent for streams without a namespace.'),
}).configure({ ref: 'ConnectionSyncResultRead' })

export type ConnectionSyncResultRead = typeof ConnectionSyncResultReadSchema.infer

export const JobSyncResultReadSchema = type({
  jobId: JobIdSchema,
  jobCreatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  jobUpdatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  streamStatuses: type(ConnectionSyncResultReadSchema).array(),
  configType: JobConfigTypeSchema,
  recordsEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsRejected: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'JobSyncResultRead' })

export type JobSyncResultRead = typeof JobSyncResultReadSchema.infer

export const ConnectionUptimeHistoryReadSchema = type(JobSyncResultReadSchema)
  .array()
  .configure({ ref: 'ConnectionUptimeHistoryRead' })

export type ConnectionUptimeHistoryRead = typeof ConnectionUptimeHistoryReadSchema.infer

export const ConnectionDataHistoryReadItemSchema = type({
  timestamp: 'number.integer',
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'jobId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ConnectionDataHistoryReadItem' })

export type ConnectionDataHistoryReadItem = typeof ConnectionDataHistoryReadItemSchema.infer

export const ConnectionDataHistoryReadSchema = type(ConnectionDataHistoryReadItemSchema)
  .array()
  .configure({ ref: 'ConnectionDataHistoryRead' })

export type ConnectionDataHistoryRead = typeof ConnectionDataHistoryReadSchema.infer

export const ConnectionStreamHistoryReadItemSchema = type({
  timestamp: 'number.integer',
  streamName: 'string',
  streamNamespace: 'string',
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ConnectionStreamHistoryReadItem' })

export type ConnectionStreamHistoryReadItem = typeof ConnectionStreamHistoryReadItemSchema.infer

export const ConnectionStreamHistoryReadSchema = type(ConnectionStreamHistoryReadItemSchema)
  .array()
  .configure({ ref: 'ConnectionStreamHistoryRead' })

export type ConnectionStreamHistoryRead = typeof ConnectionStreamHistoryReadSchema.infer

export const ConnectionEventIdSchema = type('string.uuid').configure({ ref: 'ConnectionEventId' })

export type ConnectionEventId = typeof ConnectionEventIdSchema.infer

export const ConnectionEventIdRequestBodySchema = type({
  connectionEventId: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
}).configure({ ref: 'ConnectionEventIdRequestBody' })

export type ConnectionEventIdRequestBody = typeof ConnectionEventIdRequestBodySchema.infer

export const ConnectionEventTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'ConnectionEventType' })

export type ConnectionEventType = typeof ConnectionEventTypeSchema.infer

export const UserReadInConnectionEventSchema = type({
  'id?': 'string.uuid',
  'email?': 'string.email',
  'name?': 'string',
  isDeleted: 'boolean',
}).configure({ ref: 'UserReadInConnectionEvent' })

export type UserReadInConnectionEvent = typeof UserReadInConnectionEventSchema.infer

export const ConnectionEventSchema = type({
  id: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
  eventType: ConnectionEventTypeSchema,
  summary: type({}).describe('JSON object without event details'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': UserReadInConnectionEventSchema,
  created_at: 'unknown',
}).configure({ ref: 'ConnectionEvent' })

export type ConnectionEvent = typeof ConnectionEventSchema.infer

export const ConnectionEventMinimalSchema = type({
  eventId: ConnectionEventIdSchema,
  connectionName: 'string',
  connectionId: ConnectionIdSchema,
  createdAt: ISO8601DateTimeSchema,
  eventType: ConnectionEventTypeSchema,
}).configure({ ref: 'ConnectionEventMinimal' })

export type ConnectionEventMinimal = typeof ConnectionEventMinimalSchema.infer

export const ConnectionEventWithDetailsSchema = type({
  id: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
  eventType: ConnectionEventTypeSchema,
  summary: type({}).describe('JSON object without event details'),
  'details?': type({}).describe('JSON object with event details. Not populated yet.'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': UserReadInConnectionEventSchema,
  created_at: 'unknown',
}).configure({ ref: 'ConnectionEventWithDetails' })

export type ConnectionEventWithDetails = typeof ConnectionEventWithDetailsSchema.infer

export const ConnectionEventListSchema = type({
  events: type(ConnectionEventSchema).array(),
}).configure({ ref: 'ConnectionEventList' })

export type ConnectionEventList = typeof ConnectionEventListSchema.infer

export const ConnectionEventListMinimalSchema = type({
  events: type(ConnectionEventMinimalSchema).array(),
}).configure({ ref: 'ConnectionEventListMinimal' })

export type ConnectionEventListMinimal = typeof ConnectionEventListMinimalSchema.infer

export const ConnectionEventsRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  'eventTypes?': type(ConnectionEventTypeSchema)
    .array()
    .describe('filter events by event types (optional)'),
  'pagination?': PaginationSchema,
  'createdAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime of a time range to filter by'),
  'createdAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime of a time range to filter by'),
}).configure({ ref: 'ConnectionEventsRequestBody' })

export type ConnectionEventsRequestBody = typeof ConnectionEventsRequestBodySchema.infer

export const ConnectionEventsListMinimalRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  eventTypes: type(ConnectionEventTypeSchema).array().describe('filter events by event types'),
  createdAtStart: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime of a time range to filter by'),
  createdAtEnd: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime of a time range to filter by'),
}).configure({ ref: 'ConnectionEventsListMinimalRequestBody' })

export type ConnectionEventsListMinimalRequestBody =
  typeof ConnectionEventsListMinimalRequestBodySchema.infer

export const ConnectionEventsBackfillRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  createdAtStart: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime of a time range to backfill events'),
  createdAtEnd: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime of a time range to backfill events'),
}).configure({ ref: 'ConnectionEventsBackfillRequestBody' })

export type ConnectionEventsBackfillRequestBody =
  typeof ConnectionEventsBackfillRequestBodySchema.infer

export const ConnectionLastJobPerStreamReadItemSchema = type({
  streamName: 'string',
  'streamNamespace?': type('string').describe('Absent for streams without a namespace.'),
  jobId: JobIdSchema,
  configType: JobConfigTypeSchema,
  jobStatus: JobStatusSchema,
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when the job has no stats for the stream.'),
  'bytesCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when the job has no stats for the stream.'),
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when the job has no recorded start time.'),
  endedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ConnectionLastJobPerStreamReadItem' })

export type ConnectionLastJobPerStreamReadItem =
  typeof ConnectionLastJobPerStreamReadItemSchema.infer

export const ConnectionLastJobPerStreamReadSchema = type(ConnectionLastJobPerStreamReadItemSchema)
  .array()
  .configure({ ref: 'ConnectionLastJobPerStreamRead' })

export type ConnectionLastJobPerStreamRead = typeof ConnectionLastJobPerStreamReadSchema.infer

export const SchemaChangeSchema = type("'no_change' | 'non_breaking' | 'breaking'").configure({
  ref: 'SchemaChange',
})

export type SchemaChange = typeof SchemaChangeSchema.infer

export const ConnectionSearchSchema = type({
  'connectionId?': ConnectionIdSchema,
  'name?': 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'sourceId?': SourceIdSchema,
  'destinationId?': DestinationIdSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'status?': ConnectionStatusSchema,
  'source?': SourceSearchSchema,
  'destination?': DestinationSearchSchema,
}).configure({ ref: 'ConnectionSearch' })

export type ConnectionSearch = typeof ConnectionSearchSchema.infer

export const ConnectionReadListSchema = type({
  connections: type(ConnectionReadSchema).array(),
}).configure({ ref: 'ConnectionReadList' })

export type ConnectionReadList = typeof ConnectionReadListSchema.infer

export const ConnectionAutoPropagateSchemaChangeSchema = type({
  catalog: AirbyteCatalogSchema,
  catalogId: 'string.uuid',
  connectionId: 'string.uuid',
  workspaceId: 'string.uuid',
})
  .describe(
    'Input of the schema propagation, with the catalog to be propagated and the connection to propagate to',
  )
  .configure({ ref: 'ConnectionAutoPropagateSchemaChange' })

export type ConnectionAutoPropagateSchemaChange =
  typeof ConnectionAutoPropagateSchemaChangeSchema.infer

export const ConnectionAutoPropagateResultSchema = type({ 'propagatedDiff?': CatalogDiffSchema })
  .describe(
    'The result of schema propagation for a given connection, with the diff that was applied via auto-propagation.',
  )
  .configure({ ref: 'ConnectionAutoPropagateResult' })

export type ConnectionAutoPropagateResult = typeof ConnectionAutoPropagateResultSchema.infer

export const OperationIdRequestBodySchema = type({ operationId: OperationIdSchema }).configure({
  ref: 'OperationIdRequestBody',
})

export type OperationIdRequestBody = typeof OperationIdRequestBodySchema.infer

export const OperationUpdateSchema = type({
  operationId: OperationIdSchema,
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
}).configure({ ref: 'OperationUpdate' })

export type OperationUpdate = typeof OperationUpdateSchema.infer

export const OperationReadSchema = type({
  workspaceId: WorkspaceIdSchema,
  operationId: OperationIdSchema,
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
}).configure({ ref: 'OperationRead' })

export type OperationRead = typeof OperationReadSchema.infer

export const OperationReadListSchema = type({
  operations: type(OperationReadSchema).array(),
}).configure({ ref: 'OperationReadList' })

export type OperationReadList = typeof OperationReadListSchema.infer

export const CheckOperationReadSchema = type({
  status: "'succeeded' | 'failed'",
  'message?': 'string',
}).configure({ ref: 'CheckOperationRead' })

export type CheckOperationRead = typeof CheckOperationReadSchema.infer

export const BillingBackfillUsageRequestSchema = type({
  jobIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  backfillId: 'string',
}).configure({ ref: 'BillingBackfillUsageRequest' })

export type BillingBackfillUsageRequest = typeof BillingBackfillUsageRequestSchema.infer

export const CustomerPortalRequestBodySchema = type({
  organizationId: 'string.uuid',
  returnUrl: 'string',
  'flow?': "'portal' | 'payment_method' | 'setup'",
  'plan?': type(
    "'standard' | 'plus' | 'plus_40' | 'plus_100' | 'plus_250' | 'plus_500' | 'plus_1000' | 'plus_2000'",
  ).describe(
    'Requested self-serve plan when initiating setup checkout or switching plans. Plus tiers differ only in\nincluded credits and price. `plus` is a legacy alias for `plus_100`. Defaults to standard for backwards\ncompatibility.\n',
  ),
}).configure({ ref: 'CustomerPortalRequestBody' })

export type CustomerPortalRequestBody = typeof CustomerPortalRequestBodySchema.infer

export const CustomerPortalReadSchema = type({ url: 'string' }).configure({
  ref: 'CustomerPortalRead',
})

export type CustomerPortalRead = typeof CustomerPortalReadSchema.infer

export const BillingEventSchema = type('unknown')
  .describe('Generic event for billing, mapped to a JsonNode')
  .configure({ ref: 'BillingEvent' })

export type BillingEvent = typeof BillingEventSchema.infer

export const InvoiceReadSchema = type({
  id: 'string',
  'number?': 'string',
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  currency: 'string',
  invoiceDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: "'draft' | 'open' | 'paid' | 'void' | 'uncollectible'",
  pdfUrl: 'string',
  invoiceUrl: 'string',
}).configure({ ref: 'InvoiceRead' })

export type InvoiceRead = typeof InvoiceReadSchema.infer

export const ListInvoicesReadSchema = type({
  invoices: type(InvoiceReadSchema).array(),
  hasMore: 'boolean',
}).configure({ ref: 'ListInvoicesRead' })

export type ListInvoicesRead = typeof ListInvoicesReadSchema.infer

export const AddressReadSchema = type({
  'country?': 'string',
  'state?': 'string',
  'city?': 'string',
  'postalCode?': 'string',
  'line1?': 'string',
  'line2?': 'string',
}).configure({ ref: 'AddressRead' })

export type AddressRead = typeof AddressReadSchema.infer

export const PaymentMethodReadSchema = type({
  type: 'string',
  'cardBrand?': 'string',
  'cardLastDigits?': 'string',
  'cardExpireMonth?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cardExpireYear?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'PaymentMethodRead' })

export type PaymentMethodRead = typeof PaymentMethodReadSchema.infer

export const PaymentInformationReadSchema = type({
  'customer?': type({
    'email?': 'string',
    'customerAddress?': AddressReadSchema,
    'shippingAddress?': AddressReadSchema,
    'defaultPaymentMethod?': PaymentMethodReadSchema,
  }),
}).configure({ ref: 'PaymentInformationRead' })

export type PaymentInformationRead = typeof PaymentInformationReadSchema.infer

export const LocalDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).configure({ ref: 'LocalDate' })

export type LocalDate = typeof LocalDateSchema.infer

export const CreditBlockReadSchema = type({
  amount: 'number',
  'expiryDate?': ISO8601DateTimeSchema,
}).configure({ ref: 'CreditBlockRead' })

export type CreditBlockRead = typeof CreditBlockReadSchema.infer

export const EntitlementPlanResponseSchema = type({
  planEnum: 'string',
  planId: 'string',
  planName: 'string',
}).configure({ ref: 'EntitlementPlanResponse' })

export type EntitlementPlanResponse = typeof EntitlementPlanResponseSchema.infer

export const OrganizationSubscriptionInfoReadSchema = type({
  name: 'string',
  selfServeSubscription: 'boolean',
  'cancellationDate?': ISO8601DateTimeSchema,
  balanceHidden: type('boolean').describe(
    'Whether the organization balance is hidden and should not be shown to the user.',
  ),
  'upcomingInvoice?': type({
    currency: 'string',
    amount: type('string').describe(
      'The amount of the next upcoming invoice formatted as a decimal number wrapped inside a string.',
    ),
    invoiceDate: LocalDateSchema.describe('The calendar date of the next scheduled invoice.'),
  }).describe(
    'Describe the current state of the upcoming invoice. If `hidden` is `true`, this will be `null`, since no balance should be shown.',
  ),
  'credits?': type({ balance: 'number', blocks: type(CreditBlockReadSchema).array() }),
  'entitlementPlan?': EntitlementPlanResponseSchema,
  'selfServePlan?': type(
    "'standard' | 'plus_40' | 'plus_100' | 'plus_250' | 'plus_500' | 'plus_1000' | 'plus_2000'",
  ).describe(
    "The self-serve plan the organization's active self-serve subscription is on. Absent when the organization has no subscription on a configured self-serve plan.",
  ),
  'pendingPlanChange?': type({
    effectiveDate: ISO8601DateTimeSchema,
    planName: 'string',
    'selfServePlan?': type(
      "'standard' | 'plus_40' | 'plus_100' | 'plus_250' | 'plus_500' | 'plus_1000' | 'plus_2000'",
    ).describe(
      'The self-serve plan the subscription will move to. Absent when the target plan is not a configured self-serve plan.',
    ),
  }).describe(
    "A plan change scheduled on the organization's active self-serve subscription. Absent when no plan change is scheduled.",
  ),
}).configure({ ref: 'OrganizationSubscriptionInfoRead' })

export type OrganizationSubscriptionInfoRead = typeof OrganizationSubscriptionInfoReadSchema.infer

export const OrganizationTrialStatusReadSchema = type({
  trialStatus: type("'pre_trial' | 'in_trial' | 'post_trial'").describe(
    'Indicates the status of the trial for an organization',
  ),
  'trialEndsAt?': ISO8601DateTimeSchema,
}).configure({ ref: 'OrganizationTrialStatusRead' })

export type OrganizationTrialStatusRead = typeof OrganizationTrialStatusReadSchema.infer

export const CancelSubscriptionReadSchema = type({
  subscriptionEndsAt: ISO8601DateTimeSchema,
}).configure({ ref: 'CancelSubscriptionRead' })

export type CancelSubscriptionRead = typeof CancelSubscriptionReadSchema.infer

export const OrganizationPaymentConfigReadSchema = type({
  organizationId: 'string.uuid',
  paymentStatus: "'uninitialized' | 'okay' | 'grace_period' | 'disabled' | 'locked' | 'manual'",
  subscriptionStatus: "'pre_subscription' | 'subscribed' | 'unsubscribed'",
  'paymentProviderId?': 'string',
  'gracePeriodEndAt?': ISO8601DateTimeSchema,
  'usageCategoryOverwrite?': "'free' | 'internal'",
}).configure({ ref: 'OrganizationPaymentConfigRead' })

export type OrganizationPaymentConfigRead = typeof OrganizationPaymentConfigReadSchema.infer

export const OrganizationPaymentConfigUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  paymentStatus: "'uninitialized' | 'okay' | 'grace_period' | 'disabled' | 'locked' | 'manual'",
  'paymentProviderId?': 'string',
  'usageCategoryOverwrite?': "'free' | 'internal'",
  'gracePeriodEndAt?': ISO8601DateTimeSchema,
  'newGracePeriodReason?': 'string',
}).configure({ ref: 'OrganizationPaymentConfigUpdateRequestBody' })

export type OrganizationPaymentConfigUpdateRequestBody =
  typeof OrganizationPaymentConfigUpdateRequestBodySchema.infer

export const BillingNotificationSettingsReadSchema = type({
  organizationId: 'string.uuid',
  configured: type('boolean').describe(
    'True when the organization has saved settings. False means the thresholds are the defaults and every alert is off.',
  ),
  'recipientEmail?': type('string.email | null').describe(
    'Address that receives billing alerts. Null means the payment provider email is used.',
  ),
  syncCreditThreshold: type('number').describe(
    'Estimated credits consumed by a single sync. 0 disables the alert.',
  ),
  invoiceAmountThreshold: type('number').describe(
    'Billing period amount in USD. 0 disables the alert.',
  ),
}).configure({ ref: 'BillingNotificationSettingsRead' })

export type BillingNotificationSettingsRead = typeof BillingNotificationSettingsReadSchema.infer

export const BillingNotificationSettingsUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  'recipientEmail?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe(
      'Address that receives billing alerts. Null or empty means the payment provider email is used. The update replaces every field, so omit it or send null to clear a stored address.',
    ),
  syncCreditThreshold: type('number >= 0').describe(
    'Estimated credits consumed by a single sync. 0 disables the alert.',
  ),
  invoiceAmountThreshold: type('number >= 0').describe(
    'Billing period amount in USD. 0 disables the alert.',
  ),
}).configure({ ref: 'BillingNotificationSettingsUpdateRequestBody' })

export type BillingNotificationSettingsUpdateRequestBody =
  typeof BillingNotificationSettingsUpdateRequestBodySchema.infer

export const AuditLogListRequestBodySchema = type({
  organizationId: 'string.uuid',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Inclusive start of the time range. Defaults to 30 days before endTime.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Inclusive end of the time range. Defaults to now. The range between startTime and endTime must not exceed 90 days.',
  ),
  'workspaceId?': type('string.uuid').describe(
    'Convenience filter on the workspace the audited action belongs to. Not an authorization boundary.',
  ),
  'actorId?': type('string').describe(
    'Case-insensitive substring match over the actor id and the actor email of an entry.',
  ),
  'operation?': type('string').describe(
    'Case-insensitive substring match over the operation of an entry.',
  ),
  'success?': 'boolean',
  'searchText?': type('string').describe(
    'Case-insensitive substring match over the operation, actor, and error message of an entry.',
  ),
  'pageSize?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
  'pageToken?': type('string').describe(
    "Opaque resume token from a previous response's nextPageToken. Must be combined with otherwise-identical query parameters.",
  ),
}).configure({ ref: 'AuditLogListRequestBody' })

export type AuditLogListRequestBody = typeof AuditLogListRequestBodySchema.infer

export const AuditLogActorSchema = type({
  actorId: 'string',
  'email?': 'string',
  'ipAddress?': 'string',
  'userAgent?': 'string',
}).configure({ ref: 'AuditLogActor' })

export type AuditLogActor = typeof AuditLogActorSchema.infer

export const AuditLogDetailsSchema = type({})
  .describe(
    "Free-form JSON summary of an audit log entry's request or response, as produced by the audited operation's provider with sensitive fields redacted.",
  )
  .configure({ ref: 'AuditLogDetails' })

export type AuditLogDetails = typeof AuditLogDetailsSchema.infer

export const AuditLogReadSchema = type({
  id: 'string.uuid',
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Epoch milliseconds at which the audited action occurred.'),
  'actor?': AuditLogActorSchema,
  operation: 'string',
  'request?': AuditLogDetailsSchema,
  'response?': AuditLogDetailsSchema,
  success: 'boolean',
  'errorMessage?': 'string',
  'organizationId?': 'string.uuid',
  'workspaceId?': 'string.uuid',
}).configure({ ref: 'AuditLogRead' })

export type AuditLogRead = typeof AuditLogReadSchema.infer

export const AuditLogReadListSchema = type({
  auditLogs: type(AuditLogReadSchema).array(),
  'nextPageToken?': type('string').describe(
    'Present when more entries are available; pass as pageToken in a follow-up request.',
  ),
}).configure({ ref: 'AuditLogReadList' })

export type AuditLogReadList = typeof AuditLogReadListSchema.infer

export const OrganizationIdRequestBodySchema = type({ organizationId: 'string.uuid' }).configure({
  ref: 'OrganizationIdRequestBody',
})

export type OrganizationIdRequestBody = typeof OrganizationIdRequestBodySchema.infer

export const OrganizationSemanticSearchEnablementUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  semanticSearchEnabled: 'boolean',
}).configure({ ref: 'OrganizationSemanticSearchEnablementUpdateRequestBody' })

export type OrganizationSemanticSearchEnablementUpdateRequestBody =
  typeof OrganizationSemanticSearchEnablementUpdateRequestBodySchema.infer

export const OrganizationSemanticSearchEnablementReadSchema = type({
  organizationId: 'string.uuid',
  semanticSearchEnabled: 'boolean',
}).configure({ ref: 'OrganizationSemanticSearchEnablementRead' })

export type OrganizationSemanticSearchEnablementRead =
  typeof OrganizationSemanticSearchEnablementReadSchema.infer

export const OrganizationOnboardingStatusSchema = type(
  "'survey' | 'choose_method' | 'create_source' | 'create_destination' | 'create_connection' | 'run_first_sync' | 'completed' | 'skipped'",
)
  .describe(
    'The step of the Cloud onboarding flow that the organization is on, or how the organization left the flow.',
  )
  .configure({ ref: 'OrganizationOnboardingStatus' })

export type OrganizationOnboardingStatus = typeof OrganizationOnboardingStatusSchema.infer

export const OrganizationOnboardingStatusReadSchema = type({
  status: OrganizationOnboardingStatusSchema,
}).configure({ ref: 'OrganizationOnboardingStatusRead' })

export type OrganizationOnboardingStatusRead = typeof OrganizationOnboardingStatusReadSchema.infer

export const OrganizationOnboardingStatusUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  status: OrganizationOnboardingStatusSchema,
}).configure({ ref: 'OrganizationOnboardingStatusUpdateRequestBody' })

export type OrganizationOnboardingStatusUpdateRequestBody =
  typeof OrganizationOnboardingStatusUpdateRequestBodySchema.infer

export const OrganizationOnboardingMobileHandoffEmailRequestBodySchema = type({
  organizationId: 'string.uuid',
  workspaceId: type('string.uuid').describe('The workspace that the email link opens.'),
}).configure({ ref: 'OrganizationOnboardingMobileHandoffEmailRequestBody' })

export type OrganizationOnboardingMobileHandoffEmailRequestBody =
  typeof OrganizationOnboardingMobileHandoffEmailRequestBodySchema.infer

export const OrganizationUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  'organizationName?': 'string',
  'email?': 'string',
}).configure({ ref: 'OrganizationUpdateRequestBody' })

export type OrganizationUpdateRequestBody = typeof OrganizationUpdateRequestBodySchema.infer

export const OrganizationAgenticStatusUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  isAgentic: 'boolean',
}).configure({ ref: 'OrganizationAgenticStatusUpdateRequestBody' })

export type OrganizationAgenticStatusUpdateRequestBody =
  typeof OrganizationAgenticStatusUpdateRequestBodySchema.infer

export const OrganizationCreateRequestBodySchema = type({
  userId: 'string.uuid',
  organizationName: 'string',
  email: 'string',
  'isAgentic?': 'boolean',
}).configure({ ref: 'OrganizationCreateRequestBody' })

export type OrganizationCreateRequestBody = typeof OrganizationCreateRequestBodySchema.infer

export const OrganizationLimitsSchema = type({
  'users?': LimitSchema,
  'workspaces?': LimitSchema,
}).configure({ ref: 'OrganizationLimits' })

export type OrganizationLimits = typeof OrganizationLimitsSchema.infer

export const OrganizationReadSchema = type({
  organizationId: 'string.uuid',
  organizationName: 'string',
  email: 'string',
  'ssoRealm?': 'string',
  'isAgentic?': 'boolean',
  'organizationLimits?': OrganizationLimitsSchema,
}).configure({ ref: 'OrganizationRead' })

export type OrganizationRead = typeof OrganizationReadSchema.infer

export const OrganizationInfoReadSchema = type({
  organizationId: 'string.uuid',
  organizationName: 'string',
  sso: 'boolean',
  scim: type('boolean').describe(
    'True when SCIM provisioning is currently enabled for the organization.',
  ),
  'billing?': type({
    'subscriptionStatus?': "'pre_subscription' | 'unsubscribed' | 'subscribed'",
    paymentStatus: "'uninitialized' | 'okay' | 'grace_period' | 'disabled' | 'locked' | 'manual'",
    'accountType?': "'free' | 'internal'",
    'gracePeriodEndsAt?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'organizationPlanId?': 'string',
  'onboardingStatus?': OrganizationOnboardingStatusSchema,
})
  .describe(
    'Limited info about an organization that is safe to expose to organization members. /v1/organizations/get_organization_info sets onboardingStatus, and /v1/workspaces/get_organization_info does not. onboardingStatus is absent when the organization is not enrolled in the onboarding flow.',
  )
  .configure({ ref: 'OrganizationInfoRead' })

export type OrganizationInfoRead = typeof OrganizationInfoReadSchema.infer

export const OrganizationReadListSchema = type({
  organizations: type(OrganizationReadSchema).array(),
}).configure({ ref: 'OrganizationReadList' })

export type OrganizationReadList = typeof OrganizationReadListSchema.infer

export const ListOrganizationsByUserRequestBodySchema = type({
  userId: 'string.uuid',
  'pagination?': PaginationSchema,
  'nameContains?': 'string',
}).configure({ ref: 'ListOrganizationsByUserRequestBody' })

export type ListOrganizationsByUserRequestBody =
  typeof ListOrganizationsByUserRequestBodySchema.infer

export const UserIdSchema = type('string.uuid')
  .describe('Internal Airbyte user ID')
  .configure({ ref: 'UserId' })

export type UserId = typeof UserIdSchema.infer

export const PermissionTypeSchema = type(
  "'instance_admin' | 'organization_admin' | 'organization_editor' | 'organization_runner' | 'organization_reader' | 'organization_member' | 'workspace_owner' | 'workspace_admin' | 'workspace_runner' | 'workspace_editor' | 'workspace_source_editor' | 'workspace_destination_editor' | 'workspace_reader'",
)
  .describe('Describes what actions/endpoints the permission entitles to')
  .configure({ ref: 'PermissionType' })

export type PermissionType = typeof PermissionTypeSchema.infer

export const OrganizationUserReadSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  userId: UserIdSchema,
  email: 'string.email',
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  organizationId: OrganizationIdSchema,
}).configure({ ref: 'OrganizationUserRead' })

export type OrganizationUserRead = typeof OrganizationUserReadSchema.infer

export const OrganizationUserReadListSchema = type({
  users: type(OrganizationUserReadSchema).array(),
}).configure({ ref: 'OrganizationUserReadList' })

export type OrganizationUserReadList = typeof OrganizationUserReadListSchema.infer

export const OrganizationUsageRequestBodySchema = type({
  organizationId: OrganizationIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
}).configure({ ref: 'OrganizationUsageRequestBody' })

export type OrganizationUsageRequestBody = typeof OrganizationUsageRequestBodySchema.infer

export const IndividualWorkspaceUsageReadSchema = type({
  workspace: type({ id: WorkspaceIdSchema, name: 'string', tombstoned: 'boolean' }),
  usage: UsageBucketSchema,
}).configure({ ref: 'IndividualWorkspaceUsageRead' })

export type IndividualWorkspaceUsageRead = typeof IndividualWorkspaceUsageReadSchema.infer

export const OrganizationUsageReadSchema = type({
  data: type(IndividualWorkspaceUsageReadSchema).array(),
}).configure({ ref: 'OrganizationUsageRead' })

export type OrganizationUsageRead = typeof OrganizationUsageReadSchema.infer

export const OrganizationDataWorkerUsageRequestBodySchema = type({
  organizationId: OrganizationIdSchema,
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).configure({ ref: 'OrganizationDataWorkerUsageRequestBody' })

export type OrganizationDataWorkerUsageRequestBody =
  typeof OrganizationDataWorkerUsageRequestBodySchema.infer

export const DataWorkerUsageSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  used: 'number',
}).configure({ ref: 'DataWorkerUsage' })

export type DataWorkerUsage = typeof DataWorkerUsageSchema.infer

export const WorkspaceDataWorkerUsageSchema = type({
  id: WorkspaceIdSchema,
  name: 'string',
  dataWorkers: type(DataWorkerUsageSchema).array(),
}).configure({ ref: 'WorkspaceDataWorkerUsage' })

export type WorkspaceDataWorkerUsage = typeof WorkspaceDataWorkerUsageSchema.infer

export const RegionDataWorkerUsageSchema = type({
  id: 'string.uuid',
  name: 'string',
  workspaces: type(WorkspaceDataWorkerUsageSchema).array(),
}).configure({ ref: 'RegionDataWorkerUsage' })

export type RegionDataWorkerUsage = typeof RegionDataWorkerUsageSchema.infer

export const OrganizationDataWorkerUsageReadSchema = type({
  organizationId: OrganizationIdSchema,
  'committedDataWorkers?': type('number').describe(
    'The number of contracted/committed data workers for the organization, summed across regions. Null if not set or unlimited.',
  ),
  regions: type(RegionDataWorkerUsageSchema).array(),
}).configure({ ref: 'OrganizationDataWorkerUsageRead' })

export type OrganizationDataWorkerUsageRead = typeof OrganizationDataWorkerUsageReadSchema.infer

export const ListOrganizationSummariesRequestBodySchema = type({
  userId: UserIdSchema,
  nameContains: 'string',
  pagination: PaginationSchema,
}).configure({ ref: 'ListOrganizationSummariesRequestBody' })

export type ListOrganizationSummariesRequestBody =
  typeof ListOrganizationSummariesRequestBodySchema.infer

export const OrganizationSummarySchema = type({
  organization: OrganizationReadSchema,
  workspaces: type(WorkspaceReadSchema).array(),
  memberCount: 'number.integer',
}).configure({ ref: 'OrganizationSummary' })

export type OrganizationSummary = typeof OrganizationSummarySchema.infer

export const ListOrganizationSummariesResponseSchema = type({
  'organizationSummaries?': type(OrganizationSummarySchema).array(),
}).configure({ ref: 'ListOrganizationSummariesResponse' })

export type ListOrganizationSummariesResponse = typeof ListOrganizationSummariesResponseSchema.infer

export const DomainVerificationIdRequestBodySchema = type({
  domainVerificationId: 'string.uuid',
}).configure({ ref: 'DomainVerificationIdRequestBody' })

export type DomainVerificationIdRequestBody = typeof DomainVerificationIdRequestBodySchema.infer

export const PermissionIdRequestBodySchema = type({ permissionId: 'string.uuid' }).configure({
  ref: 'PermissionIdRequestBody',
})

export type PermissionIdRequestBody = typeof PermissionIdRequestBodySchema.infer

export const PermissionCreateSchema = type({
  'permissionId?': type('string.uuid').describe(
    'This is a temporary and optional field just for dual write purpose during the data migration.',
  ),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
}).configure({ ref: 'PermissionCreate' })

export type PermissionCreate = typeof PermissionCreateSchema.infer

export const PermissionDeleteUserFromWorkspaceRequestBodySchema = type({
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'PermissionDeleteUserFromWorkspaceRequestBody' })

export type PermissionDeleteUserFromWorkspaceRequestBody =
  typeof PermissionDeleteUserFromWorkspaceRequestBodySchema.infer

export const PermissionReadSchema = type({
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  'userId?': UserIdSchema.describe(
    'Absent for permissions that belong to a service account rather than a user.',
  ),
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
  'groupId?': type('string.uuid').describe(
    'Set when the permission is inherited through a group membership. Such rows are read-only projections: their permissionId cannot be passed to the get, update or delete user-permission endpoints.',
  ),
}).configure({ ref: 'PermissionRead' })

export type PermissionRead = typeof PermissionReadSchema.infer

export const PermissionReadListSchema = type({
  permissions: type(PermissionReadSchema).array(),
}).configure({ ref: 'PermissionReadList' })

export type PermissionReadList = typeof PermissionReadListSchema.infer

export const PermissionUpdateSchema = type({
  permissionId: 'string.uuid',
  'permissionType?': PermissionTypeSchema,
}).configure({ ref: 'PermissionUpdate' })

export type PermissionUpdate = typeof PermissionUpdateSchema.infer

export const SSOConfigDefaultRoleSchema = type(
  "'organization_admin' | 'organization_editor' | 'organization_member'",
)
  .describe(
    'Default organization role granted to users provisioned by an SSO configuration. If omitted, defaults to organization_member.',
  )
  .configure({ ref: 'SSOConfigDefaultRole' })

export type SSOConfigDefaultRole = typeof SSOConfigDefaultRoleSchema.infer

export const PublicPermissionTypeSchema = type(
  "'organization_admin' | 'organization_editor' | 'organization_runner' | 'organization_reader' | 'organization_member' | 'workspace_admin' | 'workspace_editor' | 'workspace_source_editor' | 'workspace_destination_editor' | 'workspace_runner' | 'workspace_reader'",
)
  .describe('Subset of `PermissionType` (removing `instance_admin`), could be used in public-api.')
  .configure({ ref: 'PublicPermissionType' })

export type PublicPermissionType = typeof PublicPermissionTypeSchema.infer

export const PermissionCheckRequestSchema = type({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
}).configure({ ref: 'PermissionCheckRequest' })

export type PermissionCheckRequest = typeof PermissionCheckRequestSchema.infer

export const PermissionsCheckMultipleWorkspacesRequestSchema = type({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceIds?': type(WorkspaceIdSchema).array(),
}).configure({ ref: 'PermissionsCheckMultipleWorkspacesRequest' })

export type PermissionsCheckMultipleWorkspacesRequest =
  typeof PermissionsCheckMultipleWorkspacesRequestSchema.infer

export const PermissionCheckReadSchema = type({
  status: "'succeeded' | 'failed'",
  'message?': 'string',
}).configure({ ref: 'PermissionCheckRead' })

export type PermissionCheckRead = typeof PermissionCheckReadSchema.infer

export const UserIdRequestBodySchema = type({ userId: UserIdSchema }).configure({
  ref: 'UserIdRequestBody',
})

export type UserIdRequestBody = typeof UserIdRequestBodySchema.infer

export const AuthProviderSchema = type("'airbyte' | 'google_identity_platform' | 'keycloak'")
  .describe('Auth Provider')
  .configure({ ref: 'AuthProvider' })

export type AuthProvider = typeof AuthProviderSchema.infer

export const UserStatusSchema = type("'invited' | 'registered' | 'disabled'")
  .describe('user status')
  .configure({ ref: 'UserStatus' })

export type UserStatus = typeof UserStatusSchema.infer

export const UserReadSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  userId: UserIdSchema,
  'defaultWorkspaceId?': WorkspaceIdSchema,
  'status?': UserStatusSchema,
  'companyName?': 'string',
  email: 'string.email',
  'news?': 'boolean',
  metadata: type({}).describe('UI metadata required by frontend'),
  'agenticEnabledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when the user was enabled for agentic features. Null if user is data-replication-only.',
  ),
}).configure({ ref: 'UserRead' })

export type UserRead = typeof UserReadSchema.infer

export const UserUpdateSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  userId: UserIdSchema,
  'defaultWorkspaceId?': WorkspaceIdSchema,
  'status?': UserStatusSchema,
  'companyName?': 'string',
  'news?': 'boolean',
  'metadata?': type({}).describe('UI metadata used in frontend'),
}).configure({ ref: 'UserUpdate' })

export type UserUpdate = typeof UserUpdateSchema.infer

export const UserAuthIdRequestBodySchema = type({
  authUserId: 'string',
  'isAgenticUser?': type('boolean').describe(
    'Indicates whether this user should have agentic features enabled.\n\nBehavior:\n- New user + true: User created with agenticEnabledAt timestamp\n- New user + false/omitted: User created as non-agentic (agenticEnabledAt = null)\n- Existing agentic user + any value: Timestamp preserved (immutable, cannot downgrade)\n- Existing non-agentic user + true: User upgraded, agenticEnabledAt set to current time\n- Existing non-agentic user + false/omitted: Remains non-agentic\n\nNote: agenticEnabledAt is one-way - once set, it cannot be unset. Users can be upgraded\nfrom non-agentic to agentic, but not downgraded.\n',
  ),
}).configure({ ref: 'UserAuthIdRequestBody' })

export type UserAuthIdRequestBody = typeof UserAuthIdRequestBodySchema.infer

export const UserEmailRequestBodySchema = type({ email: 'string' }).configure({
  ref: 'UserEmailRequestBody',
})

export type UserEmailRequestBody = typeof UserEmailRequestBodySchema.infer

export const UserGetOrCreateByAuthIdResponseSchema = type({
  userRead: UserReadSchema,
  authUserId: type('string').describe('The userId from the Auth provider'),
  authProvider: AuthProviderSchema,
  'newUserCreated?': 'boolean',
}).configure({ ref: 'UserGetOrCreateByAuthIdResponse' })

export type UserGetOrCreateByAuthIdResponse = typeof UserGetOrCreateByAuthIdResponseSchema.infer

export const LogTypeSchema = type("'server' | 'scheduler'")
  .describe('type/source of logs produced')
  .configure({ ref: 'LogType' })

export type LogType = typeof LogTypeSchema.infer

export const LogsRequestBodySchema = type({ logType: LogTypeSchema }).configure({
  ref: 'LogsRequestBody',
})

export type LogsRequestBody = typeof LogsRequestBodySchema.infer

export const ActorCatalogWithUpdatedAtSchema = type({
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'catalog?': type({}),
})
  .describe('A source actor catalog with the timestamp it was mostly recently updated')
  .configure({ ref: 'ActorCatalogWithUpdatedAt' })

export type ActorCatalogWithUpdatedAt = typeof ActorCatalogWithUpdatedAtSchema.infer

export const DataTypeSchema = type(
  "'string' | 'number' | 'boolean' | 'object' | 'array'",
).configure({ ref: 'DataType' })

export type DataType = typeof DataTypeSchema.infer

export const JobCreateSchema = type({
  connectionId: ConnectionIdSchema,
  isScheduled: 'boolean',
}).configure({ ref: 'JobCreate' })

export type JobCreate = typeof JobCreateSchema.infer

export const JobListRequestBodySchema = type({
  configTypes: type(JobConfigTypeSchema).array(),
  'configId?': 'string',
  'includingJobId?': JobIdSchema.describe(
    'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
  ),
  'pagination?': PaginationSchema,
  'statuses?': type(JobStatusSchema).array().describe('The Job statuses you want to filter by'),
  'createdAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime to filter by'),
  'createdAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime to filter by'),
  'updatedAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime to filter by'),
  'updatedAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime to filter by'),
  'orderByField?': type("'createdAt' | 'updatedAt'").describe('The field to order by'),
  'orderByMethod?': type("'ASC' | 'DESC'").describe('The order by method'),
}).configure({ ref: 'JobListRequestBody' })

export type JobListRequestBody = typeof JobListRequestBodySchema.infer

export const JobListForWorkspacesRequestBodySchema = type({
  configTypes: type(JobConfigTypeSchema).array(),
  'configId?': 'string',
  'workspaceIds?': type(WorkspaceIdSchema).array(),
  'pagination?': PaginationSchema,
  'statuses?': type(JobStatusSchema).array().describe('The Job statuses you want to filter by'),
  'createdAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime to filter by'),
  'createdAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime to filter by'),
  'updatedAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime to filter by'),
  'updatedAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime to filter by'),
  'orderByField?': type("'createdAt' | 'updatedAt'").describe('The field to order by'),
  'orderByMethod?': type("'ASC' | 'DESC'").describe('The order by method'),
}).configure({ ref: 'JobListForWorkspacesRequestBody' })

export type JobListForWorkspacesRequestBody = typeof JobListForWorkspacesRequestBodySchema.infer

export const JobIdRequestBodySchema = type({ id: JobIdSchema }).configure({
  ref: 'JobIdRequestBody',
})

export type JobIdRequestBody = typeof JobIdRequestBodySchema.infer

export const JobReadResponseSchema = type({ 'job?': JobReadSchema }).configure({
  ref: 'JobReadResponse',
})

export type JobReadResponse = typeof JobReadResponseSchema.infer

export const SyncInputSchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
}).configure({ ref: 'SyncInput' })

export type SyncInput = typeof SyncInputSchema.infer

export const SyncJobInputReadSchema = type('unknown')
  .describe(
    'This return a json blob aimed to be used as a JobInput. It is serialized by the JobInput java class and should be deserialized into it.',
  )
  .configure({ ref: 'SyncJobInputRead' })

export type SyncJobInputRead = typeof SyncJobInputReadSchema.infer

export const JobDebugReadSchema = type({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: 'string',
  status: JobStatusSchema,
  airbyteVersion: 'string',
  sourceDefinition: SourceDefinitionReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
}).configure({ ref: 'JobDebugRead' })

export type JobDebugRead = typeof JobDebugReadSchema.infer

export const WorkflowStateReadSchema = type({ running: 'boolean' }).configure({
  ref: 'WorkflowStateRead',
})

export type WorkflowStateRead = typeof WorkflowStateReadSchema.infer

export const AttemptStatusSchema = type("'running' | 'failed' | 'succeeded'").configure({
  ref: 'AttemptStatus',
})

export type AttemptStatus = typeof AttemptStatusSchema.infer

export const AttemptStatsSchema = type({
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stateMessagesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsRejected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'estimatedRecords?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'estimatedBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'additionalStats?': type({ '[string]': 'number' }),
}).configure({ ref: 'AttemptStats' })

export type AttemptStats = typeof AttemptStatsSchema.infer

export const AttemptStreamStatsSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
  stats: AttemptStatsSchema,
}).configure({ ref: 'AttemptStreamStats' })

export type AttemptStreamStats = typeof AttemptStreamStatsSchema.infer

export const AttemptFailureSummarySchema = type({
  failures: type(FailureReasonSchema).array(),
  'partialSuccess?': type('boolean').describe(
    'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
  ),
}).configure({ ref: 'AttemptFailureSummary' })

export type AttemptFailureSummary = typeof AttemptFailureSummarySchema.infer

export const AttemptReadSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: AttemptStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'endedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalStats?': AttemptStatsSchema,
  'streamStats?': type(AttemptStreamStatsSchema).array(),
  'failureSummary?': AttemptFailureSummarySchema,
}).configure({ ref: 'AttemptRead' })

export type AttemptRead = typeof AttemptReadSchema.infer

export const JobWithAttemptsReadSchema = type({
  'job?': JobReadSchema,
  'attempts?': type(AttemptReadSchema).array(),
}).configure({ ref: 'JobWithAttemptsRead' })

export type JobWithAttemptsRead = typeof JobWithAttemptsReadSchema.infer

export const JobCreatedAtSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('epoch time of the latest sync job. null if no sync job has taken place.')
  .configure({ ref: 'JobCreatedAt' })

export type JobCreatedAt = typeof JobCreatedAtSchema.infer

export const JobReadListSchema = type({
  jobs: type(JobWithAttemptsReadSchema).array(),
  totalJobCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the total count of jobs for the specified connection'),
}).configure({ ref: 'JobReadList' })

export type JobReadList = typeof JobReadListSchema.infer

export const AttemptInfoReadSchema = type({
  attempt: AttemptReadSchema,
  'logType?': LogFormatTypeSchema,
  'logs?': type(LogEventsSchema).or(LogReadSchema),
}).configure({ ref: 'AttemptInfoRead' })

export type AttemptInfoRead = typeof AttemptInfoReadSchema.infer

export const JobInfoReadSchema = type({
  job: JobReadSchema,
  attempts: type(AttemptInfoReadSchema).array(),
}).configure({ ref: 'JobInfoRead' })

export type JobInfoRead = typeof JobInfoReadSchema.infer

export const JobInfoLightReadSchema = type({ job: JobReadSchema }).configure({
  ref: 'JobInfoLightRead',
})

export type JobInfoLightRead = typeof JobInfoLightReadSchema.infer

export const CheckDataWorkerCapacityReadSchema = type({
  capacityAvailable: 'boolean',
  useOnDemandCapacity: 'boolean',
}).configure({ ref: 'CheckDataWorkerCapacityRead' })

export type CheckDataWorkerCapacityRead = typeof CheckDataWorkerCapacityReadSchema.infer

export const JobOptionalReadSchema = type({ 'job?': JobReadSchema }).configure({
  ref: 'JobOptionalRead',
})

export type JobOptionalRead = typeof JobOptionalReadSchema.infer

export const JobDebugInfoReadSchema = type({
  job: JobDebugReadSchema,
  attempts: type(AttemptInfoReadSchema).array(),
  'workflowState?': WorkflowStateReadSchema,
}).configure({ ref: 'JobDebugInfoRead' })

export type JobDebugInfoRead = typeof JobDebugInfoReadSchema.infer

export const JobExplainReadSchema = type({ jobId: JobIdSchema, explanation: 'string' }).configure({
  ref: 'JobExplainRead',
})

export type JobExplainRead = typeof JobExplainReadSchema.infer

export const JobLogsSchema = type({
  logType: LogFormatTypeSchema,
  'logEvents?': LogEventsSchema,
  'logLines?': 'string[]',
}).configure({ ref: 'JobLogs' })

export type JobLogs = typeof JobLogsSchema.infer

export const HealthCheckReadSchema = type({ available: 'boolean' }).configure({
  ref: 'HealthCheckRead',
})

export type HealthCheckRead = typeof HealthCheckReadSchema.infer

export const CheckConnectionReadSchema = type({
  'status?': "'succeeded' | 'failed'",
  'message?': 'string',
  jobInfo: SynchronousJobReadSchema,
}).configure({ ref: 'CheckConnectionRead' })

export type CheckConnectionRead = typeof CheckConnectionReadSchema.infer

export const StreamFieldStatusChangedSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'status?': "'enabled' | 'disabled'",
  'fields?': 'string[]',
})
  .describe('Describes the fields newly enabled or disabled in a stream.')
  .configure({ ref: 'StreamFieldStatusChanged' })

export type StreamFieldStatusChanged = typeof StreamFieldStatusChangedSchema.infer

export const StreamPrimaryKeyDiffSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'prev?': type(FieldNameSchema).array(),
  'current?': type(FieldNameSchema).array(),
})
  .describe('Primary key changed')
  .configure({ ref: 'StreamPrimaryKeyDiff' })

export type StreamPrimaryKeyDiff = typeof StreamPrimaryKeyDiffSchema.infer

export const StreamCursorFieldDiffSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'prev?': 'string[]',
  'current?': 'string[]',
})
  .describe('Cursor field changed')
  .configure({ ref: 'StreamCursorFieldDiff' })

export type StreamCursorFieldDiff = typeof StreamCursorFieldDiffSchema.infer

export const StreamSyncModeDiffSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'prevSourceSyncMode?': SyncModeSchema,
  'prevDestinationSyncMode?': DestinationSyncModeSchema,
  'currentSourceSyncMode?': SyncModeSchema,
  'currentDestinationSyncMode?': DestinationSyncModeSchema,
})
  .describe('Sync mode changed')
  .configure({ ref: 'StreamSyncModeDiff' })

export type StreamSyncModeDiff = typeof StreamSyncModeDiffSchema.infer

export const CatalogConfigDiffSchema = type({
  'streamsEnabled?': type(StreamFieldStatusChangedSchema)
    .array()
    .describe('list of new streams enabled. Order does not matter.'),
  'streamsDisabled?': type(StreamFieldStatusChangedSchema)
    .array()
    .describe('list of streams disabled. Order does not matter.'),
  'fieldsEnabled?': type(StreamFieldStatusChangedSchema)
    .array()
    .describe('list of new fields enabled. Order does not matter.'),
  'fieldsDisabled?': type(StreamFieldStatusChangedSchema)
    .array()
    .describe('list of fields disabled. Order does not matter.'),
  'primaryKeysChanged?': type(StreamPrimaryKeyDiffSchema)
    .array()
    .describe('list of changes for primary keys. Order does not matter.'),
  'cursorFieldsChanged?': type(StreamCursorFieldDiffSchema)
    .array()
    .describe('list of changes for cursor fields. Order does not matter.'),
  'syncModesChanged?': type(StreamSyncModeDiffSchema)
    .array()
    .describe('list of changes for sync mode. Order does not matter.'),
})
  .describe('Describes the difference between two configured catalogs.')
  .configure({ ref: 'CatalogConfigDiff' })

export type CatalogConfigDiff = typeof CatalogConfigDiffSchema.infer

export const AirbyteCatalogDiffSchema = type({
  'catalogDiff?': CatalogDiffSchema,
  'catalogConfigDiff?': CatalogConfigDiffSchema,
})
  .describe(
    'Describes the difference between two Airbyte catalogs. Include both source schema diff and schema config diff.',
  )
  .configure({ ref: 'AirbyteCatalogDiff' })

export type AirbyteCatalogDiff = typeof AirbyteCatalogDiffSchema.infer

export const FieldDataTypeDiffSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'fieldName?': 'string',
  'prev?': 'string',
  'current?': 'string',
})
  .describe('Field data type changed')
  .configure({ ref: 'FieldDataTypeDiff' })

export type FieldDataTypeDiff = typeof FieldDataTypeDiffSchema.infer

export const ActorDefinitionRequestBodySchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ActorDefinitionRequestBody' })

export type ActorDefinitionRequestBody = typeof ActorDefinitionRequestBodySchema.infer

export const DbMigrationStateSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'DbMigrationState' })

export type DbMigrationState = typeof DbMigrationStateSchema.infer

export const DbMigrationReadSchema = type({
  migrationType: 'string',
  migrationVersion: 'string',
  migrationDescription: 'string',
  'migrationState?': DbMigrationStateSchema,
  'migratedBy?': 'string',
  'migratedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'migrationScript?': 'string',
}).configure({ ref: 'DbMigrationRead' })

export type DbMigrationRead = typeof DbMigrationReadSchema.infer

export const DbMigrationReadListSchema = type({
  'migrations?': type(DbMigrationReadSchema).array(),
}).configure({ ref: 'DbMigrationReadList' })

export type DbMigrationReadList = typeof DbMigrationReadListSchema.infer

export const DbMigrationExecutionReadSchema = type({
  'initialVersion?': 'string',
  'targetVersion?': 'string',
  'executedMigrations?': type(DbMigrationReadSchema).array(),
}).configure({ ref: 'DbMigrationExecutionRead' })

export type DbMigrationExecutionRead = typeof DbMigrationExecutionReadSchema.infer

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = typeof OAuthInputConfigurationSchema.infer

export const EmbeddedSourceOauthConsentRequestSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  'sourceId?': SourceIdSchema,
}).configure({ ref: 'EmbeddedSourceOauthConsentRequest' })

export type EmbeddedSourceOauthConsentRequest = typeof EmbeddedSourceOauthConsentRequestSchema.infer

export const SourceOauthConsentRequestSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
  'sourceId?': SourceIdSchema,
  'requestedScopes?': type('string[]').describe(
    "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
  ),
  'requestedOptionalScopes?': type('string[]').describe(
    "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
  ),
}).configure({ ref: 'SourceOauthConsentRequest' })

export type SourceOauthConsentRequest = typeof SourceOauthConsentRequestSchema.infer

export const BuilderProjectOauthConsentRequestSchema = type({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
}).configure({ ref: 'BuilderProjectOauthConsentRequest' })

export type BuilderProjectOauthConsentRequest = typeof BuilderProjectOauthConsentRequestSchema.infer

export const DestinationOauthConsentRequestSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
  'destinationId?': DestinationIdSchema,
}).configure({ ref: 'DestinationOauthConsentRequest' })

export type DestinationOauthConsentRequest = typeof DestinationOauthConsentRequestSchema.infer

export const OAuthConsentReadSchema = type({ consentUrl: 'string' }).configure({
  ref: 'OAuthConsentRead',
})

export type OAuthConsentRead = typeof OAuthConsentReadSchema.infer

export const CompleteConnectorBuilderProjectOauthRequestSchema = type({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  'queryParams?': type('unknown').describe(
    'The query parameters present in the redirect URL after a user granted consent e.g auth code',
  ),
  'redirectUrl?': type('string').describe(
    'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
  ),
}).configure({ ref: 'CompleteConnectorBuilderProjectOauthRequest' })

export type CompleteConnectorBuilderProjectOauthRequest =
  typeof CompleteConnectorBuilderProjectOauthRequestSchema.infer

export const CompleteSourceOauthRequestSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  'redirectUrl?': type('string').describe(
    'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
  ),
  'queryParams?': type('unknown').describe(
    'The query parameters present in the redirect URL after a user granted consent e.g auth code',
  ),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
  'returnSecretCoordinate?': type('boolean').describe(
    'If set to true, returns a secret coordinate which references the stored tokens. By default, returns raw tokens.',
  ),
  'sourceId?': SourceIdSchema,
  'requestedScopes?': type('string[]').describe(
    "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
  ),
  'requestedOptionalScopes?': type('string[]').describe(
    "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
  ),
}).configure({ ref: 'CompleteSourceOauthRequest' })

export type CompleteSourceOauthRequest = typeof CompleteSourceOauthRequestSchema.infer

export const RevokeSourceOauthTokensRequestSchema = type({
  workspaceId: WorkspaceIdSchema,
  sourceId: SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
}).configure({ ref: 'RevokeSourceOauthTokensRequest' })

export type RevokeSourceOauthTokensRequest = typeof RevokeSourceOauthTokensRequestSchema.infer

export const SourceOAuthScopesRequestSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'SourceOAuthScopesRequest' })

export type SourceOAuthScopesRequest = typeof SourceOAuthScopesRequestSchema.infer

export const OAuthScopeItemSchema = type({ scope: 'string' }).configure({ ref: 'OAuthScopeItem' })

export type OAuthScopeItem = typeof OAuthScopeItemSchema.infer

export const SourceOAuthScopesReadSchema = type({
  scopes: type(OAuthScopeItemSchema).array(),
  optionalScopes: type(OAuthScopeItemSchema).array(),
  scopeJoinStrategy: "'space' | 'comma' | 'plus'",
}).configure({ ref: 'SourceOAuthScopesRead' })

export type SourceOAuthScopesRead = typeof SourceOAuthScopesReadSchema.infer

export const CompleteDestinationOAuthRequestSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  'redirectUrl?': type('string').describe(
    'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
  ),
  'queryParams?': type('unknown').describe(
    'The query parameters present in the redirect URL after a user granted consent e.g auth code',
  ),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
  'destinationId?': DestinationIdSchema,
}).configure({ ref: 'CompleteDestinationOAuthRequest' })

export type CompleteDestinationOAuthRequest = typeof CompleteDestinationOAuthRequestSchema.infer

export const CompleteOAuthResponseSchema = type({
  request_succeeded: 'boolean',
  'request_error?': 'string',
  auth_payload: 'unknown',
}).configure({ ref: 'CompleteOAuthResponse' })

export type CompleteOAuthResponse = typeof CompleteOAuthResponseSchema.infer

export const SetInstancewideSourceOauthParamsRequestBodySchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  params: 'unknown',
}).configure({ ref: 'SetInstancewideSourceOauthParamsRequestBody' })

export type SetInstancewideSourceOauthParamsRequestBody =
  typeof SetInstancewideSourceOauthParamsRequestBodySchema.infer

export const SetInstancewideDestinationOauthParamsRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: 'unknown',
}).configure({ ref: 'SetInstancewideDestinationOauthParamsRequestBody' })

export type SetInstancewideDestinationOauthParamsRequestBody =
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema.infer

export const WorkspaceOverrideOauthParamsRequestBodySchema = type({
  definitionId: 'string.uuid',
  params: 'unknown',
  workspaceId: WorkspaceIdSchema,
  actorType: ActorTypeSchema,
}).configure({ ref: 'WorkspaceOverrideOauthParamsRequestBody' })

export type WorkspaceOverrideOauthParamsRequestBody =
  typeof WorkspaceOverrideOauthParamsRequestBodySchema.infer

export const WebBackendCheckUpdatesReadSchema = type({
  destinationDefinitions: 'number.integer',
  sourceDefinitions: 'number.integer',
})
  .describe('Summary of source and destination definitions that could be updated')
  .configure({ ref: 'WebBackendCheckUpdatesRead' })

export type WebBackendCheckUpdatesRead = typeof WebBackendCheckUpdatesReadSchema.infer

export const WebBackendValidateMappersRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  streamDescriptor: StreamDescriptorSchema,
  mappers: type(ConfiguredStreamMapperSchema)
    .array()
    .describe('Mappers that should be applied to the stream before writing to the destination.'),
}).configure({ ref: 'WebBackendValidateMappersRequestBody' })

export type WebBackendValidateMappersRequestBody =
  typeof WebBackendValidateMappersRequestBodySchema.infer

export const FieldSpecSchema = type({
  name: 'string',
  isSelectedPrimaryKey: 'boolean',
  isSelectedCursor: 'boolean',
  type: "'STRING' | 'BOOLEAN' | 'DATE' | 'TIMESTAMP_WITHOUT_TIMEZONE' | 'TIMESTAMP_WITH_TIMEZONE' | 'TIME_WITHOUT_TIMEZONE' | 'TIME_WITH_TIMEZONE' | 'INTEGER' | 'NUMBER' | 'ARRAY' | 'OBJECT' | 'MULTI' | 'UNKNOWN'",
}).configure({ ref: 'FieldSpec' })

export type FieldSpec = typeof FieldSpecSchema.infer

export const MapperValidationErrorTypeSchema = type(
  "'MISSING_MAPPER' | 'INVALID_MAPPER_CONFIG' | 'FIELD_NOT_FOUND' | 'FIELD_ALREADY_EXISTS'",
).configure({ ref: 'MapperValidationErrorType' })

export type MapperValidationErrorType = typeof MapperValidationErrorTypeSchema.infer

export const MapperValidationErrorSchema = type({
  type: MapperValidationErrorTypeSchema,
  message: 'string',
}).configure({ ref: 'MapperValidationError' })

export type MapperValidationError = typeof MapperValidationErrorSchema.infer

export const MapperValidationResultSchema = type({
  'id?': 'string.uuid',
  outputFields: type(FieldSpecSchema).array(),
  inputFields: type(FieldSpecSchema).array(),
  'validationError?': MapperValidationErrorSchema,
}).configure({ ref: 'MapperValidationResult' })

export type MapperValidationResult = typeof MapperValidationResultSchema.infer

export const WebBackendValidateMappersResponseSchema = type({
  initialFields: type(FieldSpecSchema).array(),
  outputFields: type(FieldSpecSchema).array(),
  mappers: type(MapperValidationResultSchema).array(),
}).configure({ ref: 'WebBackendValidateMappersResponse' })

export type WebBackendValidateMappersResponse = typeof WebBackendValidateMappersResponseSchema.infer

export const WebBackendConnectionListSortKeySchema = type(
  "'connectionName_asc' | 'connectionName_desc' | 'sourceName_asc' | 'sourceName_desc' | 'destinationName_asc' | 'destinationName_desc' | 'lastSync_asc' | 'lastSync_desc'",
)
  .describe('Available sort keys for connection list pagination')
  .configure({ ref: 'WebBackendConnectionListSortKey' })

export type WebBackendConnectionListSortKey = typeof WebBackendConnectionListSortKeySchema.infer

export const WebBackendConnectionListFiltersSchema = type({
  'sourceDefinitionIds?': type(SourceDefinitionIdSchema)
    .array()
    .describe('Filter connections by source connector definition types'),
  'destinationDefinitionIds?': type(DestinationDefinitionIdSchema)
    .array()
    .describe('Filter connections by destination connector definition types'),
  'statuses?': type("'healthy' | 'failed' | 'running' | 'paused'")
    .array()
    .describe('Filter connections by their current sync status'),
  'states?': type(ActorStatusSchema)
    .array()
    .describe('Filter connections by their active/inactive state'),
  'tagIds?': type(TagIdSchema).array().describe('Filter connections by tags'),
  'searchTerm?': type('string').describe(
    'Search term to filter connections by name, source name, destination name, etc.',
  ),
  'onDemandEnabled?': type('boolean').describe(
    'Filter connections by whether on-demand capacity fallback is enabled',
  ),
}).configure({ ref: 'WebBackendConnectionListFilters' })

export type WebBackendConnectionListFilters = typeof WebBackendConnectionListFiltersSchema.infer

export const WebBackendConnectionListRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  'sourceId?': type(SourceIdSchema).array(),
  'destinationId?': type(DestinationIdSchema).array(),
  'cursor?': ConnectionIdSchema,
  'sortKey?': WebBackendConnectionListSortKeySchema.describe(
    'Sort key that determines the order of results',
  ),
  'filters?': WebBackendConnectionListFiltersSchema.describe('Filters for list of of results'),
  'pageSize?': type('number.integer').describe('Number of connections to return in the list'),
}).configure({ ref: 'WebBackendConnectionListRequestBody' })

export type WebBackendConnectionListRequestBody =
  typeof WebBackendConnectionListRequestBodySchema.infer

export const WebBackendConnectionListItemSchema = type({
  connectionId: ConnectionIdSchema,
  name: 'string',
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  source: SourceSnippetReadSchema,
  destination: DestinationSnippetReadSchema,
  'latestSyncJobCreatedAt?': JobCreatedAtSchema,
  'latestSyncJobStatus?': JobStatusSchema,
  isSyncing: 'boolean',
  schemaChange: SchemaChangeSchema,
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: type(TagSchema).array(),
  onDemandEnabled: type('boolean').describe(
    'Whether this connection will use on-demand capacity if committed capacity is exhausted',
  ),
})
  .describe('Information about a connection that shows up in the connection list view.')
  .configure({ ref: 'WebBackendConnectionListItem' })

export type WebBackendConnectionListItem = typeof WebBackendConnectionListItemSchema.infer

export const WebBackendConnectionReadSchema = type({
  connectionId: ConnectionIdSchema,
  name: 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  syncCatalog: AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  'statusReason?': type('string | null').describe(
    'Optional reason explaining the current state of the connection',
  ),
  'operationIds?': type(OperationIdSchema).array(),
  source: SourceReadSchema,
  destination: DestinationReadSchema,
  'operations?': type(OperationReadSchema).array(),
  'latestSyncJobCreatedAt?': JobCreatedAtSchema,
  'latestSyncJobStatus?': JobStatusSchema,
  isSyncing: 'boolean',
  'resourceRequirements?': ResourceRequirementsSchema,
  'catalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'catalogDiff?': CatalogDiffSchema,
  'dataplaneGroupId?': 'string.uuid',
  schemaChange: SchemaChangeSchema,
  notifySchemaChanges: 'boolean',
  notifySchemaChangesByEmail: 'boolean',
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: type(TagSchema).array(),
  onDemandEnabled: type('boolean').describe(
    'Whether this connection will use on-demand capacity if committed capacity is exhausted',
  ),
}).configure({ ref: 'WebBackendConnectionRead' })

export type WebBackendConnectionRead = typeof WebBackendConnectionReadSchema.infer

export const WebBackendDescribeCronExpressionRequestBodySchema = type({
  cronExpression: 'string',
}).configure({ ref: 'WebBackendDescribeCronExpressionRequestBody' })

export type WebBackendDescribeCronExpressionRequestBody =
  typeof WebBackendDescribeCronExpressionRequestBodySchema.infer

export const WebBackendCronExpressionDescriptionSchema = type({
  cronExpression: 'string',
  description: 'string',
  nextExecutions: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp of a scheduled execution'),
  )
    .array()
    .describe('Array of Unix timestamps for the next execution times'),
}).configure({ ref: 'WebBackendCronExpressionDescription' })

export type WebBackendCronExpressionDescription =
  typeof WebBackendCronExpressionDescriptionSchema.infer

export const WebBackendConnectionReadListSchema = type({
  connections: type(WebBackendConnectionListItemSchema).array(),
  'page_size?': 'number.integer',
  'num_connections?': 'number.integer',
}).configure({ ref: 'WebBackendConnectionReadList' })

export type WebBackendConnectionReadList = typeof WebBackendConnectionReadListSchema.infer

export const AirbyteArchiveSchema = type('File')
  .describe('Tarball Archive (.tar.gz) of Airbyte Configuration and Database')
  .configure({ ref: 'AirbyteArchive' })

export type AirbyteArchive = typeof AirbyteArchiveSchema.infer

export const ImportReadSchema = type({
  status: "'succeeded' | 'failed'",
  'reason?': 'string',
}).configure({ ref: 'ImportRead' })

export type ImportRead = typeof ImportReadSchema.infer

export const ResourceIdSchema = type('string.uuid').configure({ ref: 'ResourceId' })

export type ResourceId = typeof ResourceIdSchema.infer

export const UploadReadSchema = type({
  status: "'succeeded' | 'failed'",
  'resourceId?': ResourceIdSchema,
}).configure({ ref: 'UploadRead' })

export type UploadRead = typeof UploadReadSchema.infer

export const ImportRequestBodySchema = type({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'ImportRequestBody' })

export type ImportRequestBody = typeof ImportRequestBodySchema.infer

export const WorkflowIdSchema = type('string').configure({ ref: 'WorkflowId' })

export type WorkflowId = typeof WorkflowIdSchema.infer

export const SaveStatsRequestBodySchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  stats: AttemptStatsSchema,
  'streamStats?': type(AttemptStreamStatsSchema).array(),
  'connectionId?': ConnectionIdSchema,
}).configure({ ref: 'SaveStatsRequestBody' })

export type SaveStatsRequestBody = typeof SaveStatsRequestBodySchema.infer

export const StreamAttemptMetadataSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
  wasBackfilled: 'boolean',
  wasResumed: 'boolean',
}).configure({ ref: 'StreamAttemptMetadata' })

export type StreamAttemptMetadata = typeof StreamAttemptMetadataSchema.infer

export const SaveStreamAttemptMetadataRequestBodySchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  'streamMetadata?': type(StreamAttemptMetadataSchema).array(),
  stats: 'unknown',
}).configure({ ref: 'SaveStreamAttemptMetadataRequestBody' })

export type SaveStreamAttemptMetadataRequestBody =
  typeof SaveStreamAttemptMetadataRequestBodySchema.infer

export const AttemptSyncConfigSchema = type({
  sourceConfiguration: SourceConfigurationSchema,
  destinationConfiguration: DestinationConfigurationSchema,
  'state?': ConnectionStateSchema,
}).configure({ ref: 'AttemptSyncConfig' })

export type AttemptSyncConfig = typeof AttemptSyncConfigSchema.infer

export const SaveAttemptSyncConfigRequestBodySchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  syncConfig: AttemptSyncConfigSchema,
}).configure({ ref: 'SaveAttemptSyncConfigRequestBody' })

export type SaveAttemptSyncConfigRequestBody = typeof SaveAttemptSyncConfigRequestBodySchema.infer

export const GetAttemptStatsRequestBodySchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
}).configure({ ref: 'GetAttemptStatsRequestBody' })

export type GetAttemptStatsRequestBody = typeof GetAttemptStatsRequestBodySchema.infer

export const InternalOperationResultSchema = type({ succeeded: 'boolean' }).configure({
  ref: 'InternalOperationResult',
})

export type InternalOperationResult = typeof InternalOperationResultSchema.infer

export const DiscoverCatalogResultSchema = type({ catalogId: 'string.uuid' }).configure({
  ref: 'DiscoverCatalogResult',
})

export type DiscoverCatalogResult = typeof DiscoverCatalogResultSchema.infer

export const StreamStatusIdSchema = type('string.uuid').configure({ ref: 'StreamStatusId' })

export type StreamStatusId = typeof StreamStatusIdSchema.infer

export const StreamStatusRunStateSchema = type(
  "'PENDING' | 'RUNNING' | 'COMPLETE' | 'INCOMPLETE' | 'RATE_LIMITED'",
)
  .describe(
    'Values:\n  * `PENDING` - The stream operation has been selected to run\n  * `RUNNING` - The stream operation is running\n  * `COMPLETE` - The stream operation ran successfully to completion\n  * `INCOMPLETE` - The stream operation has terminated in an incomplete state.\n  See StreamStatusIncompleteRunCause for more details.\n  * `RATE_LIMITED` - The stream is rate limited because the source has run out of API quota.\n',
  )
  .configure({ ref: 'StreamStatusRunState' })

export type StreamStatusRunState = typeof StreamStatusRunStateSchema.infer

export const StreamStatusIncompleteRunCauseSchema = type("'FAILED' | 'CANCELED'")
  .describe(
    'Values:\n  * `FAILED` - A failure has occurred\n  * `CANCELED` - The run has been canceled\n',
  )
  .configure({ ref: 'StreamStatusIncompleteRunCause' })

export type StreamStatusIncompleteRunCause = typeof StreamStatusIncompleteRunCauseSchema.infer

export const StreamStatusJobTypeSchema = type("'SYNC' | 'RESET'").configure({
  ref: 'StreamStatusJobType',
})

export type StreamStatusJobType = typeof StreamStatusJobTypeSchema.infer

export const StreamStatusRateLimitedMetadataSchema = type({
  'quotaReset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'StreamStatusRateLimitedMetadata' })

export type StreamStatusRateLimitedMetadata = typeof StreamStatusRateLimitedMetadataSchema.infer

export const StreamStatusListRequestBodySchema = type({
  'attemptNumber?': AttemptNumberSchema,
  'connectionId?': ConnectionIdSchema,
  'jobId?': JobIdSchema,
  'jobType?': StreamStatusJobTypeSchema,
  pagination: PaginationSchema,
  'streamName?': 'string',
  'streamNamespace?': 'string',
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'StreamStatusListRequestBody' })

export type StreamStatusListRequestBody = typeof StreamStatusListRequestBodySchema.infer

export const StreamStatusCreateRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  'incompleteRunCause?': StreamStatusIncompleteRunCauseSchema,
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: 'string',
  'streamNamespace?': 'string',
  transitionedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workspaceId: WorkspaceIdSchema,
  'metadata?': StreamStatusRateLimitedMetadataSchema,
}).configure({ ref: 'StreamStatusCreateRequestBody' })

export type StreamStatusCreateRequestBody = typeof StreamStatusCreateRequestBodySchema.infer

export const StreamStatusUpdateRequestBodySchema = type(StreamStatusCreateRequestBodySchema)
  .and(type({ id: StreamStatusIdSchema }))
  .configure({ ref: 'StreamStatusUpdateRequestBody' })

export type StreamStatusUpdateRequestBody = typeof StreamStatusUpdateRequestBodySchema.infer

export const AuthConfigurationSchema = type({
  mode: "'none' | 'simple' | 'oidc'",
  'clientId?': 'string',
  'defaultRealm?': 'string',
  'authorizationServerUrl?': 'string',
  'audience?': 'string',
  'extraScopes?': 'string',
}).configure({ ref: 'AuthConfiguration' })

export type AuthConfiguration = typeof AuthConfigurationSchema.infer

export const InstanceConfigurationResponseSchema = type({
  edition: "'community' | 'pro' | 'trial'",
  version: type('string').describe('release version for the corresponding edition'),
  auth: AuthConfigurationSchema,
  airbyteUrl: 'string',
  initialSetupComplete: 'boolean',
  defaultUserId: 'string.uuid',
  defaultOrganizationId: 'string.uuid',
  defaultOrganizationEmail: 'string.email',
  'defaultWorkspaceId?': 'string.uuid',
  trackingStrategy: "'logging' | 'segment'",
}).configure({ ref: 'InstanceConfigurationResponse' })

export type InstanceConfigurationResponse = typeof InstanceConfigurationResponseSchema.infer

export const InstanceConfigurationSetupRequestBodySchema = type({
  email: 'string',
  anonymousDataCollection: 'boolean',
  initialSetupComplete: 'boolean',
  displaySetupWizard: 'boolean',
  'userName?': type('string').describe(
    "Optional name of the user to create. Defaults to 'Default User' if not specified.",
  ),
  'organizationName?': type('string').describe(
    "Optional name of the organization to create. Defaults to 'Default Organization' if not specified.",
  ),
}).configure({ ref: 'InstanceConfigurationSetupRequestBody' })

export type InstanceConfigurationSetupRequestBody =
  typeof InstanceConfigurationSetupRequestBodySchema.infer

export const StreamStatusReadSchema = type({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  id: StreamStatusIdSchema,
  jobId: JobIdSchema,
  'incompleteRunCause?': StreamStatusIncompleteRunCauseSchema,
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: 'string',
  'streamNamespace?': 'string',
  transitionedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workspaceId: WorkspaceIdSchema,
  'metadata?': StreamStatusRateLimitedMetadataSchema,
}).configure({ ref: 'StreamStatusRead' })

export type StreamStatusRead = typeof StreamStatusReadSchema.infer

export const WebappConfigResponseSchema = type({
  version: 'string',
  edition: 'string',
  'datadogApplicationId?': 'string',
  'datadogClientToken?': 'string',
  'datadogSite?': 'string',
  'datadogService?': 'string',
  'datadogEnv?': 'string',
  'hockeystackApiKey?': 'string',
  'keycloakBaseUrl?': 'string',
  'launchdarklyKey?': 'string',
  'osanoKey?': 'string',
  'segmentToken?': 'string',
  'sonarApiUrl?': 'string',
  'coralAgentsApiUrl?': 'string',
  'zendeskKey?': 'string',
  'fullstoryGuidesOrgId?': 'string',
}).configure({ ref: 'WebappConfigResponse' })

export type WebappConfigResponse = typeof WebappConfigResponseSchema.infer

export const StreamStatusReadListSchema = type({
  'streamStatuses?': type(StreamStatusReadSchema).array(),
}).configure({ ref: 'StreamStatusReadList' })

export type StreamStatusReadList = typeof StreamStatusReadListSchema.infer

export const NotificationWebhookConfigValidationRequestBodySchema = type({
  slackConfiguration: SlackNotificationConfigurationSchema,
  'notificationTrigger?': NotificationTriggerSchema,
  NotificationTrigger: 'unknown',
}).configure({ ref: 'NotificationWebhookConfigValidationRequestBody' })

export type NotificationWebhookConfigValidationRequestBody =
  typeof NotificationWebhookConfigValidationRequestBodySchema.infer

export const RetryStateReadSchema = type({
  id: 'string.uuid',
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: 'number.integer',
  totalCompleteFailures: 'number.integer',
  successivePartialFailures: 'number.integer',
  totalPartialFailures: 'number.integer',
}).configure({ ref: 'RetryStateRead' })

export type RetryStateRead = typeof RetryStateReadSchema.infer

export const JobRetryStateRequestBodySchema = type({
  'id?': 'string.uuid',
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: 'number.integer',
  totalCompleteFailures: 'number.integer',
  successivePartialFailures: 'number.integer',
  totalPartialFailures: 'number.integer',
}).configure({ ref: 'JobRetryStateRequestBody' })

export type JobRetryStateRequestBody = typeof JobRetryStateRequestBodySchema.infer

export const ListWorkspacesInOrganizationRequestBodySchema = type({
  organizationId: 'string.uuid',
  'pagination?': PaginationSchema,
  'nameContains?': 'string',
}).configure({ ref: 'ListWorkspacesInOrganizationRequestBody' })

export type ListWorkspacesInOrganizationRequestBody =
  typeof ListWorkspacesInOrganizationRequestBodySchema.infer

export const ListWorkspacesByUserRequestBodySchema = type({
  userId: 'string.uuid',
  'pagination?': PaginationSchema,
  'nameContains?': 'string',
}).configure({ ref: 'ListWorkspacesByUserRequestBody' })

export type ListWorkspacesByUserRequestBody = typeof ListWorkspacesByUserRequestBodySchema.infer

export const WorkspaceUserReadSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  userId: UserIdSchema,
  'isDefaultWorkspace?': 'boolean',
  email: 'string.email',
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'WorkspaceUserRead' })

export type WorkspaceUserRead = typeof WorkspaceUserReadSchema.infer

export const WorkspaceUserReadListSchema = type({
  users: type(WorkspaceUserReadSchema).array(),
}).configure({ ref: 'WorkspaceUserReadList' })

export type WorkspaceUserReadList = typeof WorkspaceUserReadListSchema.infer

export const UserWithPermissionInfoReadSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  'userId?': UserIdSchema,
  'email?': 'string.email',
  'permissionId?': 'string.uuid',
}).configure({ ref: 'UserWithPermissionInfoRead' })

export type UserWithPermissionInfoRead = typeof UserWithPermissionInfoReadSchema.infer

export const UserWithPermissionInfoReadListSchema = type({
  users: type(UserWithPermissionInfoReadSchema).array(),
}).configure({ ref: 'UserWithPermissionInfoReadList' })

export type UserWithPermissionInfoReadList = typeof UserWithPermissionInfoReadListSchema.infer

export const WorkspaceUserAccessInfoReadSchema = type({
  userId: UserIdSchema,
  userEmail: 'string.email',
  userName: 'string',
  workspaceId: WorkspaceIdSchema,
  'workspacePermission?': PermissionReadSchema,
  'organizationPermission?': PermissionReadSchema,
})
  .describe(
    "Information summarizing a user's access to a workspace. Includes the workspace-level and/or organization-level permission\nobject that grants the user access to the workspace in question, as well as basic user information to facilitate access\nmanagement of users in the workspace.\n",
  )
  .configure({ ref: 'WorkspaceUserAccessInfoRead' })

export type WorkspaceUserAccessInfoRead = typeof WorkspaceUserAccessInfoReadSchema.infer

export const WorkspaceUserAccessInfoReadListSchema = type({
  usersWithAccess: type(WorkspaceUserAccessInfoReadSchema).array(),
}).configure({ ref: 'WorkspaceUserAccessInfoReadList' })

export type WorkspaceUserAccessInfoReadList = typeof WorkspaceUserAccessInfoReadListSchema.infer

export const InvalidInputPropertySchema = type({
  propertyPath: 'string',
  'invalidValue?': 'string',
  'message?': 'string',
}).configure({ ref: 'InvalidInputProperty' })

export type InvalidInputProperty = typeof InvalidInputPropertySchema.infer

export const DeploymentMetadataReadSchema = type({
  id: 'string.uuid',
  mode: 'string',
  version: 'string',
}).configure({ ref: 'DeploymentMetadataRead' })

export type DeploymentMetadataRead = typeof DeploymentMetadataReadSchema.infer

export const TagListRequestBodySchema = type({ workspaceId: WorkspaceIdSchema }).configure({
  ref: 'TagListRequestBody',
})

export type TagListRequestBody = typeof TagListRequestBodySchema.infer

export const TagUpdateRequestBodySchema = type({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  color: 'string',
}).configure({ ref: 'TagUpdateRequestBody' })

export type TagUpdateRequestBody = typeof TagUpdateRequestBodySchema.infer

export const TagDeleteRequestBodySchema = type({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'TagDeleteRequestBody' })

export type TagDeleteRequestBody = typeof TagDeleteRequestBodySchema.infer

export const TagCreateRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  color: 'string',
}).configure({ ref: 'TagCreateRequestBody' })

export type TagCreateRequestBody = typeof TagCreateRequestBodySchema.infer

export const NotFoundKnownExceptionInfoSchema = type({
  'id?': 'string',
  'message?': 'string',
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
  'errorId?': 'string.uuid',
}).configure({ ref: 'NotFoundKnownExceptionInfo' })

export type NotFoundKnownExceptionInfo = typeof NotFoundKnownExceptionInfoSchema.infer

export const KnownExceptionInfoSchema = type({
  'message?': type('string').describe('Absent when the underlying exception has no message.'),
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
  'details?': type({}),
  'errorId?': 'string.uuid',
}).configure({ ref: 'KnownExceptionInfo' })

export type KnownExceptionInfo = typeof KnownExceptionInfoSchema.infer

export const InvalidInputExceptionInfoSchema = type({
  message: 'string',
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  validationErrors: type(InvalidInputPropertySchema).array(),
}).configure({ ref: 'InvalidInputExceptionInfo' })

export type InvalidInputExceptionInfo = typeof InvalidInputExceptionInfoSchema.infer

export const ConnectionJobRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
}).configure({ ref: 'ConnectionJobRequestBody' })

export type ConnectionJobRequestBody = typeof ConnectionJobRequestBodySchema.infer

export const PersistCancelJobRequestBodySchema = type({
  attemptFailureSummary: type({}).describe('Attempt failure summary serialized as a raw object'),
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
}).configure({ ref: 'PersistCancelJobRequestBody' })

export type PersistCancelJobRequestBody = typeof PersistCancelJobRequestBodySchema.infer

export const BooleanReadSchema = type({ value: 'boolean' }).configure({ ref: 'BooleanRead' })

export type BooleanRead = typeof BooleanReadSchema.infer

export const SecretStorageTypeSchema = type(
  "'local_testing' | 'google_secret_manager' | 'vault' | 'aws_secrets_manager' | 'azure_key_vault'",
).configure({ ref: 'SecretStorageType' })

export type SecretStorageType = typeof SecretStorageTypeSchema.infer

export const SecretPersistenceConfigurationJsonSchema = type({}).configure({
  ref: 'SecretPersistenceConfigurationJson',
})

export type SecretPersistenceConfigurationJson =
  typeof SecretPersistenceConfigurationJsonSchema.infer

export const SecretStorageCreateRequestBodySchema = type({
  descriptor: 'string',
  secretStorageType: SecretStorageTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
  'config?': SecretPersistenceConfigurationJsonSchema,
  'isConfiguredFromEnvironment?': 'boolean',
})
  .describe('Object representing a secret storage create request')
  .configure({ ref: 'SecretStorageCreateRequestBody' })

export type SecretStorageCreateRequestBody = typeof SecretStorageCreateRequestBodySchema.infer

export const SecretStorageListRequestBodySchema = type({
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
})
  .describe('Request body for listing secret storage')
  .configure({ ref: 'SecretStorageListRequestBody' })

export type SecretStorageListRequestBody = typeof SecretStorageListRequestBodySchema.infer

export const SecretPersistenceTypeSchema = type(
  "'testing' | 'google' | 'vault' | 'aws' | 'azure'",
).configure({ ref: 'SecretPersistenceType' })

export type SecretPersistenceType = typeof SecretPersistenceTypeSchema.infer

export const CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = type({
  secretPersistenceType: SecretPersistenceTypeSchema,
  configuration: type({}),
  scope: ScopeTypeSchema,
  scopeId: 'string.uuid',
})
  .describe('Object representing a secret persistence configuration create/update request')
  .configure({ ref: 'CreateOrUpdateSecretsPersistenceConfigRequestBody' })

export type CreateOrUpdateSecretsPersistenceConfigRequestBody =
  typeof CreateOrUpdateSecretsPersistenceConfigRequestBodySchema.infer

export const SecretPersistenceConfigSchema = type({
  secretPersistenceType: SecretPersistenceTypeSchema,
  configuration: SecretPersistenceConfigurationJsonSchema,
  scopeType: ScopeTypeSchema,
  scopeId: 'string.uuid',
})
  .describe('Object representing a secret persistence configuration')
  .configure({ ref: 'SecretPersistenceConfig' })

export type SecretPersistenceConfig = typeof SecretPersistenceConfigSchema.infer

export const SecretPersistenceConfigGetRequestBodySchema = type({
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
})
  .describe('Request body for getting secret persistence config')
  .configure({ ref: 'SecretPersistenceConfigGetRequestBody' })

export type SecretPersistenceConfigGetRequestBody =
  typeof SecretPersistenceConfigGetRequestBodySchema.infer

export const SecretStorageIdSchema = type('string.uuid').configure({ ref: 'SecretStorageId' })

export type SecretStorageId = typeof SecretStorageIdSchema.infer

export const SecretStorageIdRequestBodySchema = type({ secretStorageId: SecretStorageIdSchema })
  .describe('Request body containing a secret storage ID')
  .configure({ ref: 'SecretStorageIdRequestBody' })

export type SecretStorageIdRequestBody = typeof SecretStorageIdRequestBodySchema.infer

export const MigrateSecretStorageRequestBodySchema = type({
  fromSecretStorageId: SecretStorageIdSchema,
  toSecretStorageId: SecretStorageIdSchema,
  scopeType: ScopeTypeSchema,
  scopeId: 'string.uuid',
})
  .describe('Request body for migrating secret storage')
  .configure({ ref: 'MigrateSecretStorageRequestBody' })

export type MigrateSecretStorageRequestBody = typeof MigrateSecretStorageRequestBodySchema.infer

export const SecretStorageReadSchema = type({
  id: SecretStorageIdSchema,
  'descriptor?': 'string',
  secretStorageType: SecretStorageTypeSchema,
  isConfiguredFromEnvironment: 'boolean',
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
  'config?': SecretPersistenceConfigurationJsonSchema,
})
  .describe('Object representing a secret storage')
  .configure({ ref: 'SecretStorageRead' })

export type SecretStorageRead = typeof SecretStorageReadSchema.infer

export const SecretStorageReadListSchema = type({
  secretStorages: type(SecretStorageReadSchema).array(),
})
  .describe('Object representing a list of secret storages')
  .configure({ ref: 'SecretStorageReadList' })

export type SecretStorageReadList = typeof SecretStorageReadListSchema.infer

export const ApplicationCreateSchema = type({ name: 'string' }).configure({
  ref: 'ApplicationCreate',
})

export type ApplicationCreate = typeof ApplicationCreateSchema.infer

export const ApplicationIdSchema = type('string.uuid').configure({ ref: 'ApplicationId' })

export type ApplicationId = typeof ApplicationIdSchema.infer

export const ApplicationIdRequestBodySchema = type({
  applicationId: ApplicationIdSchema,
  'includeTombstone?': 'boolean',
}).configure({ ref: 'ApplicationIdRequestBody' })

export type ApplicationIdRequestBody = typeof ApplicationIdRequestBodySchema.infer

export const ApplicationReadSchema = type({
  id: 'string',
  name: 'string',
  clientId: 'string',
  clientSecret: 'string',
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ApplicationRead' })

export type ApplicationRead = typeof ApplicationReadSchema.infer

export const ApplicationReadListSchema = type({
  applications: type(ApplicationReadSchema).array(),
}).configure({ ref: 'ApplicationReadList' })

export type ApplicationReadList = typeof ApplicationReadListSchema.infer

export const ApplicationTokenRequestSchema = type({
  client_id: 'string',
  client_secret: 'string',
}).configure({ ref: 'ApplicationTokenRequest' })

export type ApplicationTokenRequest = typeof ApplicationTokenRequestSchema.infer

export const ApplicationTokenRequestWithGrantSchema = type({
  client_id: 'string',
  client_secret: 'string',
  'grant-type?': "'client_credentials'",
  grant_type: 'unknown',
}).configure({ ref: 'ApplicationTokenRequestWithGrant' })

export type ApplicationTokenRequestWithGrant = typeof ApplicationTokenRequestWithGrantSchema.infer

export const AccessTokenSchema = type({ access_token: 'string' }).configure({ ref: 'AccessToken' })

export type AccessToken = typeof AccessTokenSchema.infer

export const PublicAccessTokenResponseSchema = type({
  access_token: 'string',
  token_type: "'Bearer'",
  expires_in: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'PublicAccessTokenResponse' })

export type PublicAccessTokenResponse = typeof PublicAccessTokenResponseSchema.infer

export const UserInvitationCreateRequestBodySchema = type({
  invitedEmail: 'string.email',
  permissionType: PermissionTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: 'string.uuid',
}).configure({ ref: 'UserInvitationCreateRequestBody' })

export type UserInvitationCreateRequestBody = typeof UserInvitationCreateRequestBodySchema.infer

export const UserInvitationCreateResponseSchema = type({
  'directlyAdded?': type('boolean').describe(
    'True if the request resulted in the user being directly added, without a created invitation.',
  ),
}).configure({ ref: 'UserInvitationCreateResponse' })

export type UserInvitationCreateResponse = typeof UserInvitationCreateResponseSchema.infer

export const UserInvitationStatusSchema = type(
  "'pending' | 'accepted' | 'cancelled' | 'declined'",
).configure({ ref: 'UserInvitationStatus' })

export type UserInvitationStatus = typeof UserInvitationStatusSchema.infer

export const UserInvitationAdminReadSchema = type({
  id: 'string.uuid',
  inviterUserId: 'string.uuid',
  invitedEmail: 'string.email',
  scopeId: 'string.uuid',
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'UserInvitationAdminRead' })

export type UserInvitationAdminRead = typeof UserInvitationAdminReadSchema.infer

export const UserInvitationListRequestBodySchema = type({
  scopeType: ScopeTypeSchema,
  scopeId: 'string.uuid',
}).configure({ ref: 'UserInvitationListRequestBody' })

export type UserInvitationListRequestBody = typeof UserInvitationListRequestBodySchema.infer

export const UserInvitationReadSchema = type({
  id: 'string.uuid',
  inviteCode: 'string',
  inviterUserId: 'string.uuid',
  invitedEmail: 'string.email',
  scopeId: 'string.uuid',
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'UserInvitationRead' })

export type UserInvitationRead = typeof UserInvitationReadSchema.infer

export const InviteCodeRequestBodySchema = type({ inviteCode: 'string' }).configure({
  ref: 'InviteCodeRequestBody',
})

export type InviteCodeRequestBody = typeof InviteCodeRequestBodySchema.infer

export const UserInvitationCancelRequestBodySchema = type({
  'id?': 'string.uuid',
  'inviteCode?': 'string',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .configure({ ref: 'UserInvitationCancelRequestBody' })

export type UserInvitationCancelRequestBody = typeof UserInvitationCancelRequestBodySchema.infer

export const RedirectUrlResponseSchema = type({ 'redirectUrl?': 'string.url' })
  .describe('')
  .configure({ ref: 'RedirectUrlResponse' })

export type RedirectUrlResponse = typeof RedirectUrlResponseSchema.infer

export const JobStatusEnumSchema = type(
  "'pending' | 'queued' | 'running' | 'incomplete' | 'failed' | 'succeeded' | 'cancelled'",
).configure({ ref: 'JobStatusEnum' })

export type JobStatusEnum = typeof JobStatusEnumSchema.infer

export const JobTypeEnumSchema = type("'sync' | 'reset' | 'refresh' | 'clear'")
  .describe(
    'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
  )
  .configure({ ref: 'JobTypeEnum' })

export type JobTypeEnum = typeof JobTypeEnumSchema.infer

export const JobResponseSchema = type({
  jobId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: JobStatusEnumSchema,
  jobType: JobTypeEnumSchema,
  startTime: 'string',
  connectionId: 'string.uuid',
  'lastUpdatedAt?': 'string',
  'duration?': type('string').describe('Duration of a sync in ISO_8601 format'),
  'bytesSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rowsSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .describe('Provides details of a single job.')
  .configure({ ref: 'JobResponse' })

export type JobResponse = typeof JobResponseSchema.infer

export const JobsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(JobResponseSchema).array(),
})
  .describe('')
  .configure({ ref: 'JobsResponse' })

export type JobsResponse = typeof JobsResponseSchema.infer

export const ConnectionSyncModeEnumSchema = type(
  "'full_refresh_overwrite' | 'full_refresh_overwrite_deduped' | 'full_refresh_append' | 'full_refresh_update' | 'full_refresh_soft_delete' | 'incremental_append' | 'incremental_deduped_history' | 'incremental_update' | 'incremental_soft_delete'",
).configure({ ref: 'ConnectionSyncModeEnum' })

export type ConnectionSyncModeEnum = typeof ConnectionSyncModeEnumSchema.infer

export const StreamConfigurationSchema = type({
  name: 'string',
  'namespace?': type('string').describe('Namespace of the stream.'),
  'syncMode?': ConnectionSyncModeEnumSchema,
  'cursorField?': type('string[]').describe(
    'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental` unless there is a default.',
  ),
  'primaryKey?': type('string[][]').describe(
    'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup` unless it is already supplied by the source schema.',
  ),
  'includeFiles?': type('boolean').describe(
    'Whether to move raw files from the source to the destination during the sync.',
  ),
  'destinationObjectName?': type('string').describe(
    'The name of the destination object that this stream will be written to, used for data activation destinations.',
  ),
  'selectedFields?': SelectedFieldsSchema.describe(
    'By default (if not provided in the request) all fields will be synced. Otherwise, only the fields in this list will be synced.',
  ),
  'mappers?': type(ConfiguredStreamMapperSchema)
    .array()
    .describe('Mappers that should be applied to the stream before writing to the destination.'),
})
  .describe('Configurations for a single stream.')
  .configure({ ref: 'StreamConfiguration' })

export type StreamConfiguration = typeof StreamConfigurationSchema.infer

export const StreamConfigurationsSchema = type({
  'streams?': type(StreamConfigurationSchema).array(),
})
  .describe('A list of configured stream options for a connection.')
  .configure({ ref: 'StreamConfigurations' })

export type StreamConfigurations = typeof StreamConfigurationsSchema.infer

export const ScheduleTypeEnumSchema = type("'manual' | 'cron'").configure({
  ref: 'ScheduleTypeEnum',
})

export type ScheduleTypeEnum = typeof ScheduleTypeEnumSchema.infer

export const AirbyteApiConnectionScheduleSchema = type({
  scheduleType: ScheduleTypeEnumSchema,
  'cronExpression?': 'string',
  'cronTimeZone?': type('string').describe(
    'Supported timezone ID or fixed offset for the cron schedule; defaults to UTC and cannot start with Etc.',
  ),
})
  .describe('schedule for when the the connection should run, per the schedule type')
  .configure({ ref: 'AirbyteApiConnectionSchedule' })

export type AirbyteApiConnectionSchedule = typeof AirbyteApiConnectionScheduleSchema.infer

export const NamespaceDefinitionEnumSchema = type("'source' | 'destination' | 'custom_format'")
  .describe('Define the location where the data will be stored in the destination')
  .configure({ ref: 'NamespaceDefinitionEnum' })

export type NamespaceDefinitionEnum = typeof NamespaceDefinitionEnumSchema.infer

export const NonBreakingSchemaUpdatesBehaviorEnumSchema = type(
  "'ignore' | 'disable_connection' | 'propagate_columns' | 'propagate_fully'",
)
  .describe(
    'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  )
  .configure({ ref: 'NonBreakingSchemaUpdatesBehaviorEnum' })

export type NonBreakingSchemaUpdatesBehaviorEnum =
  typeof NonBreakingSchemaUpdatesBehaviorEnumSchema.infer

export const ConnectionStatusEnumSchema = type(
  "'active' | 'inactive' | 'deprecated' | 'locked'",
).configure({ ref: 'ConnectionStatusEnum' })

export type ConnectionStatusEnum = typeof ConnectionStatusEnumSchema.infer

export const ConnectionCreateRequestSchema = type({
  'name?': type('string').describe('Optional name of the connection'),
  sourceId: 'string.uuid',
  destinationId: 'string.uuid',
  'configurations?': StreamConfigurationsSchema,
  'schedule?': AirbyteApiConnectionScheduleSchema,
  'dataResidency?': 'string',
  'namespaceDefinition?': NamespaceDefinitionEnumSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
  ),
  'nonBreakingSchemaUpdatesBehavior?': NonBreakingSchemaUpdatesBehaviorEnumSchema,
  'notifySchemaChanges?': type('boolean').describe(
    "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`. If omitted, it is true when the workspace's `connectionUpdate` settings have email or webhook enabled. Otherwise it is false.",
  ),
  'status?': ConnectionStatusEnumSchema,
  'tags?': type(TagSchema).array(),
}).configure({ ref: 'ConnectionCreateRequest' })

export type ConnectionCreateRequest = typeof ConnectionCreateRequestSchema.infer

export const NamespaceDefinitionEnumNoDefaultSchema = type(
  "'source' | 'destination' | 'custom_format'",
)
  .describe('Define the location where the data will be stored in the destination')
  .configure({ ref: 'NamespaceDefinitionEnumNoDefault' })

export type NamespaceDefinitionEnumNoDefault = typeof NamespaceDefinitionEnumNoDefaultSchema.infer

export const NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = type(
  "'ignore' | 'disable_connection' | 'propagate_columns' | 'propagate_fully'",
)
  .describe(
    'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  )
  .configure({ ref: 'NonBreakingSchemaUpdatesBehaviorEnumNoDefault' })

export type NonBreakingSchemaUpdatesBehaviorEnumNoDefault =
  typeof NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema.infer

export const ConnectionPatchRequestSchema = type({
  'name?': type('string').describe('Optional name of the connection'),
  'configurations?': StreamConfigurationsSchema,
  'schedule?': AirbyteApiConnectionScheduleSchema,
  'dataResidency?': 'string',
  'namespaceDefinition?': NamespaceDefinitionEnumNoDefaultSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
  ),
  'nonBreakingSchemaUpdatesBehavior?': NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
  'notifySchemaChanges?': type('boolean').describe(
    "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
  ),
  'status?': ConnectionStatusEnumSchema,
  'tags?': type(TagSchema).array(),
}).configure({ ref: 'ConnectionPatchRequest' })

export type ConnectionPatchRequest = typeof ConnectionPatchRequestSchema.infer

export const JobCreateRequestSchema = type({
  connectionId: 'string.uuid',
  jobType: JobTypeEnumSchema,
})
  .describe('Creates a new Job from the configuration provided in the request body.')
  .configure({ ref: 'JobCreateRequest' })

export type JobCreateRequest = typeof JobCreateRequestSchema.infer

export const FusionSearchStreamSelectorSchema = type({
  'source_id?': type('string.uuid | null').describe(
    'Required for destination search; must match the route for source search.',
  ),
  'namespace?': type('string | null').describe(
    'Stream namespace, preserved as supplied without normalizing null or empty values.',
  ),
  stream_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  'fields?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    ).array(),
  )
    .or('null')
    .describe(
      'Projects entity_data only. Null returns all fields; empty returns an empty object. Context may include other indexed fields.',
    ),
  '+': 'reject',
}).configure({ ref: 'FusionSearchStreamSelector' })

export type FusionSearchStreamSelector = typeof FusionSearchStreamSelectorSchema.infer

export const FusionSearchRequestSchema = type({
  type: "'keyword' | 'semantic' | 'hybrid'",
  prompt: type('string')
    .and(/\S/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
  'limit?': 'number.integer >= 1 & number.integer <= 100',
  'max_context_chars?': 'number.integer >= 0 & number.integer <= 32768 | null',
  'min_similarity?': 'number >= -1 & number <= 1 | null',
  'max_similarity_diff?': 'number >= 0 & number <= 2 | null',
  'lookback_s?': 'number.integer >= 0 & number.integer <= 316224000 | null',
  'streams?': type(
    type(type(FusionSearchStreamSelectorSchema).array()).and(type('unknown[] <= 64')),
  )
    .or('null')
    .describe('Null or omission searches all eligible streams; empty searches none.'),
  'destination_id?': 'string.uuid | null',
  '+': 'reject',
}).configure({ ref: 'FusionSearchRequest' })

export type FusionSearchRequest = typeof FusionSearchRequestSchema.infer

export const FusionSearchHitSchema = type({
  source_id: 'string.uuid',
  stream_name: 'string',
  entity_id: 'string',
  entity_data: 'unknown',
  score: 'number',
  context: 'string | null',
}).configure({ ref: 'FusionSearchHit' })

export type FusionSearchHit = typeof FusionSearchHitSchema.infer

export const FusionSearchSegmentVersionSchema = type({
  segment_id: 'string.uuid',
  serving_version: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Published version of this active segment, or null before publication.'),
}).configure({ ref: 'FusionSearchSegmentVersion' })

export type FusionSearchSegmentVersion = typeof FusionSearchSegmentVersionSchema.infer

export const FusionSearchIndexMetadataSchema = type({
  'index_id?': 'string.uuid',
  'segment_versions?': type(FusionSearchSegmentVersionSchema).array(),
  source_id: 'string.uuid',
  destination_id: 'string.uuid',
  'namespace?': type('string | null').describe(
    'Stream namespace, preserved as supplied without normalizing null or empty values.',
  ),
  stream_name: 'string',
  index_name: 'string',
  error: 'string | null',
  search_time_ms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'FusionSearchIndexMetadata' })

export type FusionSearchIndexMetadata = typeof FusionSearchIndexMetadataSchema.infer

export const FusionSearchResponseSchema = type({
  hits: type(FusionSearchHitSchema).array(),
  metadata: type(FusionSearchIndexMetadataSchema).array(),
  response_time_ms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'FusionSearchResponse' })

export type FusionSearchResponse = typeof FusionSearchResponseSchema.infer

export const FusionSearchStatusBackfillSchema = type({
  backfill_start_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  expected_total_records: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  collected_records: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  indexed_records: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  started_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  completed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'cancelled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  status: "'starting' | 'running' | 'finalizing' | 'complete' | 'failed' | 'cancelled'",
  'error_code?': type('string | null').describe(
    'Why a failed run failed: a destination cause such as `nothing_to_backfill`, otherwise `system_error`; null unless failed.',
  ),
  'error?': type('string | null').describe(
    "The failure's code with a fixed explanation. Warehouse error text is never included; null unless failed.",
  ),
}).configure({ ref: 'FusionSearchStatusBackfill' })

export type FusionSearchStatusBackfill = typeof FusionSearchStatusBackfillSchema.infer

export const FusionSearchStatusGapsSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Minibatches of synced input whose records have not reached the searchable index version.',
    ),
  stuck: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Gaps the backend no longer retries on its own; they need an operator replay or a backfill.',
    ),
  oldest_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("When the oldest gap's input first arrived for indexing; null without gaps."),
}).configure({ ref: 'FusionSearchStatusGaps' })

export type FusionSearchStatusGaps = typeof FusionSearchStatusGapsSchema.infer

export const FusionSearchStatusPublicationHoldSchema = type({
  since: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When search started serving an older version while a newer one waits for optimization.',
  ),
  reason: type('string | null').describe(
    'Why the newer version waits, e.g. `fts_unindexed` or `vector_unindexed`.',
  ),
}).configure({ ref: 'FusionSearchStatusPublicationHold' })

export type FusionSearchStatusPublicationHold = typeof FusionSearchStatusPublicationHoldSchema.infer

export const FusionSearchStatusIndexSchema = type({
  'index_id?': 'string.uuid',
  'segment_versions?': type(FusionSearchSegmentVersionSchema).array(),
  type: "'keyword' | 'semantic'",
  name: 'string | null',
  indexed_records: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  physical_rows: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  optimized_physical_rows: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  status: "'backfilling' | 'updating' | 'optimizing' | 'truncating' | 'idle'",
  storage_size_mb: 'number',
  'stats_error?': type('string | null').describe(
    "Set when the counts are approximate: `stored_totals_missing` when the index has no complete stored totals (counts are zeros), or, with live stats, the executor's error for the index (counts fall back to the stored totals, or zeros).",
  ),
  'gaps?': FusionSearchStatusGapsSchema,
  'publication_held?': type(FusionSearchStatusPublicationHoldSchema)
    .or('null')
    .describe(
      'Set while newly synced records are indexed but not yet searchable, until optimization finishes or a time cap passes. With several segments, the earliest of their holds.',
    ),
  'held_records?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Records written to a held (not yet searchable) version beyond the published one, summed over segments; 0 when nothing is held. A segment whose held or published count is not measured yet adds 0.',
    ),
  'segments?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The index's active hash segments; each is a dataset the totals above add up."),
}).configure({ ref: 'FusionSearchStatusIndex' })

export type FusionSearchStatusIndex = typeof FusionSearchStatusIndexSchema.infer

export const FusionSearchStatusStreamSchema = type({
  'namespace?': 'string | null',
  name: 'string',
  'needs_backfill?': type('boolean').describe(
    "The destination warehouse already held this stream's table when indexing was enabled on its connection, and that history is not indexed yet: set until a backfill run of the stream completes. Turning indexing on does not start one; `backfill` tells a requested or running backfill from none. A flagged stream is listed even before it has an index.",
  ),
  backfill: type(FusionSearchStatusBackfillSchema)
    .or('null')
    .describe('Null when backfill is disabled.'),
  indexes: type(FusionSearchStatusIndexSchema).array(),
  'gaps?': FusionSearchStatusGapsSchema.describe('The gaps of every index of the stream.'),
}).configure({ ref: 'FusionSearchStatusStream' })

export type FusionSearchStatusStream = typeof FusionSearchStatusStreamSchema.infer

export const FusionSearchStatusSourceSchema = type({
  source_id: 'string.uuid',
  destination_id: 'string.uuid',
  connection_id: 'string.uuid',
  'needs_backfill?': type('boolean').describe(
    "At least one of the connection's streams needs a backfill (see each stream's needs_backfill): history found when indexing was enabled on the connection that no completed backfill run has indexed yet.",
  ),
  streams: type(FusionSearchStatusStreamSchema).array(),
  'gaps?': FusionSearchStatusGapsSchema.describe(
    "The gaps of every index of the connection's streams.",
  ),
}).configure({ ref: 'FusionSearchStatusSource' })

export type FusionSearchStatusSource = typeof FusionSearchStatusSourceSchema.infer

export const FusionSearchStatusDestinationSchema = type({
  destination_id: 'string.uuid',
  needs_backfill: type('boolean').describe(
    'Existing destination tables were found when indexing was enabled; request a backfill to index that history. Turning indexing on does not start one. Set while any indexing-enabled connection to the destination has a stream that needs a backfill.',
  ),
}).configure({ ref: 'FusionSearchStatusDestination' })

export type FusionSearchStatusDestination = typeof FusionSearchStatusDestinationSchema.infer

export const FusionSearchStatusResponseSchema = type({
  sources: type(FusionSearchStatusSourceSchema).array(),
  'destinations?': type(FusionSearchStatusDestinationSchema)
    .array()
    .describe(
      "The destinations of the listed connections and of the status's actor's enabled connections.",
    ),
}).configure({ ref: 'FusionSearchStatusResponse' })

export type FusionSearchStatusResponse = typeof FusionSearchStatusResponseSchema.infer

export const FusionConnectionBackfillRequestSchema = type({
  'streams?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
    ),
  'start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
    ),
  '+': 'reject',
}).configure({ ref: 'FusionConnectionBackfillRequest' })

export type FusionConnectionBackfillRequest = typeof FusionConnectionBackfillRequestSchema.infer

export const FusionConnectionBackfillRunSchema = type({
  id: 'string.uuid',
  stream_name: 'string',
  'connection_id?': 'string.uuid | null',
  source_id: 'string.uuid',
  'destination_id?': 'string.uuid | null',
  workspace_id: 'string.uuid',
  'requested_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'started_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'cancel_requested_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'cancelled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expected_total_rows?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'error?': 'string | null',
})
  .describe(
    'Allowlisted fields from Agents\' backfill coordinator record. job_id, async_job_id, and the previous_run_* coordinator internals are never exposed, and error is reduced to its code (the text before ": ", or null), so free-form worker error text never reaches the caller.',
  )
  .configure({ ref: 'FusionConnectionBackfillRun' })

export type FusionConnectionBackfillRun = typeof FusionConnectionBackfillRunSchema.infer

export const FusionConnectionBackfillStreamOutcomeSchema = type({
  stream_name: 'string',
  outcome: "'requested' | 'running' | 'failed'",
  'run_id?': 'string.uuid | null',
  backfill: FusionConnectionBackfillRunSchema,
}).configure({ ref: 'FusionConnectionBackfillStreamOutcome' })

export type FusionConnectionBackfillStreamOutcome =
  typeof FusionConnectionBackfillStreamOutcomeSchema.infer

export const FusionConnectionBackfillResponseSchema = type({
  streams: type(FusionConnectionBackfillStreamOutcomeSchema)
    .array()
    .describe('Per-stream outcome.'),
}).configure({ ref: 'FusionConnectionBackfillResponse' })

export type FusionConnectionBackfillResponse = typeof FusionConnectionBackfillResponseSchema.infer

export const SourceExecuteParamsSchema = type({})
  .describe(
    'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  )
  .configure({ ref: 'SourceExecuteParams' })

export type SourceExecuteParams = typeof SourceExecuteParamsSchema.infer

export const SourceExecuteRequestSchema = type({
  entity: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  action: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Direct read action, such as get, list or api_search, when supported by the connector.',
    ),
  'params?': SourceExecuteParamsSchema,
  'select_fields?': type('string[] | null').describe(
    'Dot-path field allowlist. Takes precedence over exclude_fields.',
  ),
  'exclude_fields?': type('string[] | null').describe(
    'Dot-path fields to omit when select_fields is not provided.',
  ),
  'skip_truncation?': type('boolean').describe(
    'Disable truncation of long text fields in list and api_search responses.',
  ),
  'intent?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  )
    .or('null')
    .describe('Caller-provided purpose recorded with execution auditing.'),
  '+': 'reject',
}).configure({ ref: 'SourceExecuteRequest' })

export type SourceExecuteRequest = typeof SourceExecuteRequestSchema.infer

export const SourceExecuteDataSchema = type('unknown | null')
  .describe(
    'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  )
  .configure({ ref: 'SourceExecuteData' })

export type SourceExecuteData = typeof SourceExecuteDataSchema.infer

export const SourceExecuteMetaSchema = type({})
  .describe(
    'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  )
  .configure({ ref: 'SourceExecuteMeta' })

export type SourceExecuteMeta = typeof SourceExecuteMetaSchema.infer

export const SourceExecuteResponseSchema = type({
  data: SourceExecuteDataSchema,
  'meta?': SourceExecuteMetaSchema,
}).configure({ ref: 'SourceExecuteResponse' })

export type SourceExecuteResponse = typeof SourceExecuteResponseSchema.infer

export const DestinationExecuteParamsSchema = type({})
  .describe(
    'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  )
  .configure({ ref: 'DestinationExecuteParams' })

export type DestinationExecuteParams = typeof DestinationExecuteParamsSchema.infer

export const DestinationExecuteRequestSchema = type({
  entity: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  action: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Read-only destination action, such as sql_select.'),
  'params?': DestinationExecuteParamsSchema,
  'select_fields?': type('string[] | null').describe(
    'Dot-path field allowlist. Takes precedence over exclude_fields.',
  ),
  'exclude_fields?': type('string[] | null').describe(
    'Dot-path fields to omit when select_fields is not provided.',
  ),
  'skip_truncation?': type('boolean').describe(
    'Disable truncation of long text fields in query results.',
  ),
  'intent?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  )
    .or('null')
    .describe('Caller-provided purpose recorded with execution auditing.'),
  '+': 'reject',
}).configure({ ref: 'DestinationExecuteRequest' })

export type DestinationExecuteRequest = typeof DestinationExecuteRequestSchema.infer

export const DestinationExecuteDataSchema = type('unknown | null')
  .describe(
    'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  )
  .configure({ ref: 'DestinationExecuteData' })

export type DestinationExecuteData = typeof DestinationExecuteDataSchema.infer

export const DestinationExecuteMetaSchema = type({})
  .describe(
    'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  )
  .configure({ ref: 'DestinationExecuteMeta' })

export type DestinationExecuteMeta = typeof DestinationExecuteMetaSchema.infer

export const DestinationExecuteResponseSchema = type({
  data: DestinationExecuteDataSchema,
  'meta?': DestinationExecuteMetaSchema,
}).configure({ ref: 'DestinationExecuteResponse' })

export type DestinationExecuteResponse = typeof DestinationExecuteResponseSchema.infer

export const SkillDocsResponseSchema = type('unknown').configure({ ref: 'SkillDocsResponse' })

export type SkillDocsResponse = typeof SkillDocsResponseSchema.infer

export const SourceExecuteProblemSchema = type({
  status: 'number.integer',
  type: 'string',
  title: 'string',
  detail: 'string',
  'documentationUrl?': 'string | null',
  'data?': 'unknown | null',
}).configure({ ref: 'SourceExecuteProblem' })

export type SourceExecuteProblem = typeof SourceExecuteProblemSchema.infer

export const SourceCreateRequestSchema = type({
  name: type('string').describe('Name of the source e.g. dev-mysql-instance.'),
  'definitionId?': type('string.uuid').describe(
    'The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided.',
  ),
  workspaceId: 'string.uuid',
  configuration: SourceConfigurationSchema,
  'secretId?': type('string').describe(
    'Optional secretID obtained through the  OAuth redirect flow.',
  ),
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'SourceCreateRequest' })

export type SourceCreateRequest = typeof SourceCreateRequestSchema.infer

export const SourcePutRequestSchema = type({
  name: 'string',
  configuration: SourceConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'SourcePutRequest' })

export type SourcePutRequest = typeof SourcePutRequestSchema.infer

export const SourcePatchRequestSchema = type({
  'name?': 'string',
  'workspaceId?': 'string.uuid',
  'configuration?': SourceConfigurationSchema,
  'secretId?': type('string').describe(
    'Optional secretID obtained through the  OAuth redirect flow.',
  ),
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'SourcePatchRequest' })

export type SourcePatchRequest = typeof SourcePatchRequestSchema.infer

export const TagCreateRequestSchema = type({
  name: 'string',
  color: 'string',
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'TagCreateRequest' })

export type TagCreateRequest = typeof TagCreateRequestSchema.infer

export const TagPatchRequestSchema = type({ name: 'string', color: 'string' }).configure({
  ref: 'TagPatchRequest',
})

export type TagPatchRequest = typeof TagPatchRequestSchema.infer

export const InitiateOauthRequestSchema = type({
  'name?': type('string').describe(
    'The name of the source to authenticate to. Deprecated - use sourceType instead.',
  ),
  'sourceType?': type('string').describe('The name of the source to authenticate to'),
  redirectUrl: type('string').describe(
    'Redirect target after OAuth callback. In `api` mode, callback includes `secret_id`, `state`, `workspace_id`, and `definition_id`. In `webapp` mode, callback forwards all provider callback query params.',
  ),
  'clientType?': type("'api' | 'webapp'").describe(
    'OAuth callback mode. `api` is default when omitted. `webapp` forwards provider callback query params and does not create a secret during callback.',
  ),
  workspaceId: type('string.uuid').describe(
    'The workspace to create the secret and eventually the full source.',
  ),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema.describe(
    'Input configuration for OAuth required by some sources.',
  ),
  'requestedScopes?': type('string[]').describe(
    "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
  ),
  'requestedOptionalScopes?': type('string[]').describe(
    "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
  ),
}).configure({ ref: 'InitiateOauthRequest' })

export type InitiateOauthRequest = typeof InitiateOauthRequestSchema.infer

export const ActorTypeEnumSchema = type("'source' | 'destination'")
  .describe("Whether you're setting this override for a source or destination")
  .configure({ ref: 'ActorTypeEnum' })

export type ActorTypeEnum = typeof ActorTypeEnumSchema.infer

export const OAuthCredentialsConfigurationSchema = type({})
  .describe(
    'The configuration for this source/destination based on the OAuth section of the relevant specification.',
  )
  .configure({ ref: 'OAuthCredentialsConfiguration' })

export type OAuthCredentialsConfiguration = typeof OAuthCredentialsConfigurationSchema.infer

export const WorkspaceOAuthCredentialsRequestSchema = type({
  actorType: ActorTypeEnumSchema,
  name: type('string').describe('The name of the source i.e. google-ads'),
  configuration: OAuthCredentialsConfigurationSchema,
})
  .describe('POST body for creating/updating workspace level OAuth credentials')
  .configure({ ref: 'WorkspaceOAuthCredentialsRequest' })

export type WorkspaceOAuthCredentialsRequest = typeof WorkspaceOAuthCredentialsRequestSchema.infer

export const OrganizationOAuthCredentialsRequestSchema = type({
  actorType: ActorTypeEnumSchema,
  name: type('string').describe('The name of the source i.e. google-ads'),
  configuration: OAuthCredentialsConfigurationSchema,
})
  .describe('POST body for creating/updating organization level OAuth credentials')
  .configure({ ref: 'OrganizationOAuthCredentialsRequest' })

export type OrganizationOAuthCredentialsRequest =
  typeof OrganizationOAuthCredentialsRequestSchema.infer

export const ScheduleTypeWithBasicEnumSchema = type("'manual' | 'cron' | 'basic'").configure({
  ref: 'ScheduleTypeWithBasicEnum',
})

export type ScheduleTypeWithBasicEnum = typeof ScheduleTypeWithBasicEnumSchema.infer

export const ConnectionScheduleResponseSchema = type({
  scheduleType: ScheduleTypeWithBasicEnumSchema,
  'cronExpression?': 'string',
  'basicTiming?': 'string',
})
  .describe('schedule for when the the connection should run, per the schedule type')
  .configure({ ref: 'ConnectionScheduleResponse' })

export type ConnectionScheduleResponse = typeof ConnectionScheduleResponseSchema.infer

export const ConnectionResponseSchema = type({
  connectionId: 'string.uuid',
  name: 'string',
  sourceId: 'string.uuid',
  destinationId: 'string.uuid',
  workspaceId: 'string.uuid',
  status: ConnectionStatusEnumSchema,
  schedule: ConnectionScheduleResponseSchema,
  'nonBreakingSchemaUpdatesBehavior?': NonBreakingSchemaUpdatesBehaviorEnumSchema,
  'notifySchemaChanges?': type('boolean').describe(
    "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
  ),
  'namespaceDefinition?': NamespaceDefinitionEnumSchema,
  'namespaceFormat?': 'string',
  'prefix?': 'string',
  configurations: StreamConfigurationsSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  tags: type(TagSchema).array(),
  'statusReason?': 'string',
})
  .describe('Provides details of a single connection.')
  .configure({ ref: 'ConnectionResponse' })

export type ConnectionResponse = typeof ConnectionResponseSchema.infer

export const DestinationResponseSchema = type({
  destinationId: 'string.uuid',
  name: 'string',
  destinationType: 'string',
  definitionId: 'string.uuid',
  workspaceId: 'string.uuid',
  configuration: DestinationConfigurationSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})
  .describe('Provides details of a single destination.')
  .configure({ ref: 'DestinationResponse' })

export type DestinationResponse = typeof DestinationResponseSchema.infer

export const SourceResponseSchema = type({
  sourceId: 'string.uuid',
  name: 'string',
  sourceType: 'string',
  definitionId: 'string.uuid',
  workspaceId: 'string.uuid',
  configuration: SourceConfigurationSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})
  .describe('Provides details of a single source.')
  .configure({ ref: 'SourceResponse' })

export type SourceResponse = typeof SourceResponseSchema.infer

export const ConnectorTypeSchema = type("'source' | 'destination'").configure({
  ref: 'ConnectorType',
})

export type ConnectorType = typeof ConnectorTypeSchema.infer

export const ConnectorDefinitionResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  connectorDefinitionType: ConnectorTypeSchema,
  version: 'string',
})
  .describe('Provides details of a single connector definition.')
  .configure({ ref: 'ConnectorDefinitionResponse' })

export type ConnectorDefinitionResponse = typeof ConnectorDefinitionResponseSchema.infer

export const TagResponseSchema = type({
  tagId: TagIdSchema,
  name: 'string',
  color: type('string').describe('A hexadecimal color value'),
  workspaceId: WorkspaceIdSchema,
})
  .describe('Provides details of a single tag.')
  .configure({ ref: 'TagResponse' })

export type TagResponse = typeof TagResponseSchema.infer

export const DestinationCreateRequestSchema = type({
  name: type('string').describe('Name of the destination e.g. dev-mysql-instance.'),
  'definitionId?': type('string.uuid').describe(
    'The UUID of the connector definition. One of configuration.destinationType or definitionId must be provided.',
  ),
  workspaceId: 'string.uuid',
  configuration: DestinationConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'DestinationCreateRequest' })

export type DestinationCreateRequest = typeof DestinationCreateRequestSchema.infer

export const DestinationPatchRequestSchema = type({
  'name?': 'string',
  'configuration?': DestinationConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'DestinationPatchRequest' })

export type DestinationPatchRequest = typeof DestinationPatchRequestSchema.infer

export const DestinationPutRequestSchema = type({
  name: 'string',
  configuration: DestinationConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).configure({ ref: 'DestinationPutRequest' })

export type DestinationPutRequest = typeof DestinationPutRequestSchema.infer

export const WorkspaceCreateRequestSchema = type({
  name: type('string').describe('Name of the workspace'),
  'organizationId?': type('string.uuid').describe('ID of organization to add workspace to.'),
  'notifications?': NotificationsConfigSchema,
  'regionId?': 'string.uuid',
}).configure({ ref: 'WorkspaceCreateRequest' })

export type WorkspaceCreateRequest = typeof WorkspaceCreateRequestSchema.infer

export const WorkspaceUpdateRequestSchema = type({
  'name?': type('string').describe('Name of the workspace'),
  'notifications?': NotificationsConfigSchema,
  'regionId?': 'string.uuid',
}).configure({ ref: 'WorkspaceUpdateRequest' })

export type WorkspaceUpdateRequest = typeof WorkspaceUpdateRequestSchema.infer

export const WorkspaceResponseSchema = type({
  workspaceId: 'string.uuid',
  name: 'string',
  dataResidency: 'string',
  notifications: NotificationsConfigSchema,
})
  .describe('Provides details of a single workspace.')
  .configure({ ref: 'WorkspaceResponse' })

export type WorkspaceResponse = typeof WorkspaceResponseSchema.infer

export const UserResponseSchema = type({
  name: type('string').describe('Name of the user'),
  id: UserIdSchema,
  email: 'string.email',
})
  .describe('Provides details of a single user in an organization.')
  .configure({ ref: 'UserResponse' })

export type UserResponse = typeof UserResponseSchema.infer

export const UsersResponseSchema = type({ data: type(UserResponseSchema).array() })
  .describe('List/Array of multiple users in an organization')
  .configure({ ref: 'UsersResponse' })

export type UsersResponse = typeof UsersResponseSchema.infer

export const PermissionCreateRequestSchema = type({
  permissionType: PublicPermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
}).configure({ ref: 'PermissionCreateRequest' })

export type PermissionCreateRequest = typeof PermissionCreateRequestSchema.infer

export const PermissionUpdateRequestSchema = type({
  permissionType: PermissionTypeSchema,
}).configure({ ref: 'PermissionUpdateRequest' })

export type PermissionUpdateRequest = typeof PermissionUpdateRequestSchema.infer

export const PermissionResponseSchema = type({
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
})
  .describe('Provides details of a single permission.')
  .configure({ ref: 'PermissionResponse' })

export type PermissionResponse = typeof PermissionResponseSchema.infer

export const PermissionScopeSchema = type("'workspace' | 'organization' | 'none'")
  .describe('Scope of a single permission, e.g. workspace, organization')
  .configure({ ref: 'PermissionScope' })

export type PermissionScope = typeof PermissionScopeSchema.infer

export const PermissionResponseReadSchema = type({
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  scopeId: 'string.uuid',
  scope: PermissionScopeSchema,
})
  .describe('Reformat PermissionResponse with permission scope')
  .configure({ ref: 'PermissionResponseRead' })

export type PermissionResponseRead = typeof PermissionResponseReadSchema.infer

export const PermissionsResponseSchema = type({ data: type(PermissionResponseReadSchema).array() })
  .describe('List/Array of multiple permissions')
  .configure({ ref: 'PermissionsResponse' })

export type PermissionsResponse = typeof PermissionsResponseSchema.infer

export const GroupReadSchema = type({
  groupId: 'string.uuid',
  name: 'string',
  'description?': 'string | null',
  organizationId: 'string.uuid',
  memberCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'GroupRead' })

export type GroupRead = typeof GroupReadSchema.infer

export const GroupReadListSchema = type({ groups: type(GroupReadSchema).array() }).configure({
  ref: 'GroupReadList',
})

export type GroupReadList = typeof GroupReadListSchema.infer

export const GroupCreateSchema = type({
  organizationId: 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
}).configure({ ref: 'GroupCreate' })

export type GroupCreate = typeof GroupCreateSchema.infer

export const GroupUpdateSchema = type({
  groupId: 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'GroupUpdate' })

export type GroupUpdate = typeof GroupUpdateSchema.infer

export const GroupIdRequestBodySchema = type({ groupId: 'string.uuid' }).configure({
  ref: 'GroupIdRequestBody',
})

export type GroupIdRequestBody = typeof GroupIdRequestBodySchema.infer

export const GroupMemberReadSchema = type({
  memberId: 'string.uuid',
  groupId: 'string.uuid',
  userId: 'string.uuid',
  userEmail: 'string.email',
  userName: 'string',
}).configure({ ref: 'GroupMemberRead' })

export type GroupMemberRead = typeof GroupMemberReadSchema.infer

export const GroupMemberReadListSchema = type({
  members: type(GroupMemberReadSchema).array(),
}).configure({ ref: 'GroupMemberReadList' })

export type GroupMemberReadList = typeof GroupMemberReadListSchema.infer

export const GroupMemberRequestBodySchema = type({
  groupId: 'string.uuid',
  userId: 'string.uuid',
}).configure({ ref: 'GroupMemberRequestBody' })

export type GroupMemberRequestBody = typeof GroupMemberRequestBodySchema.infer

export const GroupResponseSchema = type({
  groupId: type('string.uuid').describe('The ID of the group'),
  name: type('string').describe('The name of the group'),
  'description?': type('string | null').describe('Optional description of the group'),
  organizationId: type('string.uuid').describe('The ID of the organization the group belongs to'),
  memberCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of members in the group'),
})
  .describe('Provides details of a single group')
  .configure({ ref: 'GroupResponse' })

export type GroupResponse = typeof GroupResponseSchema.infer

export const GroupsResponseSchema = type({
  data: type(GroupResponseSchema).array(),
  'next?': type('string | null').describe('Link to the next page of results'),
  'previous?': type('string | null').describe('Link to the previous page of results'),
})
  .describe('List/Array of multiple groups')
  .configure({ ref: 'GroupsResponse' })

export type GroupsResponse = typeof GroupsResponseSchema.infer

export const GroupCreateRequestSchema = type({
  name: type('string').describe('The name of the group'),
  'description?': type('string | null').describe('Optional description of the group'),
  organizationId: type('string.uuid').describe('The ID of the organization the group belongs to'),
})
  .describe('Request body for creating a group')
  .configure({ ref: 'GroupCreateRequest' })

export type GroupCreateRequest = typeof GroupCreateRequestSchema.infer

export const GroupUpdateRequestSchema = type({
  'name?': type('string').describe('The updated name of the group'),
  'description?': type('string | null').describe('The updated description of the group'),
})
  .describe('Request body for updating a group')
  .configure({ ref: 'GroupUpdateRequest' })

export type GroupUpdateRequest = typeof GroupUpdateRequestSchema.infer

export const GroupMemberResponseSchema = type({
  memberId: type('string.uuid').describe('The ID of the group membership'),
  groupId: type('string.uuid').describe('The ID of the group'),
  userId: type('string.uuid').describe('The ID of the user'),
  userEmail: type('string.email').describe('The email of the user'),
  userName: type('string').describe('The name of the user'),
})
  .describe('Provides details of a single group member')
  .configure({ ref: 'GroupMemberResponse' })

export type GroupMemberResponse = typeof GroupMemberResponseSchema.infer

export const GroupMembersResponseSchema = type({
  data: type(GroupMemberResponseSchema).array(),
  'next?': type('string | null').describe('Link to the next page of results'),
  'previous?': type('string | null').describe('Link to the previous page of results'),
})
  .describe('List/Array of group members')
  .configure({ ref: 'GroupMembersResponse' })

export type GroupMembersResponse = typeof GroupMembersResponseSchema.infer

export const GroupMemberAddRequestSchema = type({
  userId: type('string.uuid').describe('The ID of the user to add to the group'),
})
  .describe('Request body for adding a member to a group')
  .configure({ ref: 'GroupMemberAddRequest' })

export type GroupMemberAddRequest = typeof GroupMemberAddRequestSchema.infer

export const GroupPermissionResponseSchema = type({
  permissionId: type('string.uuid').describe('The ID of the permission'),
  groupId: type('string.uuid').describe('The ID of the group'),
  permissionType: PermissionTypeSchema,
  'workspaceId?': type('string.uuid | null').describe(
    'The workspace ID for workspace-scoped permissions',
  ),
  'organizationId?': type('string.uuid | null').describe(
    'The organization ID for organization-scoped permissions',
  ),
})
  .describe('Provides details of a single group permission')
  .configure({ ref: 'GroupPermissionResponse' })

export type GroupPermissionResponse = typeof GroupPermissionResponseSchema.infer

export const GroupPermissionsResponseSchema = type({
  data: type(GroupPermissionResponseSchema).array(),
})
  .describe('List/Array of group permissions')
  .configure({ ref: 'GroupPermissionsResponse' })

export type GroupPermissionsResponse = typeof GroupPermissionsResponseSchema.infer

export const GroupPermissionCreateRequestSchema = type({
  permissionType: PermissionTypeSchema,
  'workspaceId?': type('string.uuid | null').describe('Required for workspace-scoped permissions'),
  'organizationId?': type('string.uuid | null').describe(
    'Required for organization-scoped permissions',
  ),
})
  .describe(
    'Request body for creating a group permission. Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  )
  .configure({ ref: 'GroupPermissionCreateRequest' })

export type GroupPermissionCreateRequest = typeof GroupPermissionCreateRequestSchema.infer

export const GroupPermissionReadSchema = type({
  permissionId: 'string.uuid',
  groupId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  'workspaceId?': 'string.uuid | null',
  'organizationId?': 'string.uuid | null',
}).configure({ ref: 'GroupPermissionRead' })

export type GroupPermissionRead = typeof GroupPermissionReadSchema.infer

export const GroupPermissionReadListSchema = type({
  permissions: type(GroupPermissionReadSchema).array(),
}).configure({ ref: 'GroupPermissionReadList' })

export type GroupPermissionReadList = typeof GroupPermissionReadListSchema.infer

export const GroupPermissionCreateSchema = type({
  groupId: 'string.uuid',
  permissionType: PublicPermissionTypeSchema,
  'workspaceId?': 'string.uuid | null',
  'organizationId?': 'string.uuid | null',
})
  .describe(
    'Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  )
  .configure({ ref: 'GroupPermissionCreate' })

export type GroupPermissionCreate = typeof GroupPermissionCreateSchema.infer

export const GroupPermissionIdRequestBodySchema = type({
  groupId: 'string.uuid',
  permissionId: 'string.uuid',
}).configure({ ref: 'GroupPermissionIdRequestBody' })

export type GroupPermissionIdRequestBody = typeof GroupPermissionIdRequestBodySchema.infer

export const OrganizationResponseSchema = type({
  organizationId: OrganizationIdSchema,
  organizationName: 'string',
  email: 'string.email',
})
  .describe('Provides details of a single organization for a user.')
  .configure({ ref: 'OrganizationResponse' })

export type OrganizationResponse = typeof OrganizationResponseSchema.infer

export const OrganizationsResponseSchema = type({ data: type(OrganizationResponseSchema).array() })
  .describe('List/Array of multiple organizations.')
  .configure({ ref: 'OrganizationsResponse' })

export type OrganizationsResponse = typeof OrganizationsResponseSchema.infer

export const ConnectionsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(ConnectionResponseSchema).array(),
})
  .describe('')
  .configure({ ref: 'ConnectionsResponse' })

export type ConnectionsResponse = typeof ConnectionsResponseSchema.infer

export const SourcesResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(SourceResponseSchema).array(),
})
  .describe('')
  .configure({ ref: 'SourcesResponse' })

export type SourcesResponse = typeof SourcesResponseSchema.infer

export const DestinationsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(DestinationResponseSchema).array(),
})
  .describe('')
  .configure({ ref: 'DestinationsResponse' })

export type DestinationsResponse = typeof DestinationsResponseSchema.infer

export const ConnectorDefinitionsResponseSchema = type({
  data: type(ConnectorDefinitionResponseSchema).array(),
})
  .describe('')
  .configure({ ref: 'ConnectorDefinitionsResponse' })

export type ConnectorDefinitionsResponse = typeof ConnectorDefinitionsResponseSchema.infer

export const CreateDeclarativeSourceDefinitionRequestSchema = type({
  name: 'string',
  manifest: DeclarativeManifestSchema,
  workspaceId: 'unknown',
}).configure({ ref: 'CreateDeclarativeSourceDefinitionRequest' })

export type CreateDeclarativeSourceDefinitionRequest =
  typeof CreateDeclarativeSourceDefinitionRequestSchema.infer

export const UpdateDeclarativeSourceDefinitionRequestSchema = type({
  manifest: DeclarativeManifestSchema,
}).configure({ ref: 'UpdateDeclarativeSourceDefinitionRequest' })

export type UpdateDeclarativeSourceDefinitionRequest =
  typeof UpdateDeclarativeSourceDefinitionRequestSchema.infer

export const DeclarativeSourceDefinitionResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  manifest: DeclarativeManifestSchema,
  version: ManifestVersionSchema,
}).configure({ ref: 'DeclarativeSourceDefinitionResponse' })

export type DeclarativeSourceDefinitionResponse =
  typeof DeclarativeSourceDefinitionResponseSchema.infer

export const DeclarativeSourceDefinitionsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(DeclarativeSourceDefinitionResponseSchema).array(),
})
  .describe('')
  .configure({ ref: 'DeclarativeSourceDefinitionsResponse' })

export type DeclarativeSourceDefinitionsResponse =
  typeof DeclarativeSourceDefinitionsResponseSchema.infer

export const CreateDefinitionRequestSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  'documentationUrl?': 'string.url',
}).configure({ ref: 'CreateDefinitionRequest' })

export type CreateDefinitionRequest = typeof CreateDefinitionRequestSchema.infer

export const UpdateDefinitionRequestSchema = type({
  name: 'string',
  dockerImageTag: 'string',
}).configure({ ref: 'UpdateDefinitionRequest' })

export type UpdateDefinitionRequest = typeof UpdateDefinitionRequestSchema.infer

export const DefinitionResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  'documentationUrl?': 'string',
})
  .describe('Provides details of a single connector definition.')
  .configure({ ref: 'DefinitionResponse' })

export type DefinitionResponse = typeof DefinitionResponseSchema.infer

export const DefinitionsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(DefinitionResponseSchema).array(),
})
  .describe('')
  .configure({ ref: 'DefinitionsResponse' })

export type DefinitionsResponse = typeof DefinitionsResponseSchema.infer

export const WorkspacesResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(WorkspaceResponseSchema).array(),
})
  .describe('')
  .configure({ ref: 'WorkspacesResponse' })

export type WorkspacesResponse = typeof WorkspacesResponseSchema.infer

export const TagsResponseSchema = type({ data: type(TagResponseSchema).array() })
  .describe('')
  .configure({ ref: 'TagsResponse' })

export type TagsResponse = typeof TagsResponseSchema.infer

export const StreamPropertiesSchema = type({
  'streamName?': 'string',
  'syncModes?': type(ConnectionSyncModeEnumSchema).array(),
  'streamnamespace?': 'string',
  'defaultCursorField?': 'string[]',
  'sourceDefinedCursorField?': 'boolean',
  'sourceDefinedPrimaryKey?': 'string[][]',
  'propertyFields?': 'string[][]',
})
  .describe('The stream properties associated with a connection.')
  .configure({ ref: 'StreamProperties' })

export type StreamProperties = typeof StreamPropertiesSchema.infer

export const StreamPropertiesResponseSchema = type(StreamPropertiesSchema)
  .array()
  .describe('A list of stream properties.')
  .configure({ ref: 'StreamPropertiesResponse' })

export type StreamPropertiesResponse = typeof StreamPropertiesResponseSchema.infer

export const DiagnosticReportRequestBodySchema = type({
  organizationId: OrganizationIdSchema,
}).configure({ ref: 'DiagnosticReportRequestBody' })

export type DiagnosticReportRequestBody = typeof DiagnosticReportRequestBodySchema.infer

export const SignalInputSchema = type({ workflowType: 'string', workflowId: 'string' }).configure({
  ref: 'SignalInput',
})

export type SignalInput = typeof SignalInputSchema.infer

export const DataplaneGroupCreateRequestBodySchema = type({
  organization_id: 'string.uuid',
  name: 'string',
  enabled: 'boolean',
}).configure({ ref: 'DataplaneGroupCreateRequestBody' })

export type DataplaneGroupCreateRequestBody = typeof DataplaneGroupCreateRequestBodySchema.infer

export const DataplaneGroupUpdateRequestBodySchema = type({
  dataplane_group_id: 'string.uuid',
  'name?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'DataplaneGroupUpdateRequestBody' })

export type DataplaneGroupUpdateRequestBody = typeof DataplaneGroupUpdateRequestBodySchema.infer

export const DataplaneGroupDeleteRequestBodySchema = type({
  dataplane_group_id: 'string.uuid',
}).configure({ ref: 'DataplaneGroupDeleteRequestBody' })

export type DataplaneGroupDeleteRequestBody = typeof DataplaneGroupDeleteRequestBodySchema.infer

export const DataplaneGroupListRequestBodySchema = type({
  organization_id: 'string.uuid',
}).configure({ ref: 'DataplaneGroupListRequestBody' })

export type DataplaneGroupListRequestBody = typeof DataplaneGroupListRequestBodySchema.infer

export const DataplaneReadSchema = type({
  name: 'string',
  dataplane_id: 'string.uuid',
  dataplane_group_id: 'string.uuid',
  enabled: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'DataplaneRead' })

export type DataplaneRead = typeof DataplaneReadSchema.infer

export const DataplaneGroupReadSchema = type({
  name: 'string',
  dataplane_group_id: 'string.uuid',
  organization_id: 'string.uuid',
  enabled: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dataplanes: type(DataplaneReadSchema).array(),
}).configure({ ref: 'DataplaneGroupRead' })

export type DataplaneGroupRead = typeof DataplaneGroupReadSchema.infer

export const DataplaneGroupListResponseSchema = type({
  'dataplaneGroups?': type(DataplaneGroupReadSchema).array(),
}).configure({ ref: 'DataplaneGroupListResponse' })

export type DataplaneGroupListResponse = typeof DataplaneGroupListResponseSchema.infer

export const DataWorkerAllocationListRequestBodySchema = type({
  organization_id: 'string.uuid',
}).configure({ ref: 'DataWorkerAllocationListRequestBody' })

export type DataWorkerAllocationListRequestBody =
  typeof DataWorkerAllocationListRequestBodySchema.infer

export const DataWorkerAllocationGetRequestBodySchema = type({
  organization_id: 'string.uuid',
  dataplane_group_id: 'string.uuid',
}).configure({ ref: 'DataWorkerAllocationGetRequestBody' })

export type DataWorkerAllocationGetRequestBody =
  typeof DataWorkerAllocationGetRequestBodySchema.infer

export const DataWorkerReallocateRequestBodySchema = type({
  organization_id: 'string.uuid',
  from_dataplane_group_id: 'string.uuid',
  to_dataplane_group_id: 'string.uuid',
  amount: type('number').describe(
    "Capacity to move out of the source region and into the destination region. Must be positive. The organization's total capacity is unchanged by this operation.",
  ),
}).configure({ ref: 'DataWorkerReallocateRequestBody' })

export type DataWorkerReallocateRequestBody = typeof DataWorkerReallocateRequestBodySchema.infer

export const DataWorkerAddCapacityRequestBodySchema = type({
  organization_id: 'string.uuid',
  'dataplane_group_id?': type('string.uuid').describe(
    'The region to add capacity to. Optional; when omitted, the capacity goes to the default region.',
  ),
  amount: type('number').describe(
    "Capacity to add to the region, raising the organization's total. Must be positive.",
  ),
}).configure({ ref: 'DataWorkerAddCapacityRequestBody' })

export type DataWorkerAddCapacityRequestBody = typeof DataWorkerAddCapacityRequestBodySchema.infer

export const DataWorkerRemoveCapacityRequestBodySchema = type({
  organization_id: 'string.uuid',
  dataplane_group_id: type('string.uuid').describe(
    'The region to take capacity from. Required because capacity is held per region, so there is no single place to remove it from.',
  ),
  amount: type('number').describe(
    "Capacity to remove from the region, lowering the organization's total. Must be positive, and no greater than what the region currently holds.",
  ),
}).configure({ ref: 'DataWorkerRemoveCapacityRequestBody' })

export type DataWorkerRemoveCapacityRequestBody =
  typeof DataWorkerRemoveCapacityRequestBodySchema.infer

export const DataWorkerAllocationReadSchema = type({
  dataplane_group_id: 'string.uuid',
  allocated_capacity: type('number').describe(
    'Capacity recorded against this region. Zero when the organization holds no capacity here.',
  ),
}).configure({ ref: 'DataWorkerAllocationRead' })

export type DataWorkerAllocationRead = typeof DataWorkerAllocationReadSchema.infer

export const DataWorkerAllocationListResponseSchema = type({
  organization_id: 'string.uuid',
  total_allocated_capacity: type('number').describe(
    'Sum of allocated_capacity across every region below. This is what the allocation table records, which is not necessarily what the organization is entitled to.',
  ),
  allocations: type(DataWorkerAllocationReadSchema).array(),
}).configure({ ref: 'DataWorkerAllocationListResponse' })

export type DataWorkerAllocationListResponse = typeof DataWorkerAllocationListResponseSchema.infer

export const DataplaneCreateRequestBodySchema = type({
  dataplane_group_id: 'string.uuid',
  name: 'string',
  enabled: 'boolean',
  'instanceScope?': 'boolean',
}).configure({ ref: 'DataplaneCreateRequestBody' })

export type DataplaneCreateRequestBody = typeof DataplaneCreateRequestBodySchema.infer

export const DataplaneCreateResponseSchema = type({
  dataplane_id: 'string.uuid',
  region_id: 'string.uuid',
  client_id: 'string',
  client_secret: 'string',
}).configure({ ref: 'DataplaneCreateResponse' })

export type DataplaneCreateResponse = typeof DataplaneCreateResponseSchema.infer

export const DataplaneUpdateRequestBodySchema = type({
  dataplane_id: 'string.uuid',
  'name?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'DataplaneUpdateRequestBody' })

export type DataplaneUpdateRequestBody = typeof DataplaneUpdateRequestBodySchema.infer

export const DataplaneDeleteRequestBodySchema = type({ dataplane_id: 'string.uuid' }).configure({
  ref: 'DataplaneDeleteRequestBody',
})

export type DataplaneDeleteRequestBody = typeof DataplaneDeleteRequestBodySchema.infer

export const DataplaneListRequestBodySchema = type({ dataplane_group_id: 'string.uuid' }).configure(
  { ref: 'DataplaneListRequestBody' },
)

export type DataplaneListRequestBody = typeof DataplaneListRequestBodySchema.infer

export const DataplaneListResponseSchema = type({
  'dataplanes?': type(DataplaneReadSchema).array(),
}).configure({ ref: 'DataplaneListResponse' })

export type DataplaneListResponse = typeof DataplaneListResponseSchema.infer

export const DataplaneTokenRequestBodySchema = type({
  client_id: 'string',
  client_secret: 'string',
}).configure({ ref: 'DataplaneTokenRequestBody' })

export type DataplaneTokenRequestBody = typeof DataplaneTokenRequestBodySchema.infer

export const DataplaneSecretStoragesRequestBodySchema = type({ client_id: 'string' }).configure({
  ref: 'DataplaneSecretStoragesRequestBody',
})

export type DataplaneSecretStoragesRequestBody =
  typeof DataplaneSecretStoragesRequestBodySchema.infer

export const DataplaneSecretStorageSchema = type({
  secret_storage_id: 'string.uuid',
  scope_type: ScopeTypeSchema,
  scope_id: 'string.uuid',
})
  .describe('A secret storage, and the workspace or organization it is configured for.')
  .configure({ ref: 'DataplaneSecretStorage' })

export type DataplaneSecretStorage = typeof DataplaneSecretStorageSchema.infer

export const DataplaneSecretStoragesResponseSchema = type({
  secret_storages: type(DataplaneSecretStorageSchema).array(),
}).configure({ ref: 'DataplaneSecretStoragesResponse' })

export type DataplaneSecretStoragesResponse = typeof DataplaneSecretStoragesResponseSchema.infer

export const DataplaneDiagnosticStatusSchema = type(
  "'PASSED' | 'FAILED' | 'UNABLE_TO_COMPLETE' | 'NOT_CONFIGURED'",
)
  .describe(
    'Outcome of one check. UNABLE_TO_COMPLETE means the result is unknown; NOT_CONFIGURED means there was nothing to check.',
  )
  .configure({ ref: 'DataplaneDiagnosticStatus' })

export type DataplaneDiagnosticStatus = typeof DataplaneDiagnosticStatusSchema.infer

export const DataplaneDiagnosticResultSchema = type({
  kind: type('string').describe(
    'A DataplaneDiagnosticKind value. It is a plain string so that a server that does not know a newer kind skips that result and still records the rest of the heartbeat.',
  ),
  target_id: type('string.uuid').describe(
    'What was checked, such as a secret store ID. The data plane ID for checks on the whole data plane.',
  ),
  status: DataplaneDiagnosticStatusSchema,
  checked_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the check finished, in epoch milliseconds.'),
  'error_code?': type('string').describe('Short failure code. Required unless status is PASSED.'),
  'error_message?': type('string').describe(
    'Failure explanation that is safe to show the customer. Required unless status is PASSED.',
  ),
  'observation?': type('unknown').describe(
    'Details specific to the kind of check. SECRET_STORAGE sends scope_type and scope_id. WORKLOAD_SCHEDULING sends blocked_count, longest_blocked_since, longest_blocked_workload_type, last_scheduled {scheduled_at, workload_type} and last_problem {observed_at, reason, message}, with the data plane ID as target_id. Its times are epoch milliseconds, and its workload types are SYNC, CHECK or DISCOVER. A field left out reads as null: longest_blocked_since and longest_blocked_workload_type, which describe the pod that has waited longest, are left out when nothing is blocked, and last_scheduled and last_problem until observed. An UNABLE_TO_COMPLETE result leaves out blocked_count, longest_blocked_since and longest_blocked_workload_type, because the scan measured nothing; its last_scheduled and last_problem come from earlier scans.',
  ),
})
  .describe('One completed check, as reported by the data plane.')
  .configure({ ref: 'DataplaneDiagnosticResult' })

export type DataplaneDiagnosticResult = typeof DataplaneDiagnosticResultSchema.infer

export const DataplaneHeartbeatRequestBodySchema = type({
  client_id: 'string',
  'diagnostics?': type(DataplaneDiagnosticResultSchema)
    .array()
    .describe(
      'Latest completed result of each diagnostic check. A check left out keeps its saved result.',
    ),
}).configure({ ref: 'DataplaneHeartbeatRequestBody' })

export type DataplaneHeartbeatRequestBody = typeof DataplaneHeartbeatRequestBodySchema.infer

export const DataplaneHeartbeatResponseSchema = type({
  dataplane_name: 'string',
  dataplane_id: 'string.uuid',
  dataplane_enabled: 'boolean',
  dataplane_group_name: 'string',
  dataplane_group_id: 'string.uuid',
  'organization_id?': 'string.uuid',
}).configure({ ref: 'DataplaneHeartbeatResponse' })

export type DataplaneHeartbeatResponse = typeof DataplaneHeartbeatResponseSchema.infer

export const HeartbeatRecordSchema = type({
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'HeartbeatRecord' })

export type HeartbeatRecord = typeof HeartbeatRecordSchema.infer

export const DataplaneVersionSupportSchema = type({
  status: type("'SUPPORTED' | 'SUPPORT_ENDED' | 'UNKNOWN'").describe(
    'UNKNOWN when the data plane reported no version, or reported one that is not a published release, such as a custom build.',
  ),
  'published_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the release was published, in epoch milliseconds. Absent when status is UNKNOWN.',
    ),
  'supported_until?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'First moment the release is no longer supported, in epoch milliseconds. Absent when status is UNKNOWN.',
    ),
})
  .describe(
    'Whether the release in dataplane_version is still inside its support period, evaluated on every request. This is the age of the release, not its compatibility. Present only when the data plane health UI is enabled for the organization.',
  )
  .configure({ ref: 'DataplaneVersionSupport' })

export type DataplaneVersionSupport = typeof DataplaneVersionSupportSchema.infer

export const DataplaneHealthHistoryBucketSchema = type({
  bucket_start: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the period in epoch milliseconds.'),
  status: type("'HEALTHY' | 'DEGRADED' | 'UNHEALTHY' | 'UNKNOWN'").describe(
    'Worst check-in state reached inside the period. UNKNOWN when the period ends before the first known check-in.',
  ),
}).configure({ ref: 'DataplaneHealthHistoryBucket' })

export type DataplaneHealthHistoryBucket = typeof DataplaneHealthHistoryBucketSchema.infer

export const DataplaneDiagnosticKindSchema = type(
  "'SECRET_STORAGE' | 'STORAGE_REACHABILITY' | 'WORKLOAD_SCHEDULING' | 'AUTHENTICATION'",
)
  .describe('Which diagnostic check produced the result.')
  .configure({ ref: 'DataplaneDiagnosticKind' })

export type DataplaneDiagnosticKind = typeof DataplaneDiagnosticKindSchema.infer

export const DataplaneDiagnosticReadSchema = type({
  kind: DataplaneDiagnosticKindSchema,
  target_id: 'string.uuid',
  'target_name?': type('string').describe(
    "Name of the target when Airbyte knows it, such as a secret store's name.",
  ),
  status: DataplaneDiagnosticStatusSchema,
  checked_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the check finished, in epoch milliseconds.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When Airbyte last received this result, in epoch milliseconds.'),
  'error_code?': 'string',
  'error_message?': 'string',
  'observation?': type('unknown').describe(
    'Details specific to the kind of check, as saved. AUTHENTICATION has association: REGISTERED_CLIENT_ID when the rejected client ID belongs to the data plane, or CLAIMED_DIAGNOSTIC_ID when the client ID matched no data plane and the unauthenticated X-Airbyte-Diagnostics-Dataplane-Id header named this one.',
  ),
})
  .describe('The saved result of one check.')
  .configure({ ref: 'DataplaneDiagnosticRead' })

export type DataplaneDiagnosticRead = typeof DataplaneDiagnosticReadSchema.infer

export const DataplaneHealthReadSchema = type({
  dataplane_id: 'string.uuid',
  dataplane_name: 'string',
  dataplane_group_id: 'string.uuid',
  organization_id: 'string.uuid',
  status: "'HEALTHY' | 'DEGRADED' | 'UNHEALTHY' | 'UNKNOWN'",
  'last_heartbeat_timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recent_heartbeats?': type(HeartbeatRecordSchema).array(),
  'control_plane_version?': 'string',
  'dataplane_version?': 'string',
  'dataplane_version_support?': DataplaneVersionSupportSchema,
  'enabled?': type('boolean').describe(
    'True when both the dataplane and its dataplane group are enabled.',
  ),
  'health_history?': type(DataplaneHealthHistoryBucketSchema)
    .array()
    .describe(
      '48 periods of 15 minutes aligned to the clock (:00, :15, :30, :45 UTC), oldest first. The last period is the current one, graded on the check-ins so far. Present only when the data plane health UI is enabled for the organization.',
    ),
  'diagnostics?': type(DataplaneDiagnosticReadSchema)
    .array()
    .describe('Saved result of each diagnostic check the data plane has reported.'),
  'unsupported_diagnostic_kinds?': type(DataplaneDiagnosticKindSchema)
    .array()
    .describe(
      "Checks this data plane's version is too old to run. A check with a saved result is never listed.",
    ),
}).configure({ ref: 'DataplaneHealthRead' })

export type DataplaneHealthRead = typeof DataplaneHealthReadSchema.infer

export const DataplaneHealthListResponseSchema = type({
  dataplanes: type(DataplaneHealthReadSchema).array(),
}).configure({ ref: 'DataplaneHealthListResponse' })

export type DataplaneHealthListResponse = typeof DataplaneHealthListResponseSchema.infer

export const DataplaneInitRequestBodySchema = type({ client_id: 'string' }).configure({
  ref: 'DataplaneInitRequestBody',
})

export type DataplaneInitRequestBody = typeof DataplaneInitRequestBodySchema.infer

export const DataplaneInitResponseSchema = type({
  dataplane_name: 'string',
  dataplane_id: 'string.uuid',
  dataplane_enabled: 'boolean',
  dataplane_group_name: 'string',
  dataplane_group_id: 'string.uuid',
  'organization_id?': 'string.uuid',
}).configure({ ref: 'DataplaneInitResponse' })

export type DataplaneInitResponse = typeof DataplaneInitResponseSchema.infer

export const RegionCreateRequestSchema = type({
  name: 'string',
  organizationId: 'string.uuid',
  'enabled?': 'boolean',
}).configure({ ref: 'RegionCreateRequest' })

export type RegionCreateRequest = typeof RegionCreateRequestSchema.infer

export const RegionPatchRequestSchema = type({
  'name?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'RegionPatchRequest' })

export type RegionPatchRequest = typeof RegionPatchRequestSchema.infer

export const RegionResponseSchema = type({
  regionId: 'string.uuid',
  name: 'string',
  organizationId: 'string.uuid',
  enabled: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
}).configure({ ref: 'RegionResponse' })

export type RegionResponse = typeof RegionResponseSchema.infer

export const RegionsResponseSchema = type({ data: type(RegionResponseSchema).array() }).configure({
  ref: 'RegionsResponse',
})

export type RegionsResponse = typeof RegionsResponseSchema.infer

export const DataplaneCreateRequestSchema = type({
  regionId: 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'DataplaneCreateRequest' })

export type DataplaneCreateRequest = typeof DataplaneCreateRequestSchema.infer

export const DataplaneCreateResponseBodySchema = type({
  dataplaneId: 'string.uuid',
  regionId: 'string.uuid',
  clientId: 'string',
  clientSecret: 'string',
}).configure({ ref: 'DataplaneCreateResponseBody' })

export type DataplaneCreateResponseBody = typeof DataplaneCreateResponseBodySchema.infer

export const DataplanePatchRequestSchema = type({
  'name?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'DataplanePatchRequest' })

export type DataplanePatchRequest = typeof DataplanePatchRequestSchema.infer

export const DataplaneResponseSchema = type({
  dataplaneId: 'string.uuid',
  name: 'string',
  regionId: 'string.uuid',
  enabled: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
}).configure({ ref: 'DataplaneResponse' })

export type DataplaneResponse = typeof DataplaneResponseSchema.infer

export const DataplanesResponseSchema = type({
  data: type(DataplaneResponseSchema).array(),
}).configure({ ref: 'DataplanesResponse' })

export type DataplanesResponse = typeof DataplanesResponseSchema.infer

export const EmbeddedWidgetRequestSchema = type({
  allowedOrigin: 'string',
  externalUserId: 'string',
  organizationId: 'string.uuid',
}).configure({ ref: 'EmbeddedWidgetRequest' })

export type EmbeddedWidgetRequest = typeof EmbeddedWidgetRequestSchema.infer

export const EmbeddedWidgetResponseSchema = type({ token: 'string' }).configure({
  ref: 'EmbeddedWidgetResponse',
})

export type EmbeddedWidgetResponse = typeof EmbeddedWidgetResponseSchema.infer

export const EmbeddedScopedTokenRequestSchema = type({ workspaceId: 'string.uuid' }).configure({
  ref: 'EmbeddedScopedTokenRequest',
})

export type EmbeddedScopedTokenRequest = typeof EmbeddedScopedTokenRequestSchema.infer

export const EmbeddedScopedTokenResponseSchema = type({ token: 'string' }).configure({
  ref: 'EmbeddedScopedTokenResponse',
})

export type EmbeddedScopedTokenResponse = typeof EmbeddedScopedTokenResponseSchema.infer

export const ServiceAccountTokenRequestBodySchema = type({
  service_account_id: 'string.uuid',
  secret: 'string',
}).configure({ ref: 'ServiceAccountTokenRequestBody' })

export type ServiceAccountTokenRequestBody = typeof ServiceAccountTokenRequestBodySchema.infer

export const EmbeddedOrganizationListItemSchema = type({
  organizationId: 'string.uuid',
  organizationName: 'string',
  permission: PermissionTypeSchema,
}).configure({ ref: 'EmbeddedOrganizationListItem' })

export type EmbeddedOrganizationListItem = typeof EmbeddedOrganizationListItemSchema.infer

export const EmbeddedOrganizationsListSchema = type({
  organizations: type(EmbeddedOrganizationListItemSchema).array(),
}).configure({ ref: 'EmbeddedOrganizationsList' })

export type EmbeddedOrganizationsList = typeof EmbeddedOrganizationsListSchema.infer

export const GetSSOConfigRequestBodySchema = type({ organizationId: 'string.uuid' }).configure({
  ref: 'GetSSOConfigRequestBody',
})

export type GetSSOConfigRequestBody = typeof GetSSOConfigRequestBodySchema.infer

export const SSOConfigStatusSchema = type("'draft' | 'active'").configure({
  ref: 'SSOConfigStatus',
})

export type SSOConfigStatus = typeof SSOConfigStatusSchema.infer

export const SSOConfigReadSchema = type({
  'organizationId?': 'string.uuid',
  'companyIdentifier?': 'string',
  'clientId?': 'string',
  'clientSecret?': 'string',
  'emailDomains?': 'string[]',
  'status?': SSOConfigStatusSchema,
  'defaultRole?': SSOConfigDefaultRoleSchema,
}).configure({ ref: 'SSOConfigRead' })

export type SSOConfigRead = typeof SSOConfigReadSchema.infer

export const CreateSSOConfigRequestBodySchema = type({
  organizationId: 'string.uuid',
  companyIdentifier: type('string').describe('Used to name the keycloak realm'),
  clientId: 'string',
  clientSecret: 'string',
  discoveryUrl: 'string.url',
  'emailDomain?': 'string',
  status: SSOConfigStatusSchema,
  'defaultRole?': SSOConfigDefaultRoleSchema,
}).configure({ ref: 'CreateSSOConfigRequestBody' })

export type CreateSSOConfigRequestBody = typeof CreateSSOConfigRequestBodySchema.infer

export const DeleteSSOConfigRequestBodySchema = type({
  organizationId: 'string.uuid',
  companyIdentifier: type('string').describe('Matches the keycloak realm to be removed'),
}).configure({ ref: 'DeleteSSOConfigRequestBody' })

export type DeleteSSOConfigRequestBody = typeof DeleteSSOConfigRequestBodySchema.infer

export const UpdateSSOCredentialsRequestBodySchema = type({
  organizationId: 'string.uuid',
  clientId: 'string',
  clientSecret: 'string',
}).configure({ ref: 'UpdateSSOCredentialsRequestBody' })

export type UpdateSSOCredentialsRequestBody = typeof UpdateSSOCredentialsRequestBodySchema.infer

export const ValidateSSOTokenRequestBodySchema = type({
  organizationId: 'string.uuid',
  accessToken: 'string',
}).configure({ ref: 'ValidateSSOTokenRequestBody' })

export type ValidateSSOTokenRequestBody = typeof ValidateSSOTokenRequestBodySchema.infer

export const ActivateSSOConfigRequestBodySchema = type({
  organizationId: 'string.uuid',
  'emailDomain?': 'string',
}).configure({ ref: 'ActivateSSOConfigRequestBody' })

export type ActivateSSOConfigRequestBody = typeof ActivateSSOConfigRequestBodySchema.infer

export const ScimIdpProviderSchema = type("'okta' | 'microsoft_entra_id'").configure({
  ref: 'ScimIdpProvider',
})

export type ScimIdpProvider = typeof ScimIdpProviderSchema.infer

export const ScimConfigStatusSchema = type("'not_configured' | 'enabled' | 'disabled'").configure({
  ref: 'ScimConfigStatus',
})

export type ScimConfigStatus = typeof ScimConfigStatusSchema.infer

export const EnableScimRequestBodySchema = type({
  organizationId: 'string.uuid',
  idpProvider: ScimIdpProviderSchema,
}).configure({ ref: 'EnableScimRequestBody' })

export type EnableScimRequestBody = typeof EnableScimRequestBodySchema.infer

export const ScimConfigResponseSchema = type({
  status: ScimConfigStatusSchema,
  'idpProvider?': ScimIdpProviderSchema,
  scimBaseUrl: type('string').describe(
    'Absolute Airbyte SCIM endpoint configured in the identity provider.',
  ),
  available: type('boolean').describe(
    'Whether SCIM is available to this organization (entitlements and rollout gating).',
  ),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'token?': type('string').describe(
    'One-time bearer token returned only after initial enable or rotation.',
  ),
}).configure({ ref: 'ScimConfigResponse' })

export type ScimConfigResponse = typeof ScimConfigResponseSchema.infer

export const AirbyteVersionHeaderParamsSchema = resolver(type('string'))
export const DiagnosticsDataplaneIdHeaderParamsSchema = resolver(type('string'))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const CloudExecutionProblemResponseResponse = {
  description: 'Cloud request failed. Error details are sanitized.',
  content: { 'application/json': { schema: resolver(SourceExecuteProblemSchema) } },
}
export const NotFoundResponseResponse = {
  description: 'Object with given id was not found.',
  content: { 'application/json': { schema: resolver(NotFoundKnownExceptionInfoSchema) } },
}
export const InvalidInputResponseResponse = {
  description: 'Input failed validation',
  content: { 'application/json': { schema: resolver(InvalidInputExceptionInfoSchema) } },
}
export const ForbiddenResponseResponse = {
  description: 'Operation forbidden',
  content: { 'application/json': { schema: resolver(KnownExceptionInfoSchema) } },
}
export const ExceptionResponseResponse = {
  description: 'Exception occurred; see message for details.',
  content: { 'application/json': { schema: resolver(KnownExceptionInfoSchema) } },
}
export const InitiateOauthResponseResponse = {
  content: { 'application/json': {} },
  description:
    "Response from the initiate OAuth call should be an object with a single property which will be the `redirect_url`. If a user is redirected to this URL, they'll be prompted by the identity provider to authenticate.",
  'x-sdk-component': true,
}
