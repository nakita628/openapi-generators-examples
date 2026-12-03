import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ConsentResponseSchema = type({ 'redirect_to?': 'string' })

export type ConsentResponse = typeof ConsentResponseSchema.infer

export const ConsentRequestSchema = type({
  client_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  redirect_uri: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  code_challenge: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  code_challenge_method: type('string')
    .and(/S256/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  resource: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'state?': 'string',
  'workspace_id?': 'string',
  'workspace_name?': 'string',
  'csrf?': 'string',
})

export type ConsentRequest = typeof ConsentRequestSchema.infer

export const WorkspaceInfoSchema = type({
  'id?': 'string',
  'name?': 'string',
  'is_default?': 'boolean',
})

export type WorkspaceInfo = typeof WorkspaceInfoSchema.infer

export const AuthorizeContextSchema = type({
  'client_name?': 'string',
  'client_logo_uri?': 'string',
  'workspaces?': type(WorkspaceInfoSchema).array(),
  'csrf_token?': 'string',
})

export type AuthorizeContext = typeof AuthorizeContextSchema.infer

export const AuthorizationServerMetadataSchema = type({
  'issuer?': 'string',
  'authorization_endpoint?': 'string',
  'token_endpoint?': 'string',
  'revocation_endpoint?': 'string',
  'registration_endpoint?': 'string',
  'response_types_supported?': 'string[]',
  'grant_types_supported?': 'string[]',
  'code_challenge_methods_supported?': 'string[]',
  'token_endpoint_auth_methods_supported?': 'string[]',
})

export type AuthorizationServerMetadata = typeof AuthorizationServerMetadataSchema.infer

export const ClientRegistrationResponseSchema = type({
  'client_id?': 'string',
  'client_id_issued_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'client_name?': 'string',
  'logo_uri?': 'string',
  'software_id?': 'string',
  'software_version?': 'string',
  'client_uri?': 'string',
  'redirect_uris?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'token_endpoint_auth_method?': 'string',
  'grant_types?': 'string[]',
  'response_types?': 'string[]',
})

export type ClientRegistrationResponse = typeof ClientRegistrationResponseSchema.infer

export const ClientRegistrationRequestSchema = type({
  client_name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  redirect_uris: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 10'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'logo_uri?': 'string',
  'software_id?': 'string',
  'software_version?': 'string',
  'client_uri?': 'string',
})

export type ClientRegistrationRequest = typeof ClientRegistrationRequestSchema.infer

export const TokenResponseSchema = type({
  'access_token?': 'string',
  'refresh_token?': 'string',
  'token_type?': 'string',
  'expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'workspace_id?': 'string',
  'workspace_name?': 'string',
})

export type TokenResponse = typeof TokenResponseSchema.infer

export const OAuthErrorSchema = type({ 'error?': 'string', 'error_description?': 'string' })

export type OAuthError = typeof OAuthErrorSchema.infer

export const ValidatedTokenSchema = type({
  'user_name?': 'string',
  'workspace_id?': 'string',
  'workspace_name?': 'string',
  'resource?': 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ValidatedToken = typeof ValidatedTokenSchema.infer

export const ResponseSchema = type({
  'enrolled?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cleared?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'unknown_project_ids?': type(type('string.uuid').describe('Ids that match no project'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Ids that match no project'),
  'already_run_project_ids?': type(
    type('string.uuid').describe(
      'Ids whose automatic run already happened, so enrolling has no effect',
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Ids whose automatic run already happened, so enrolling has no effect'),
  'reset_project_ids?': type(
    type('string.uuid').describe(
      'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
    ),
})

export type Response = typeof ResponseSchema.infer

export const RequestSchema = type({
  enrolled: type('boolean').describe(
    'True enrols the given projects, false clears their enrolment',
  ),
  project_ids: type('string.uuid[]').and(type('0 <= unknown[] <= 500')),
})

export type Request = typeof RequestSchema.infer

export const JsonNodeSchema = type({})

export type JsonNode = typeof JsonNodeSchema.infer

export const AnalyticsQueryResponseSchema = type({ 'results?': type(JsonNodeSchema).array() })

export type AnalyticsQueryResponse = typeof AnalyticsQueryResponseSchema.infer

export const ErrorMessageSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'details?': 'string',
})

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const AnalyticsQueryRequestSchema = type({
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
    ),
})

export type AnalyticsQueryRequest = typeof AnalyticsQueryRequestSchema.infer

export const ScopedAnalyticsQueryRequestSchema = type({
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
    .describe(
      'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
    ),
  'project_id?': type('string.uuid').describe(
    'Restrict query to this project. Omit to query the whole workspace.',
  ),
})

export type ScopedAnalyticsQueryRequest = typeof ScopedAnalyticsQueryRequestSchema.infer

export const DashboardSavedQuerySchema = type({
  'id?': 'string.uuid',
  'project_id?': type('string.uuid').describe(
    'Project the query is bounded to. Omit for every project in the workspace.',
  ),
  sql: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
})

export type DashboardSavedQuery = typeof DashboardSavedQuerySchema.infer

export const WorkspaceProjectNameSchema = type({
  'workspace_id?': 'string',
  'project_id?': 'string.uuid',
  'name?': 'string',
})

export type WorkspaceProjectName = typeof WorkspaceProjectNameSchema.infer

export const UsageProjectsResponseSchema = type({
  'projects?': type(WorkspaceProjectNameSchema).array(),
})

export type UsageProjectsResponse = typeof UsageProjectsResponseSchema.infer

export const UsageProjectsRequestSchema = type({
  workspace_ids: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'project_ids?': type('string.uuid[]')
    .and(type('0 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'limit?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
})

export type UsageProjectsRequest = typeof UsageProjectsRequestSchema.infer

export const BiInformationSchema = type({
  'workspace_id?': 'string',
  'user?': 'string',
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BiInformation = typeof BiInformationSchema.infer

export const BiInformationResponseSchema = type({
  'bi_information?': type(BiInformationSchema).array(),
})

export type BiInformationResponse = typeof BiInformationResponseSchema.infer

export const WorkspaceProjectUserCountSchema = type({
  'workspace_id?': 'string',
  'project_id?': 'string.uuid',
  'project_name?': 'string',
  'user?': 'string',
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type WorkspaceProjectUserCount = typeof WorkspaceProjectUserCountSchema.infer

export const UsageByWorkspaceProjectUserResponseSchema = type({
  'breakdown?': type(WorkspaceProjectUserCountSchema).array(),
})

export type UsageByWorkspaceProjectUserResponse =
  typeof UsageByWorkspaceProjectUserResponseSchema.infer

export const WorkspaceSpansCountSchema = type({
  'workspace?': 'string',
  'span_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type WorkspaceSpansCount = typeof WorkspaceSpansCountSchema.infer

export const SpansCountResponseSchema = type({
  'workspaces_spans_count?': type(WorkspaceSpansCountSchema).array(),
})

export type SpansCountResponse = typeof SpansCountResponseSchema.infer

export const WorkspaceTraceCountSchema = type({
  'workspace?': 'string',
  'trace_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type WorkspaceTraceCount = typeof WorkspaceTraceCountSchema.infer

export const TraceCountResponseSchema = type({
  'workspaces_traces_count?': type(WorkspaceTraceCountSchema).array(),
})

export type TraceCountResponse = typeof TraceCountResponseSchema.infer

export const ErrorMessageWriteSchema = type({ 'errors?': 'string[]' })

export type ErrorMessageWrite = typeof ErrorMessageWriteSchema.infer

export const AgentConfigValueWriteSchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'value?': 'string',
  type: "'string' | 'integer' | 'float' | 'boolean' | 'prompt' | 'prompt_commit'",
  'description?': 'string',
})

export type AgentConfigValueWrite = typeof AgentConfigValueWriteSchema.infer

export const AgentBlueprintWriteSchema = type({
  'id?': 'string.uuid',
  type: "'blueprint' | 'mask'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  values: type(type(AgentConfigValueWriteSchema).array()).and(type('1 <= unknown[] <= 250')),
})

export type AgentBlueprintWrite = typeof AgentBlueprintWriteSchema.infer

export const AgentConfigCreateWriteSchema = type({
  'project_id?': type('string.uuid').describe(
    'Project ID. Either project_id or project_name must be provided',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Project name. Either project_id or project_name must be provided'),
  'id?': type('string.uuid').describe('Agent config ID. Generated automatically if not provided'),
  blueprint: AgentBlueprintWriteSchema,
})

export type AgentConfigCreateWrite = typeof AgentConfigCreateWriteSchema.infer

export const AgentConfigEnvSchema = type({
  'id?': 'string.uuid',
  'project_id?': 'string.uuid',
  env_name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  blueprint_id: 'string.uuid',
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ended_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AgentConfigEnv = typeof AgentConfigEnvSchema.infer

export const AgentConfigEnvUpdateSchema = type({
  project_id: 'string.uuid',
  envs: type(type(AgentConfigEnvSchema).array()).and(type('1 <= unknown[] <= 100')),
})

export type AgentConfigEnvUpdate = typeof AgentConfigEnvUpdateSchema.infer

export const AgentConfigValuePublicSchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'value?': 'string',
  type: "'string' | 'integer' | 'float' | 'boolean' | 'prompt' | 'prompt_commit'",
  'description?': 'string',
})

export type AgentConfigValuePublic = typeof AgentConfigValuePublicSchema.infer

export const AgentBlueprintPublicSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  type: "'blueprint' | 'mask'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'envs?': 'string[]',
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  values: type(type(AgentConfigValuePublicSchema).array()).and(type('1 <= unknown[] <= 250')),
})

export type AgentBlueprintPublic = typeof AgentBlueprintPublicSchema.infer

export const ErrorMessagePublicSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'details?': 'string',
})

export type ErrorMessagePublic = typeof ErrorMessagePublicSchema.infer

export const AgentConfigValueHistorySchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'value?': 'string',
  type: "'string' | 'integer' | 'float' | 'boolean' | 'prompt' | 'prompt_commit'",
  'description?': 'string',
})

export type AgentConfigValueHistory = typeof AgentConfigValueHistorySchema.infer

export const AgentBlueprintHistorySchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  type: "'blueprint' | 'mask'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'envs?': 'string[]',
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  values: type(type(AgentConfigValueHistorySchema).array()).and(type('1 <= unknown[] <= 250')),
})

export type AgentBlueprintHistory = typeof AgentBlueprintHistorySchema.infer

export const BlueprintPageHistorySchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(AgentBlueprintHistorySchema).array(),
})

export type BlueprintPageHistory = typeof BlueprintPageHistorySchema.infer

export const ErrorMessageHistorySchema = type({ 'errors?': 'string[]' })

export type ErrorMessageHistory = typeof ErrorMessageHistorySchema.infer

export const AgentConfigRemoveValuesSchema = type({
  'project_id?': type('string.uuid').describe(
    'Project ID. Either project_id or project_name must be provided',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Project name. Either project_id or project_name must be provided'),
  keys: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 250'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type AgentConfigRemoveValues = typeof AgentConfigRemoveValuesSchema.infer

export const AgentConfigEnvSetByNameSchema = type({ blueprint_name: 'string' })

export type AgentConfigEnvSetByName = typeof AgentConfigEnvSetByNameSchema.infer

export const AgentInsightsJobSchema = type({
  'id?': 'string.uuid',
  project_id: 'string.uuid',
  'status?': "'enabled' | 'disabled'",
  'auto_first_run_enrolled?': 'boolean',
  'auto_first_run_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_scan_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_failure_reason?': 'string',
  'last_failure_detail?': 'string',
  'last_failed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'guidance?': type('string').describe('Project guidance sent to every run; null when none'),
  'guidance_updated_by?': type('string').describe('Who last saved the guidance'),
  'guidance_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the guidance was last saved'),
  'guidance_version?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Bumped each time the guidance text changes; 0 = never saved'),
  'results_guidance_version?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Guidance version the current results were produced with; null = no run since guidance existed',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type AgentInsightsJob = typeof AgentInsightsJobSchema.infer

export const AgentInsightsJobUpdateSchema = type({
  status: type("'enabled' | 'disabled'").describe('New status for the job'),
})

export type AgentInsightsJobUpdate = typeof AgentInsightsJobUpdateSchema.infer

export const AgentInsightsGuidanceUpdateSchema = type({
  guidance: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('Project guidance for Agent Insights runs. Empty or whitespace-only clears it'),
})

export type AgentInsightsGuidanceUpdate = typeof AgentInsightsGuidanceUpdateSchema.infer

export const AgentInsightsIssueSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  'description?': 'string',
  'cause?': 'string',
  'suggested_fix?': 'string',
  'status?': "'open' | 'resolved' | 'closed'",
  'severity?': "'critical' | 'high' | 'medium' | 'low'",
  'traces_query?': 'string',
  'total_occurrences?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('SUM(count) over the requested window'),
  'latest_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Occurrences on the latest report day in the window only. The issue's description/cause narrate that most recent run, so this is the count consistent with them; totalOccurrences instead sums every day in the window.",
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('SUM(total_count) over the requested window'),
  'users_impacted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('SUM(users_impacted) over the requested window'),
  'total_users?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('SUM(total_users) over the requested window'),
  'first_seen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('MIN(report_day) in the requested window'),
  'last_seen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('MAX(report_day) in the requested window'),
  'days_reported?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('COUNT(DISTINCT report_day) in the requested window'),
  'close_note?': type('string').describe(
    "The team's reason for closing the issue as not useful; set only while status is closed",
  ),
  'status_changed_by?': type('string').describe('Who last changed the status'),
  'status_changed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the status was last changed'),
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AgentInsightsIssue = typeof AgentInsightsIssueSchema.infer

export const AgentInsightsIssuePageSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(AgentInsightsIssueSchema).array(),
})

export type AgentInsightsIssuePage = typeof AgentInsightsIssuePageSchema.infer

export const AgentInsightsIssueDetailSchema = type({
  'report_day?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'users_impacted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_users?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'metadata?': JsonNodeSchema,
}).describe('Per-day breakdown within the requested window, ordered by report_day ascending')

export type AgentInsightsIssueDetail = typeof AgentInsightsIssueDetailSchema.infer

export const AgentInsightsIssueWithDetailsSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  'description?': 'string',
  'cause?': 'string',
  'suggested_fix?': 'string',
  'status?': "'open' | 'resolved' | 'closed'",
  'severity?': "'critical' | 'high' | 'medium' | 'low'",
  'traces_query?': 'string',
  'close_note?': type('string').describe(
    "The team's reason for closing the issue as not useful; set only while status is closed",
  ),
  'status_changed_by?': type('string').describe('Who last changed the status'),
  'status_changed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the status was last changed'),
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'details?': type(AgentInsightsIssueDetailSchema)
    .array()
    .describe('Per-day breakdown within the requested window, ordered by report_day ascending'),
})

export type AgentInsightsIssueWithDetails = typeof AgentInsightsIssueWithDetailsSchema.infer

export const ReportedIssueSchema = type({
  'id?': 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'description?': 'string',
  'cause?': 'string',
  'suggested_fix?': 'string',
  'traces_query?': 'string',
  severity: "'critical' | 'high' | 'medium' | 'low'",
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  users_impacted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  total_users: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'metadata?': JsonNodeSchema,
})

export type ReportedIssue = typeof ReportedIssueSchema.infer

export const AgentInsightsReportSchema = type({
  project_id: 'string.uuid',
  report_day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  issues: type(ReportedIssueSchema).array(),
})

export type AgentInsightsReport = typeof AgentInsightsReportSchema.infer

export const AgentInsightsIssueUpdateSchema = type({
  project_id: 'string.uuid',
  status: "'open' | 'resolved' | 'closed'",
  'close_note?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
    ),
})

export type AgentInsightsIssueUpdate = typeof AgentInsightsIssueUpdateSchema.infer

export const WebhookSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'secret_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'headers?': type({ '[string]': 'string' }),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type Webhook = typeof WebhookSchema.infer

export const AlertTriggerConfigSchema = type({
  'id?': 'string.uuid',
  'alert_trigger_id?': 'string.uuid',
  type: "'scope:project' | 'threshold:feedback_score' | 'threshold:cost' | 'threshold:latency' | 'threshold:errors' | 'filter:guardrail_type'",
  'config_value?': type({ '[string]': 'string' }),
  'group_index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type AlertTriggerConfig = typeof AlertTriggerConfigSchema.infer

export const AlertTriggerSchema = type({
  'id?': 'string.uuid',
  'alert_id?': 'string.uuid',
  event_type:
    "'trace:errors' | 'trace:feedback_score' | 'trace_thread:feedback_score' | 'prompt:created' | 'prompt:committed' | 'trace:guardrails_triggered' | 'prompt:deleted' | 'experiment:finished' | 'trace:cost' | 'trace:latency'",
  'trigger_configs?': type(AlertTriggerConfigSchema).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
})

export type AlertTrigger = typeof AlertTriggerSchema.infer

export const AlertSchema = type({
  'id?': 'string.uuid',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'enabled?': 'boolean',
  'alert_type?': "'general' | 'slack' | 'pagerduty'",
  'metadata?': type({ '[string]': 'string' }),
  'custom_fields?': type({
    '[string]': type('string').describe(
      "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
    ),
  }).describe(
    "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
  ),
  webhook: WebhookSchema,
  'triggers?': type(AlertTriggerSchema).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'project_id?': type('string.uuid').describe(
    "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
  ),
})

export type Alert = typeof AlertSchema.infer

export const AlertTriggerConfigWriteSchema = type({
  'id?': 'string.uuid',
  type: "'scope:project' | 'threshold:feedback_score' | 'threshold:cost' | 'threshold:latency' | 'threshold:errors' | 'filter:guardrail_type'",
  'config_value?': type({ '[string]': 'string' }),
  'group_index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
  ),
})

export type AlertTriggerConfigWrite = typeof AlertTriggerConfigWriteSchema.infer

export const AlertTriggerWriteSchema = type({
  'id?': 'string.uuid',
  event_type:
    "'trace:errors' | 'trace:feedback_score' | 'trace_thread:feedback_score' | 'prompt:created' | 'prompt:committed' | 'trace:guardrails_triggered' | 'prompt:deleted' | 'experiment:finished' | 'trace:cost' | 'trace:latency'",
  'trigger_configs?': type(AlertTriggerConfigWriteSchema).array(),
})

export type AlertTriggerWrite = typeof AlertTriggerWriteSchema.infer

export const WebhookWriteSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'secret_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'headers?': type({ '[string]': 'string' }),
})

export type WebhookWrite = typeof WebhookWriteSchema.infer

export const AlertWriteSchema = type({
  'id?': 'string.uuid',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'enabled?': 'boolean',
  'alert_type?': "'general' | 'slack' | 'pagerduty'",
  'metadata?': type({ '[string]': 'string' }),
  'custom_fields?': type({
    '[string]': type('string').describe(
      "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
    ),
  }).describe(
    "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
  ),
  webhook: WebhookWriteSchema,
  'triggers?': type(AlertTriggerWriteSchema).array(),
  'project_id?': type('string.uuid').describe(
    "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
  ),
})

export type AlertWrite = typeof AlertWriteSchema.infer

export const BatchDeleteSchema = type({
  ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type BatchDelete = typeof BatchDeleteSchema.infer

export const WebhookPublicSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'secret_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'headers?': type({ '[string]': 'string' }),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type WebhookPublic = typeof WebhookPublicSchema.infer

export const AlertTriggerConfigPublicSchema = type({
  'id?': 'string.uuid',
  'alert_trigger_id?': 'string.uuid',
  type: "'scope:project' | 'threshold:feedback_score' | 'threshold:cost' | 'threshold:latency' | 'threshold:errors' | 'filter:guardrail_type'",
  'config_value?': type({ '[string]': 'string' }),
  'group_index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type AlertTriggerConfigPublic = typeof AlertTriggerConfigPublicSchema.infer

export const AlertTriggerPublicSchema = type({
  'id?': 'string.uuid',
  'alert_id?': 'string.uuid',
  event_type:
    "'trace:errors' | 'trace:feedback_score' | 'trace_thread:feedback_score' | 'prompt:created' | 'prompt:committed' | 'trace:guardrails_triggered' | 'prompt:deleted' | 'experiment:finished' | 'trace:cost' | 'trace:latency'",
  'trigger_configs?': type(AlertTriggerConfigPublicSchema).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
})

export type AlertTriggerPublic = typeof AlertTriggerPublicSchema.infer

export const AlertPublicSchema = type({
  'id?': 'string.uuid',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'enabled?': 'boolean',
  'alert_type?': "'general' | 'slack' | 'pagerduty'",
  'metadata?': type({ '[string]': 'string' }),
  'custom_fields?': type({
    '[string]': type('string').describe(
      "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
    ),
  }).describe(
    "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
  ),
  webhook: WebhookPublicSchema,
  'triggers?': type(AlertTriggerPublicSchema).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'project_id?': type('string.uuid').describe(
    "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
  ),
})

export type AlertPublic = typeof AlertPublicSchema.infer

export const AlertPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(AlertPublicSchema).array(),
  'sortable_by?': 'string[]',
})

export type AlertPagePublic = typeof AlertPagePublicSchema.infer

export const WebhookExamplesSchema = type({ 'response_examples?': type({ '[string]': type({}) }) })

export type WebhookExamples = typeof WebhookExamplesSchema.infer

export const WebhookTestResultSchema = type({
  'status?': "'success' | 'failure'",
  'status_code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'request_body?': 'string',
  'error_message?': 'string',
})

export type WebhookTestResult = typeof WebhookTestResultSchema.infer

export const AnnotationQueueItemIdsSchema = type({
  ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type AnnotationQueueItemIds = typeof AnnotationQueueItemIdsSchema.infer

export const AutomationFilterSchema = type({
  field: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    ),
  operator:
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
}).describe(
  'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
)

export type AutomationFilter = typeof AutomationFilterSchema.infer

export const AnnotationQueueAutomationSchema = type({
  'enabled?': 'boolean',
  'filter_groups?': type(
    type(
      type(type(AutomationFilterSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 5'))
    .describe(
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
    ),
  'max_items_in_queue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clear_max_items_in_queue?': type('boolean').describe(
    'When true, removes the item ceiling so automation adds without bound',
  ),
})

export type AnnotationQueueAutomation = typeof AnnotationQueueAutomationSchema.infer

export const AnnotationQueueAnnotatorViewSchema = type({
  'html?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200000 || ctx.mustBe('at most 200000 characters'))
    .describe(
      'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    ),
  'kit_version?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1',
  ).describe('Version of the view kit the html was written for'),
  'summary?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('What annotators see in the view, in one or two sentences'),
})

export type AnnotationQueueAnnotatorView = typeof AnnotationQueueAnnotatorViewSchema.infer

export const AnnotationQueueReviewerSchema = type({
  'username?': 'string',
  'status?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AnnotationQueueReviewer = typeof AnnotationQueueReviewerSchema.infer

export const FeedbackScoreAverageSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'number',
})

export type FeedbackScoreAverage = typeof FeedbackScoreAverageSchema.infer

export const AnnotationQueueSchema = type({
  'id?': 'string.uuid',
  project_id: 'string.uuid',
  'project_name?': 'string',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': 'string',
  'instructions?': 'string',
  scope: "'trace' | 'thread'",
  'comments_enabled?': 'boolean',
  'feedback_definition_names?': 'string[]',
  'annotators_per_item?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  'lock_timeout_seconds?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3600',
  'automation?': AnnotationQueueAutomationSchema,
  'annotator_view?': AnnotationQueueAnnotatorViewSchema,
  'reviewers?': type(AnnotationQueueReviewerSchema).array(),
  'feedback_scores?': type(FeedbackScoreAverageSchema).array(),
  'items_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
}).describe('List of annotation queues to create')

export type AnnotationQueue = typeof AnnotationQueueSchema.infer

export const AnnotationQueueAnnotatorViewWriteSchema = type({
  'html?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200000 || ctx.mustBe('at most 200000 characters'))
    .describe(
      'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    ),
  'kit_version?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1',
  ).describe('Version of the view kit the html was written for'),
  'summary?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('What annotators see in the view, in one or two sentences'),
})

export type AnnotationQueueAnnotatorViewWrite = typeof AnnotationQueueAnnotatorViewWriteSchema.infer

export const AutomationFilterWriteSchema = type({
  field: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    ),
  operator:
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
}).describe(
  'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
)

export type AutomationFilterWrite = typeof AutomationFilterWriteSchema.infer

export const AnnotationQueueAutomationWriteSchema = type({
  'enabled?': 'boolean',
  'filter_groups?': type(
    type(
      type(type(AutomationFilterWriteSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 5'))
    .describe(
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
    ),
  'max_items_in_queue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clear_max_items_in_queue?': type('boolean').describe(
    'When true, removes the item ceiling so automation adds without bound',
  ),
})

export type AnnotationQueueAutomationWrite = typeof AnnotationQueueAutomationWriteSchema.infer

export const AnnotationQueueWriteSchema = type({
  'id?': 'string.uuid',
  project_id: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': 'string',
  'instructions?': 'string',
  scope: "'trace' | 'thread'",
  'comments_enabled?': 'boolean',
  'feedback_definition_names?': 'string[]',
  'annotators_per_item?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  'lock_timeout_seconds?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3600',
  'automation?': AnnotationQueueAutomationWriteSchema,
  'annotator_view?': AnnotationQueueAnnotatorViewWriteSchema,
}).describe('List of annotation queues to create')

export type AnnotationQueueWrite = typeof AnnotationQueueWriteSchema.infer

export const AnnotationQueueBatchSchema = type({
  annotation_queues: type(type(AnnotationQueueSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of annotation queues to create'),
}).describe('Batch of annotation queues to create')

export type AnnotationQueueBatch = typeof AnnotationQueueBatchSchema.infer

export const AnnotationQueueBatchWriteSchema = type({
  annotation_queues: type(type(AnnotationQueueWriteSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of annotation queues to create'),
}).describe('Batch of annotation queues to create')

export type AnnotationQueueBatchWrite = typeof AnnotationQueueBatchWriteSchema.infer

export const AnnotationQueueAnnotatorViewPublicSchema = type({
  'html?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200000 || ctx.mustBe('at most 200000 characters'))
    .describe(
      'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    ),
  'kit_version?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1',
  ).describe('Version of the view kit the html was written for'),
  'summary?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('What annotators see in the view, in one or two sentences'),
})

export type AnnotationQueueAnnotatorViewPublic =
  typeof AnnotationQueueAnnotatorViewPublicSchema.infer

export const AutomationFilterPublicSchema = type({
  field: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    ),
  operator:
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
}).describe(
  'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
)

export type AutomationFilterPublic = typeof AutomationFilterPublicSchema.infer

export const AnnotationQueueAutomationPublicSchema = type({
  'enabled?': 'boolean',
  'filter_groups?': type(
    type(
      type(type(AutomationFilterPublicSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 5'))
    .describe(
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
    ),
  'max_items_in_queue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AnnotationQueueAutomationPublic = typeof AnnotationQueueAutomationPublicSchema.infer

export const AnnotationQueueReviewerPublicSchema = type({
  'username?': 'string',
  'status?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AnnotationQueueReviewerPublic = typeof AnnotationQueueReviewerPublicSchema.infer

export const FeedbackScoreAveragePublicSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'number',
})

export type FeedbackScoreAveragePublic = typeof FeedbackScoreAveragePublicSchema.infer

export const AnnotationQueuePublicSchema = type({
  'id?': 'string.uuid',
  project_id: 'string.uuid',
  'project_name?': 'string',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': 'string',
  'instructions?': 'string',
  scope: "'trace' | 'thread'",
  'comments_enabled?': 'boolean',
  'feedback_definition_names?': 'string[]',
  'annotators_per_item?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  'lock_timeout_seconds?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3600',
  'automation?': AnnotationQueueAutomationPublicSchema,
  'annotator_view?': AnnotationQueueAnnotatorViewPublicSchema,
  'reviewers?': type(AnnotationQueueReviewerPublicSchema).array(),
  'feedback_scores?': type(FeedbackScoreAveragePublicSchema).array(),
  'items_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type AnnotationQueuePublic = typeof AnnotationQueuePublicSchema.infer

export const AnnotationQueuePagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(AnnotationQueuePublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type AnnotationQueuePagePublic = typeof AnnotationQueuePagePublicSchema.infer

export const ItemLockInfoSchema = type({
  'active_locks?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'locked_by?': 'string[]',
})

export type ItemLockInfo = typeof ItemLockInfoSchema.infer

export const LocksResponseSchema = type({ 'locks?': type({ '[string]': ItemLockInfoSchema }) })

export type LocksResponse = typeof LocksResponseSchema.infer

export const LockResponseSchema = type({
  'acquired?': 'boolean',
  'item_id?': 'string.uuid',
  'locked_by?': 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type LockResponse = typeof LockResponseSchema.infer

export const AnnotationQueueItemPublicSchema = type({
  'id?': 'string.uuid',
  'source?': "'manual' | 'automated'",
})

export type AnnotationQueueItemPublic = typeof AnnotationQueueItemPublicSchema.infer

export const AnnotationQueueItemsPublicSchema = type({
  'content?': type(AnnotationQueueItemPublicSchema).array(),
})

export type AnnotationQueueItemsPublic = typeof AnnotationQueueItemsPublicSchema.infer

export const AnnotationQueueItemIdsPublicSchema = type({
  ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type AnnotationQueueItemIdsPublic = typeof AnnotationQueueItemIdsPublicSchema.infer

export const AnnotationQueueUpdateSchema = type({
  'name?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'description?': 'string',
  'instructions?': 'string',
  'comments_enabled?': 'boolean',
  'feedback_definition_names?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'annotators_per_item?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  'lock_timeout_seconds?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3600',
  'automation?': AnnotationQueueAutomationSchema,
  'annotator_view?': AnnotationQueueAnnotatorViewSchema,
})

export type AnnotationQueueUpdate = typeof AnnotationQueueUpdateSchema.infer

export const AssertionResultBatchItemSchema = type({
  entity_id: 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'project_id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: "'passed' | 'failed'",
  'reason?': 'string',
  source: "'ui' | 'sdk' | 'online_scoring'",
})

export type AssertionResultBatchItem = typeof AssertionResultBatchItemSchema.infer

export const AssertionResultBatchSchema = type({
  entity_type: "'TRACE' | 'SPAN' | 'THREAD'",
  assertion_results: type(type(AssertionResultBatchItemSchema).array()).and(
    type('1 <= unknown[] <= 1000'),
  ),
})

export type AssertionResultBatch = typeof AssertionResultBatchSchema.infer

export const AttachmentSchema = type({
  'link?': 'string',
  file_name: 'string',
  file_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  mime_type: 'string',
})

export type Attachment = typeof AttachmentSchema.infer

export const AttachmentPageSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(AttachmentSchema).array(),
  'sortableBy?': 'string[]',
})

export type AttachmentPage = typeof AttachmentPageSchema.infer

export const MultipartUploadPartSchema = type({
  e_tag: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  part_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MultipartUploadPart = typeof MultipartUploadPartSchema.infer

export const CompleteMultipartUploadRequestSchema = type({
  file_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  entity_type: "'trace' | 'span'",
  entity_id: 'string.uuid',
  'container_id?': 'string.uuid',
  file_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mime_type?': 'string',
  upload_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  uploaded_file_parts: type(type(MultipartUploadPartSchema).array()).and(type('unknown[] >= 1')),
})

export type CompleteMultipartUploadRequest = typeof CompleteMultipartUploadRequestSchema.infer

export const DeleteAttachmentsRequestSchema = type({
  file_names: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  entity_type: "'trace' | 'span'",
  entity_id: 'string.uuid',
  container_id: 'string.uuid',
})

export type DeleteAttachmentsRequest = typeof DeleteAttachmentsRequestSchema.infer

export const StartMultipartUploadResponseSchema = type({
  upload_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  pre_sign_urls: 'string[]',
})

export type StartMultipartUploadResponse = typeof StartMultipartUploadResponseSchema.infer

export const StartMultipartUploadRequestSchema = type({
  file_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  num_of_file_parts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mime_type?': 'string',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  entity_type: "'trace' | 'span'",
  entity_id: 'string.uuid',
  'container_id?': 'string.uuid',
  path: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type StartMultipartUploadRequest = typeof StartMultipartUploadRequestSchema.infer

export const AuthDetailsHolderSchema = type({})

export type AuthDetailsHolder = typeof AuthDetailsHolderSchema.infer

export const WorkspaceNameHolderSchema = type({ 'workspace_name?': 'string' })

export type WorkspaceNameHolder = typeof WorkspaceNameHolderSchema.infer

export const AudioUrlSchema = type({ url: 'string' })

export type AudioUrl = typeof AudioUrlSchema.infer

export const ProjectReferenceSchema = type({
  project_id: type('string.uuid').describe('Project ID'),
  project_name: type('string').describe('Project name'),
}).describe('Project reference with ID and name')

export type ProjectReference = typeof ProjectReferenceSchema.infer

export const AutomationRuleEvaluatorSchema = type({
  'id?': 'string.uuid',
  'project_id?': type('string.uuid').describe(
    'Primary project ID (legacy field for backwards compatibility)',
  ),
  'project_name?': type('string').describe(
    'Primary project name (legacy field for backwards compatibility)',
  ),
  'projects?': type(ProjectReferenceSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Projects assigned to this rule (unique, sorted alphabetically by name)'),
  'project_ids?': type(
    type('string.uuid').describe(
      'Project IDs for write operations (used when creating/updating rules)',
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Project IDs for write operations (used when creating/updating rules)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'sampling_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    ),
  'enabled?': 'boolean',
  'trigger_scope?': type("'production' | 'experiment' | 'both'").describe(
    "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  type: "'llm_as_judge' | 'user_defined_metric_python' | 'trace_thread_llm_as_judge' | 'trace_thread_user_defined_metric_python' | 'span_llm_as_judge' | 'span_user_defined_metric_python'",
  action: "'evaluator' | 'annotation_queue_router'",
})

export type AutomationRuleEvaluator = typeof AutomationRuleEvaluatorSchema.infer

export const TraceFilterSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type TraceFilter = typeof TraceFilterSchema.infer

export const LlmAsJudgeModelParametersSchema = type({
  name: 'string',
  'temperature?': 'number',
  'seed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'custom_parameters?': JsonNodeSchema,
  'api?': "'decisions'",
})

export type LlmAsJudgeModelParameters = typeof LlmAsJudgeModelParametersSchema.infer

export const ImageUrlSchema = type({ url: 'string', 'detail?': 'string' })

export type ImageUrl = typeof ImageUrlSchema.infer

export const VideoUrlSchema = type({ url: 'string' })

export type VideoUrl = typeof VideoUrlSchema.infer

export const LlmAsJudgeMessageContentSchema = type({
  type: 'string',
  'text?': 'string',
  'image_url?': ImageUrlSchema,
  'video_url?': VideoUrlSchema,
  'audio_url?': AudioUrlSchema,
})

export type LlmAsJudgeMessageContent = typeof LlmAsJudgeMessageContentSchema.infer

export const LlmAsJudgeMessageSchema = type({
  role: "'SYSTEM' | 'USER' | 'AI' | 'TOOL_EXECUTION_RESULT' | 'CUSTOM'",
  'content?': 'string',
  'content_array?': type(LlmAsJudgeMessageContentSchema).array(),
  'string_content?': 'boolean',
  'structured_content?': 'boolean',
})

export type LlmAsJudgeMessage = typeof LlmAsJudgeMessageSchema.infer

export const LlmAsJudgeOutputSchemaSchema = type({
  name: 'string',
  type: "'BOOLEAN' | 'INTEGER' | 'DOUBLE'",
  description: 'string',
})

export type LlmAsJudgeOutputSchema = typeof LlmAsJudgeOutputSchemaSchema.infer

export const LlmAsJudgeCodeSchema = type({
  model: LlmAsJudgeModelParametersSchema,
  messages: type(LlmAsJudgeMessageSchema).array(),
  variables: type({ '[string]': 'string' }),
  schema: type(LlmAsJudgeOutputSchemaSchema).array(),
  'max_cost_usd?': 'number',
})

export type LlmAsJudgeCode = typeof LlmAsJudgeCodeSchema.infer

export const AutomationRuleEvaluatorLlmAsJudgeSchema = type(AutomationRuleEvaluatorSchema).and(
  type({ 'filters?': type(TraceFilterSchema).array(), 'code?': LlmAsJudgeCodeSchema }),
)

export type AutomationRuleEvaluatorLlmAsJudge = typeof AutomationRuleEvaluatorLlmAsJudgeSchema.infer

export const SpanFilterSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type SpanFilter = typeof SpanFilterSchema.infer

export const SpanLlmAsJudgeCodeSchema = type({
  model: LlmAsJudgeModelParametersSchema,
  messages: type(LlmAsJudgeMessageSchema).array(),
  variables: type({ '[string]': 'string' }),
  schema: type(LlmAsJudgeOutputSchemaSchema).array(),
})

export type SpanLlmAsJudgeCode = typeof SpanLlmAsJudgeCodeSchema.infer

export const AutomationRuleEvaluatorSpanLlmAsJudgeSchema = type(AutomationRuleEvaluatorSchema).and(
  type({ 'filters?': type(SpanFilterSchema).array(), 'code?': SpanLlmAsJudgeCodeSchema }),
)

export type AutomationRuleEvaluatorSpanLlmAsJudge =
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeSchema.infer

export const SpanUserDefinedMetricPythonCodeSchema = type({
  metric: 'string',
  arguments: type({ '[string]': 'string' }),
})

export type SpanUserDefinedMetricPythonCode = typeof SpanUserDefinedMetricPythonCodeSchema.infer

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema = type(
  AutomationRuleEvaluatorSchema,
).and(
  type({
    'filters?': type(SpanFilterSchema).array(),
    'code?': SpanUserDefinedMetricPythonCodeSchema,
  }),
)

export type AutomationRuleEvaluatorSpanUserDefinedMetricPython =
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema.infer

export const TraceThreadFilterSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type TraceThreadFilter = typeof TraceThreadFilterSchema.infer

export const TraceThreadLlmAsJudgeCodeSchema = type({
  model: LlmAsJudgeModelParametersSchema,
  messages: type(LlmAsJudgeMessageSchema).array(),
  schema: type(LlmAsJudgeOutputSchemaSchema).array(),
  'max_cost_usd?': 'number',
})

export type TraceThreadLlmAsJudgeCode = typeof TraceThreadLlmAsJudgeCodeSchema.infer

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema = type(
  AutomationRuleEvaluatorSchema,
).and(
  type({
    'filters?': type(TraceThreadFilterSchema).array(),
    'code?': TraceThreadLlmAsJudgeCodeSchema,
  }),
)

export type AutomationRuleEvaluatorTraceThreadLlmAsJudge =
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema.infer

export const TraceThreadUserDefinedMetricPythonCodeSchema = type({ metric: 'string' })

export type TraceThreadUserDefinedMetricPythonCode =
  typeof TraceThreadUserDefinedMetricPythonCodeSchema.infer

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema = type(
  AutomationRuleEvaluatorSchema,
).and(
  type({
    'filters?': type(TraceThreadFilterSchema).array(),
    'code?': TraceThreadUserDefinedMetricPythonCodeSchema,
  }),
)

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython =
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema.infer

export const UserDefinedMetricPythonCodeSchema = type({
  metric: 'string',
  arguments: type({ '[string]': 'string' }),
})

export type UserDefinedMetricPythonCode = typeof UserDefinedMetricPythonCodeSchema.infer

export const AutomationRuleEvaluatorUserDefinedMetricPythonSchema = type(
  AutomationRuleEvaluatorSchema,
).and(
  type({ 'filters?': type(TraceFilterSchema).array(), 'code?': UserDefinedMetricPythonCodeSchema }),
)

export type AutomationRuleEvaluatorUserDefinedMetricPython =
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonSchema.infer

export const AudioUrlWriteSchema = type({ url: 'string' })

export type AudioUrlWrite = typeof AudioUrlWriteSchema.infer

export const AutomationRuleEvaluatorWriteSchema = type({
  'project_id?': type('string.uuid').describe(
    'Primary project ID (legacy field for backwards compatibility)',
  ),
  'project_ids?': type(
    type('string.uuid').describe(
      'Project IDs for write operations (used when creating/updating rules)',
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Project IDs for write operations (used when creating/updating rules)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'sampling_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    ),
  'enabled?': 'boolean',
  'trigger_scope?': type("'production' | 'experiment' | 'both'").describe(
    "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
  ),
  type: "'llm_as_judge' | 'user_defined_metric_python' | 'trace_thread_llm_as_judge' | 'trace_thread_user_defined_metric_python' | 'span_llm_as_judge' | 'span_user_defined_metric_python'",
  action: "'evaluator' | 'annotation_queue_router'",
})

export type AutomationRuleEvaluatorWrite = typeof AutomationRuleEvaluatorWriteSchema.infer

export const TraceFilterWriteSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type TraceFilterWrite = typeof TraceFilterWriteSchema.infer

export const JsonNodeWriteSchema = type({})

export type JsonNodeWrite = typeof JsonNodeWriteSchema.infer

export const LlmAsJudgeModelParametersWriteSchema = type({
  name: 'string',
  'temperature?': 'number',
  'seed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'custom_parameters?': JsonNodeWriteSchema,
  'api?': "'decisions'",
})

export type LlmAsJudgeModelParametersWrite = typeof LlmAsJudgeModelParametersWriteSchema.infer

export const ImageUrlWriteSchema = type({ url: 'string', 'detail?': 'string' })

export type ImageUrlWrite = typeof ImageUrlWriteSchema.infer

export const VideoUrlWriteSchema = type({ url: 'string' })

export type VideoUrlWrite = typeof VideoUrlWriteSchema.infer

export const LlmAsJudgeMessageContentWriteSchema = type({
  type: 'string',
  'text?': 'string',
  'image_url?': ImageUrlWriteSchema,
  'video_url?': VideoUrlWriteSchema,
  'audio_url?': AudioUrlWriteSchema,
})

export type LlmAsJudgeMessageContentWrite = typeof LlmAsJudgeMessageContentWriteSchema.infer

export const LlmAsJudgeMessageWriteSchema = type({
  role: "'SYSTEM' | 'USER' | 'AI' | 'TOOL_EXECUTION_RESULT' | 'CUSTOM'",
  'content?': 'string',
  'content_array?': type(LlmAsJudgeMessageContentWriteSchema).array(),
  'string_content?': 'boolean',
  'structured_content?': 'boolean',
})

export type LlmAsJudgeMessageWrite = typeof LlmAsJudgeMessageWriteSchema.infer

export const LlmAsJudgeOutputSchemaWriteSchema = type({
  name: 'string',
  type: "'BOOLEAN' | 'INTEGER' | 'DOUBLE'",
  description: 'string',
})

export type LlmAsJudgeOutputSchemaWrite = typeof LlmAsJudgeOutputSchemaWriteSchema.infer

export const LlmAsJudgeCodeWriteSchema = type({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: type(LlmAsJudgeMessageWriteSchema).array(),
  variables: type({ '[string]': 'string' }),
  schema: type(LlmAsJudgeOutputSchemaWriteSchema).array(),
  'max_cost_usd?': 'number',
})

export type LlmAsJudgeCodeWrite = typeof LlmAsJudgeCodeWriteSchema.infer

export const AutomationRuleEvaluatorLlmAsJudgeWriteSchema = type(
  AutomationRuleEvaluatorWriteSchema,
).and(
  type({ 'filters?': type(TraceFilterWriteSchema).array(), 'code?': LlmAsJudgeCodeWriteSchema }),
)

export type AutomationRuleEvaluatorLlmAsJudgeWrite =
  typeof AutomationRuleEvaluatorLlmAsJudgeWriteSchema.infer

export const SpanFilterWriteSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type SpanFilterWrite = typeof SpanFilterWriteSchema.infer

export const SpanLlmAsJudgeCodeWriteSchema = type({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: type(LlmAsJudgeMessageWriteSchema).array(),
  variables: type({ '[string]': 'string' }),
  schema: type(LlmAsJudgeOutputSchemaWriteSchema).array(),
})

export type SpanLlmAsJudgeCodeWrite = typeof SpanLlmAsJudgeCodeWriteSchema.infer

export const AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema = type(
  AutomationRuleEvaluatorWriteSchema,
).and(
  type({ 'filters?': type(SpanFilterWriteSchema).array(), 'code?': SpanLlmAsJudgeCodeWriteSchema }),
)

export type AutomationRuleEvaluatorSpanLlmAsJudgeWrite =
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema.infer

export const SpanUserDefinedMetricPythonCodeWriteSchema = type({
  metric: 'string',
  arguments: type({ '[string]': 'string' }),
})

export type SpanUserDefinedMetricPythonCodeWrite =
  typeof SpanUserDefinedMetricPythonCodeWriteSchema.infer

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema = type(
  AutomationRuleEvaluatorWriteSchema,
).and(
  type({
    'filters?': type(SpanFilterWriteSchema).array(),
    'code?': SpanUserDefinedMetricPythonCodeWriteSchema,
  }),
)

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonWrite =
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema.infer

export const TraceThreadFilterWriteSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type TraceThreadFilterWrite = typeof TraceThreadFilterWriteSchema.infer

export const TraceThreadLlmAsJudgeCodeWriteSchema = type({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: type(LlmAsJudgeMessageWriteSchema).array(),
  schema: type(LlmAsJudgeOutputSchemaWriteSchema).array(),
  'max_cost_usd?': 'number',
})

export type TraceThreadLlmAsJudgeCodeWrite = typeof TraceThreadLlmAsJudgeCodeWriteSchema.infer

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema = type(
  AutomationRuleEvaluatorWriteSchema,
).and(
  type({
    'filters?': type(TraceThreadFilterWriteSchema).array(),
    'code?': TraceThreadLlmAsJudgeCodeWriteSchema,
  }),
)

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgeWrite =
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema.infer

export const TraceThreadUserDefinedMetricPythonCodeWriteSchema = type({ metric: 'string' })

export type TraceThreadUserDefinedMetricPythonCodeWrite =
  typeof TraceThreadUserDefinedMetricPythonCodeWriteSchema.infer

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema = type(
  AutomationRuleEvaluatorWriteSchema,
).and(
  type({
    'filters?': type(TraceThreadFilterWriteSchema).array(),
    'code?': TraceThreadUserDefinedMetricPythonCodeWriteSchema,
  }),
)

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWrite =
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema.infer

export const UserDefinedMetricPythonCodeWriteSchema = type({
  metric: 'string',
  arguments: type({ '[string]': 'string' }),
})

export type UserDefinedMetricPythonCodeWrite = typeof UserDefinedMetricPythonCodeWriteSchema.infer

export const AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema = type(
  AutomationRuleEvaluatorWriteSchema,
).and(
  type({
    'filters?': type(TraceFilterWriteSchema).array(),
    'code?': UserDefinedMetricPythonCodeWriteSchema,
  }),
)

export type AutomationRuleEvaluatorUserDefinedMetricPythonWrite =
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema.infer

export const AudioUrlPublicSchema = type({ url: 'string' })

export type AudioUrlPublic = typeof AudioUrlPublicSchema.infer

export const ProjectReferencePublicSchema = type({
  project_id: type('string.uuid').describe('Project ID'),
  project_name: type('string').describe('Project name'),
}).describe('Project reference with ID and name')

export type ProjectReferencePublic = typeof ProjectReferencePublicSchema.infer

export const AutomationRuleEvaluatorPublicSchema = type({
  'id?': 'string.uuid',
  'project_id?': type('string.uuid').describe(
    'Primary project ID (legacy field for backwards compatibility)',
  ),
  'project_name?': type('string').describe(
    'Primary project name (legacy field for backwards compatibility)',
  ),
  'projects?': type(ProjectReferencePublicSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Projects assigned to this rule (unique, sorted alphabetically by name)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'sampling_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    ),
  'enabled?': 'boolean',
  'trigger_scope?': type("'production' | 'experiment' | 'both'").describe(
    "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  type: "'llm_as_judge' | 'user_defined_metric_python' | 'trace_thread_llm_as_judge' | 'trace_thread_user_defined_metric_python' | 'span_llm_as_judge' | 'span_user_defined_metric_python'",
  action: "'evaluator' | 'annotation_queue_router'",
})

export type AutomationRuleEvaluatorPublic = typeof AutomationRuleEvaluatorPublicSchema.infer

export const TraceFilterPublicSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type TraceFilterPublic = typeof TraceFilterPublicSchema.infer

export const JsonNodePublicSchema = type({})

export type JsonNodePublic = typeof JsonNodePublicSchema.infer

export const LlmAsJudgeModelParametersPublicSchema = type({
  name: 'string',
  'temperature?': 'number',
  'seed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'custom_parameters?': JsonNodePublicSchema,
  'api?': "'decisions'",
})

export type LlmAsJudgeModelParametersPublic = typeof LlmAsJudgeModelParametersPublicSchema.infer

export const ImageUrlPublicSchema = type({ url: 'string', 'detail?': 'string' })

export type ImageUrlPublic = typeof ImageUrlPublicSchema.infer

export const VideoUrlPublicSchema = type({ url: 'string' })

export type VideoUrlPublic = typeof VideoUrlPublicSchema.infer

export const LlmAsJudgeMessageContentPublicSchema = type({
  type: 'string',
  'text?': 'string',
  'image_url?': ImageUrlPublicSchema,
  'video_url?': VideoUrlPublicSchema,
  'audio_url?': AudioUrlPublicSchema,
})

export type LlmAsJudgeMessageContentPublic = typeof LlmAsJudgeMessageContentPublicSchema.infer

export const LlmAsJudgeMessagePublicSchema = type({
  role: "'SYSTEM' | 'USER' | 'AI' | 'TOOL_EXECUTION_RESULT' | 'CUSTOM'",
  'content?': 'string',
  'content_array?': type(LlmAsJudgeMessageContentPublicSchema).array(),
  'string_content?': 'boolean',
  'structured_content?': 'boolean',
})

export type LlmAsJudgeMessagePublic = typeof LlmAsJudgeMessagePublicSchema.infer

export const LlmAsJudgeOutputSchemaPublicSchema = type({
  name: 'string',
  type: "'BOOLEAN' | 'INTEGER' | 'DOUBLE'",
  description: 'string',
})

export type LlmAsJudgeOutputSchemaPublic = typeof LlmAsJudgeOutputSchemaPublicSchema.infer

export const LlmAsJudgeCodePublicSchema = type({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: type(LlmAsJudgeMessagePublicSchema).array(),
  variables: type({ '[string]': 'string' }),
  schema: type(LlmAsJudgeOutputSchemaPublicSchema).array(),
  'max_cost_usd?': 'number',
})

export type LlmAsJudgeCodePublic = typeof LlmAsJudgeCodePublicSchema.infer

export const AutomationRuleEvaluatorLlmAsJudgePublicSchema = type(
  AutomationRuleEvaluatorPublicSchema,
).and(
  type({ 'filters?': type(TraceFilterPublicSchema).array(), 'code?': LlmAsJudgeCodePublicSchema }),
)

export type AutomationRuleEvaluatorLlmAsJudgePublic =
  typeof AutomationRuleEvaluatorLlmAsJudgePublicSchema.infer

export const AutomationRuleEvaluatorObjectObjectPublicSchema = type({
  'id?': 'string.uuid',
  'project_id?': type('string.uuid').describe(
    'Primary project ID (legacy field for backwards compatibility)',
  ),
  'project_name?': type('string').describe(
    'Primary project name (legacy field for backwards compatibility)',
  ),
  'projects?': type(ProjectReferencePublicSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Projects assigned to this rule (unique, sorted alphabetically by name)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'sampling_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    ),
  'enabled?': 'boolean',
  'trigger_scope?': type("'production' | 'experiment' | 'both'").describe(
    "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  type: "'llm_as_judge' | 'user_defined_metric_python' | 'trace_thread_llm_as_judge' | 'trace_thread_user_defined_metric_python' | 'span_llm_as_judge' | 'span_user_defined_metric_python'",
  action: "'evaluator' | 'annotation_queue_router'",
})

export type AutomationRuleEvaluatorObjectObjectPublic =
  typeof AutomationRuleEvaluatorObjectObjectPublicSchema.infer

export const AutomationRuleEvaluatorPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(AutomationRuleEvaluatorObjectObjectPublicSchema).array(),
  'sortable_by?': 'string[]',
})

export type AutomationRuleEvaluatorPagePublic = typeof AutomationRuleEvaluatorPagePublicSchema.infer

export const SpanFilterPublicSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type SpanFilterPublic = typeof SpanFilterPublicSchema.infer

export const SpanLlmAsJudgeCodePublicSchema = type({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: type(LlmAsJudgeMessagePublicSchema).array(),
  variables: type({ '[string]': 'string' }),
  schema: type(LlmAsJudgeOutputSchemaPublicSchema).array(),
})

export type SpanLlmAsJudgeCodePublic = typeof SpanLlmAsJudgeCodePublicSchema.infer

export const AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema = type(
  AutomationRuleEvaluatorPublicSchema,
).and(
  type({
    'filters?': type(SpanFilterPublicSchema).array(),
    'code?': SpanLlmAsJudgeCodePublicSchema,
  }),
)

export type AutomationRuleEvaluatorSpanLlmAsJudgePublic =
  typeof AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema.infer

export const SpanUserDefinedMetricPythonCodePublicSchema = type({
  metric: 'string',
  arguments: type({ '[string]': 'string' }),
})

export type SpanUserDefinedMetricPythonCodePublic =
  typeof SpanUserDefinedMetricPythonCodePublicSchema.infer

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema = type(
  AutomationRuleEvaluatorPublicSchema,
).and(
  type({
    'filters?': type(SpanFilterPublicSchema).array(),
    'code?': SpanUserDefinedMetricPythonCodePublicSchema,
  }),
)

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublic =
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema.infer

export const TraceThreadFilterPublicSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
})

export type TraceThreadFilterPublic = typeof TraceThreadFilterPublicSchema.infer

export const TraceThreadLlmAsJudgeCodePublicSchema = type({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: type(LlmAsJudgeMessagePublicSchema).array(),
  schema: type(LlmAsJudgeOutputSchemaPublicSchema).array(),
  'max_cost_usd?': 'number',
})

export type TraceThreadLlmAsJudgeCodePublic = typeof TraceThreadLlmAsJudgeCodePublicSchema.infer

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema = type(
  AutomationRuleEvaluatorPublicSchema,
).and(
  type({
    'filters?': type(TraceThreadFilterPublicSchema).array(),
    'code?': TraceThreadLlmAsJudgeCodePublicSchema,
  }),
)

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgePublic =
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema.infer

export const TraceThreadUserDefinedMetricPythonCodePublicSchema = type({ metric: 'string' })

export type TraceThreadUserDefinedMetricPythonCodePublic =
  typeof TraceThreadUserDefinedMetricPythonCodePublicSchema.infer

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema = type(
  AutomationRuleEvaluatorPublicSchema,
).and(
  type({
    'filters?': type(TraceThreadFilterPublicSchema).array(),
    'code?': TraceThreadUserDefinedMetricPythonCodePublicSchema,
  }),
)

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublic =
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema.infer

export const UserDefinedMetricPythonCodePublicSchema = type({
  metric: 'string',
  arguments: type({ '[string]': 'string' }),
})

export type UserDefinedMetricPythonCodePublic = typeof UserDefinedMetricPythonCodePublicSchema.infer

export const AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema = type(
  AutomationRuleEvaluatorPublicSchema,
).and(
  type({
    'filters?': type(TraceFilterPublicSchema).array(),
    'code?': UserDefinedMetricPythonCodePublicSchema,
  }),
)

export type AutomationRuleEvaluatorUserDefinedMetricPythonPublic =
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema.infer

export const LogItemSchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rule_id?': 'string.uuid',
  'level?': "'INFO' | 'WARN' | 'ERROR' | 'DEBUG' | 'TRACE'",
  'message?': 'string',
  'markers?': type({ '[string]': 'string' }),
})

export type LogItem = typeof LogItemSchema.infer

export const LogPageSchema = type({
  'content?': type(LogItemSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type LogPage = typeof LogPageSchema.infer

export const OnlineScoringStatusSchema = type({
  'rule_id?': 'string.uuid',
  'suite_assertion?': type('boolean').describe(
    "Set for a test suite's assertion judge, whose rule id is not stable",
  ),
  'state?': "'retrying' | 'failed' | 'skipped'",
  'reason?':
    "'not_configured' | 'authentication' | 'not_found' | 'rejected' | 'refused' | 'rate_limited' | 'timeout' | 'unreachable' | 'server_error' | 'no_score' | 'unresolved_arguments' | 'other'",
  'attempt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The failed delivery while retrying; 0 otherwise',
  ),
  'max_attempts?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Deliveries before giving up while retrying; 0 otherwise',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OnlineScoringStatus = typeof OnlineScoringStatusSchema.infer

export const OnlineScoringStatusListSchema = type({
  'content?': type(OnlineScoringStatusSchema).array(),
})

export type OnlineScoringStatusList = typeof OnlineScoringStatusListSchema.infer

export const AutomationRuleEvaluatorUpdateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'sampling_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    ),
  'enabled?': 'boolean',
  'trigger_scope?': "'production' | 'experiment' | 'both'",
  'project_id?': type('string.uuid').describe(
    'Primary project ID (legacy field, maintained for backwards compatibility)',
  ),
  'project_ids?': type(
    type('string.uuid').describe('Multiple project IDs (new field for multi-project support)'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Multiple project IDs (new field for multi-project support)'),
  'type?':
    "'llm_as_judge' | 'user_defined_metric_python' | 'trace_thread_llm_as_judge' | 'trace_thread_user_defined_metric_python' | 'span_llm_as_judge' | 'span_user_defined_metric_python'",
  action: "'evaluator' | 'annotation_queue_router'",
})

export type AutomationRuleEvaluatorUpdate = typeof AutomationRuleEvaluatorUpdateSchema.infer

export const AutomationRuleEvaluatorUpdateLlmAsJudgeSchema = type(
  AutomationRuleEvaluatorUpdateSchema,
).and(type({ 'filters?': type(TraceFilterSchema).array(), 'code?': LlmAsJudgeCodeSchema }))

export type AutomationRuleEvaluatorUpdateLlmAsJudge =
  typeof AutomationRuleEvaluatorUpdateLlmAsJudgeSchema.infer

export const AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema = type(
  AutomationRuleEvaluatorUpdateSchema,
).and(type({ 'filters?': type(SpanFilterSchema).array(), 'code?': SpanLlmAsJudgeCodeSchema }))

export type AutomationRuleEvaluatorUpdateSpanLlmAsJudge =
  typeof AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema.infer

export const AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema = type(
  AutomationRuleEvaluatorUpdateSchema,
).and(
  type({
    'filters?': type(SpanFilterSchema).array(),
    'code?': SpanUserDefinedMetricPythonCodeSchema,
  }),
)

export type AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPython =
  typeof AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema.infer

export const AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema = type(
  AutomationRuleEvaluatorUpdateSchema,
).and(
  type({
    'filters?': type(TraceThreadFilterSchema).array(),
    'code?': TraceThreadLlmAsJudgeCodeSchema,
  }),
)

export type AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudge =
  typeof AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema.infer

export const AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema = type(
  AutomationRuleEvaluatorUpdateSchema,
).and(
  type({
    'filters?': type(TraceThreadFilterSchema).array(),
    'code?': TraceThreadUserDefinedMetricPythonCodeSchema,
  }),
)

export type AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPython =
  typeof AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema.infer

export const AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema = type(
  AutomationRuleEvaluatorUpdateSchema,
).and(
  type({ 'filters?': type(TraceFilterSchema).array(), 'code?': UserDefinedMetricPythonCodeSchema }),
)

export type AutomationRuleEvaluatorUpdateUserDefinedMetricPython =
  typeof AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema.infer

export const FunctionCallSchema = type({ 'name?': 'string', 'arguments?': 'string' })

export type FunctionCall = typeof FunctionCallSchema.infer

export const ToolCallSchema = type({
  'id?': 'string',
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': "'function'",
  'function?': FunctionCallSchema,
})

export type ToolCall = typeof ToolCallSchema.infer

export const AssistantMessageSchema = type({
  'role?': "'system' | 'user' | 'assistant' | 'tool' | 'function'",
  'content?': 'string',
  'reasoningContent?': 'string',
  'name?': 'string',
  'toolCalls?': type(ToolCallSchema).array(),
  'refusal?': 'string',
  'functionCall?': FunctionCallSchema,
})

export type AssistantMessage = typeof AssistantMessageSchema.infer

export const DeltaSchema = type({
  'role?': 'string',
  'content?': 'string',
  'reasoningContent?': 'string',
  'toolCalls?': type(ToolCallSchema).array(),
  'functionCall?': FunctionCallSchema,
})

export type Delta = typeof DeltaSchema.infer

export const LogProbSchema = type({
  'token?': 'string',
  'logprob?': 'number',
  'bytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
})

export type LogProb = typeof LogProbSchema.infer

export const LogProbsSchema = type({ 'content?': type(LogProbSchema).array() })

export type LogProbs = typeof LogProbsSchema.infer

export const ChatCompletionChoiceSchema = type({
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': AssistantMessageSchema,
  'delta?': DeltaSchema,
  'finishReason?': 'string',
  'logprobs?': LogProbsSchema,
})

export type ChatCompletionChoice = typeof ChatCompletionChoiceSchema.infer

export const PromptTokensDetailsSchema = type({
  'cachedTokens?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cacheWriteTokens?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PromptTokensDetails = typeof PromptTokensDetailsSchema.infer

export const CompletionTokensDetailsSchema = type({
  'reasoningTokens?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type CompletionTokensDetails = typeof CompletionTokensDetailsSchema.infer

export const UsageSchema = type({
  'totalTokens?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'promptTokens?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'promptTokensDetails?': PromptTokensDetailsSchema,
  'completionTokens?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'completionTokensDetails?': CompletionTokensDetailsSchema,
})

export type Usage = typeof UsageSchema.infer

export const ChatCompletionResponseSchema = type({
  'id?': 'string',
  'created?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'model?': 'string',
  'choices?': type(ChatCompletionChoiceSchema).array(),
  'usage?': UsageSchema,
  'systemFingerprint?': 'string',
  'serviceTier?': 'string',
})

export type ChatCompletionResponse = typeof ChatCompletionResponseSchema.infer

export const MessageSchema = type({
  role: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  content: JsonNodeSchema,
})

export type Message = typeof MessageSchema.infer

export const StreamOptionsSchema = type({ 'includeUsage?': 'boolean' })

export type StreamOptions = typeof StreamOptionsSchema.infer

export const JsonSchemaSchema = type({
  'name?': 'string',
  'strict?': 'boolean',
  'schema?': type({ '[string]': type({}) }),
})

export type JsonSchema = typeof JsonSchemaSchema.infer

export const ResponseFormatSchema = type({
  'type?': "'text' | 'json_object' | 'json_schema'",
  'jsonSchema?': JsonSchemaSchema,
})

export type ResponseFormat = typeof ResponseFormatSchema.infer

export const FunctionSchema = type({
  'name?': 'string',
  'description?': 'string',
  'strict?': 'boolean',
  'parameters?': type({ '[string]': type({}) }),
})

export type Function = typeof FunctionSchema.infer

export const ToolSchema = type({ 'type?': "'function'", 'function?': FunctionSchema })

export type Tool = typeof ToolSchema.infer

export const PromptCacheOptionsSchema = type({ 'mode?': 'string', 'ttl?': 'string' })

export type PromptCacheOptions = typeof PromptCacheOptionsSchema.infer

export const ChatCompletionRequestSchema = type({
  'model?': 'string',
  'messages?': type(MessageSchema).array(),
  'temperature?': 'number',
  'topP?': 'number',
  'n?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stream?': 'boolean',
  'streamOptions?': StreamOptionsSchema,
  'stop?': 'string[]',
  'maxTokens?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxCompletionTokens?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'presencePenalty?': 'number',
  'frequencyPenalty?': 'number',
  'logitBias?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'user?': 'string',
  'responseFormat?': ResponseFormatSchema,
  'seed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tools?': type(ToolSchema).array(),
  'toolChoice?': type({}),
  'parallelToolCalls?': 'boolean',
  'store?': 'boolean',
  'metadata?': type({ '[string]': 'string' }),
  'reasoningEffort?': 'string',
  'serviceTier?': 'string',
  'promptCacheKey?': 'string',
  'promptCacheOptions?': PromptCacheOptionsSchema,
  'logprobs?': 'boolean',
  'topLogprobs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'functions?': type(FunctionSchema).array(),
  'functionCall?': FunctionCallSchema,
})

export type ChatCompletionRequest = typeof ChatCompletionRequestSchema.infer

export const DashboardPublicSchema = type({
  'id?': 'string.uuid',
  'workspace_id?': 'string',
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
  'type?': "'multi_project' | 'experiments'",
  'scope?': "'workspace' | 'insights'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  config: JsonNodePublicSchema,
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DashboardPublic = typeof DashboardPublicSchema.infer

export const DashboardWriteSchema = type({
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dashboard is created at workspace level.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
  'type?': "'multi_project' | 'experiments'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  config: JsonNodeWriteSchema,
})

export type DashboardWrite = typeof DashboardWriteSchema.infer

export const DashboardPagePublicSchema = type({
  'content?': type(DashboardPublicSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sortable_by?': 'string[]',
})

export type DashboardPagePublic = typeof DashboardPagePublicSchema.infer

export const DashboardWidgetQueryRequestSchema = type({
  'interval_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
  ),
  'interval_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
  ),
  'input?': type('string')
    .and(/^[A-Za-z_][A-Za-z0-9_]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('For a view widget: the name of the view input whose saved query to run.'),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "For a view widget: the version of the widget's view to read the input from. Omit for the version the saved widget pins.",
  ),
})

export type DashboardWidgetQueryRequest = typeof DashboardWidgetQueryRequestSchema.infer

export const DashboardUpdatePublicSchema = type({
  'name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
  'type?': "'multi_project' | 'experiments'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  'config?': JsonNodePublicSchema,
})

export type DashboardUpdatePublic = typeof DashboardUpdatePublicSchema.infer

export const EvaluatorItemPublicSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: "'llm_judge' | 'code_metric'",
  config: JsonNodePublicSchema,
}).describe('Default evaluators for items in this version')

export type EvaluatorItemPublic = typeof EvaluatorItemPublicSchema.infer

export const ExecutionPolicyPublicSchema = type({
  'runs_per_item?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  'pass_threshold?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
}).describe('Default execution policy for items in this version')

export type ExecutionPolicyPublic = typeof ExecutionPolicyPublicSchema.infer

export const DatasetVersionPublicSchema = type({
  'id?': 'string.uuid',
  'dataset_id?': 'string.uuid',
  'version_hash?': 'string',
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'is_latest?': type('boolean').describe(
    'Indicates whether this is the latest version of the dataset',
  ),
  'version_name?': type('string').describe("Sequential version name formatted as 'v1', 'v2', etc."),
  'items_total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items in this version',
  ),
  'items_added?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items added since last version',
  ),
  'items_modified?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items modified since last version',
  ),
  'items_deleted?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items deleted since last version',
  ),
  'change_description?': 'string',
  'metadata?': type({ '[string]': 'string' }),
  'evaluators?': type(EvaluatorItemPublicSchema)
    .array()
    .describe('Default evaluators for items in this version'),
  'execution_policy?': ExecutionPolicyPublicSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type DatasetVersionPublic = typeof DatasetVersionPublicSchema.infer

export const DatasetItemChangesPublicSchema = type({})

export type DatasetItemChangesPublic = typeof DatasetItemChangesPublicSchema.infer

export const DatasetItemFilterSchema = type({
  'field?': 'string',
  'operator?':
    "'contains' | 'not_contains' | 'starts_with' | 'ends_with' | '=' | '!=' | '>' | '>=' | '<' | '<=' | 'is_empty' | 'is_not_empty' | 'in' | 'not_in'",
  'key?': 'string',
  'value?': 'string',
}).describe(
  "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
)

export type DatasetItemFilter = typeof DatasetItemFilterSchema.infer

export const EvaluatorItemSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: "'llm_judge' | 'code_metric'",
  config: JsonNodeSchema,
})

export type EvaluatorItem = typeof EvaluatorItemSchema.infer

export const ExecutionPolicySchema = type({
  'runs_per_item?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  'pass_threshold?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
})

export type ExecutionPolicy = typeof ExecutionPolicySchema.infer

export const DatasetItemUpdateSchema = type({
  'input?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .describe('Dataset item input'),
  'expected_output?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .describe('Dataset item expected output'),
  'metadata?': JsonNodeSchema,
  'data?': JsonNodeSchema,
  'description?': type('string').describe('Dataset item description'),
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags'),
  'tags_to_add?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags to add'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags to add'),
  'tags_to_remove?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags to remove'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags to remove'),
  'evaluators?': type(EvaluatorItemSchema).array().describe('Evaluators'),
  'execution_policy?': ExecutionPolicySchema,
  'clear_execution_policy?': type('boolean').describe(
    'When true, clears the item-level execution policy (falls back to dataset-level)',
  ),
}).describe('Dataset item update request')

export type DatasetItemUpdate = typeof DatasetItemUpdateSchema.infer

export const DatasetItemBatchUpdateSchema = type({
  'ids?': type(
    type(
      type('string.uuid').describe(
        "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe("List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'."),
  'filters?': type(DatasetItemFilterSchema).array(),
  'dataset_id?': type('string.uuid').describe(
    "Dataset ID. Required when using 'filters', optional when using 'ids'.",
  ),
  update: DatasetItemUpdateSchema,
  'merge_tags?': type('boolean').describe(
    "If true, merge tags with existing tags instead of replacing them. Default: false. When using 'filters', this is automatically set to true.",
  ),
}).describe('Request to batch update multiple dataset items')

export type DatasetItemBatchUpdate = typeof DatasetItemBatchUpdateSchema.infer

export const DatasetVersionSummarySchema = type({
  'id?': type('string.uuid').describe('Unique identifier of the version'),
  'version_hash?': type('string').describe('Hash of the version content'),
  'version_name?': type('string').describe("Sequential version name formatted as 'v1', 'v2', etc."),
  'change_description?': type('string').describe('Description of changes in this version'),
  'tags?': type(type('string').describe('Tags associated with this version'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags associated with this version'),
}).describe('Summary of the latest dataset version')

export type DatasetVersionSummary = typeof DatasetVersionSummarySchema.infer

export const DatasetSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
    ),
  'type?': "'dataset' | 'evaluation_suite'",
  'visibility?': "'private' | 'public'",
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'experiment_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dataset_items_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'optimization_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'most_recent_experiment_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_created_experiment_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'most_recent_optimization_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_created_optimization_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'unknown' | 'processing' | 'completed' | 'failed'",
  'latest_version?': DatasetVersionSummarySchema,
})

export type Dataset = typeof DatasetSchema.infer

export const DatasetWriteSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
    ),
  'type?': "'dataset' | 'evaluation_suite'",
  'visibility?': "'private' | 'public'",
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
})

export type DatasetWrite = typeof DatasetWriteSchema.infer

export const AssertionResultSchema = type({
  'value?': 'string',
  'passed?': 'boolean',
  'reason?': 'string',
})

export type AssertionResult = typeof AssertionResultSchema.infer

export const CommentSchema = type({
  'id?': 'string.uuid',
  text: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'source_queue_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
})

export type Comment = typeof CommentSchema.infer

export const JsonListStringSchema = type(type(type({})).or(type(type({})).array())).or('string')

export type JsonListString = typeof JsonListStringSchema.infer

export const ValueEntrySchema = type({
  'value?': 'number',
  'reason?': 'string',
  'category_name?': 'string',
  'source?': "'ui' | 'sdk' | 'online_scoring'",
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'span_type?': 'string',
  'span_id?': 'string',
  'source_queue_id?': 'string',
  'author?': 'string',
})

export type ValueEntry = typeof ValueEntrySchema.infer

export const FeedbackScoreSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'category_name?': 'string',
  value: 'number >= -1000000000 & number <= 1000000000',
  'reason?': 'string',
  source: "'ui' | 'sdk' | 'online_scoring'",
  'source_queue_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'value_by_author?': type({ '[string]': ValueEntrySchema }),
})

export type FeedbackScore = typeof FeedbackScoreSchema.infer

export const ExperimentItemSchema = type({
  'id?': 'string.uuid',
  experiment_id: 'string.uuid',
  dataset_item_id: 'string.uuid',
  trace_id: 'string.uuid',
  'project_id?': 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'input?': JsonListStringSchema,
  'output?': JsonListStringSchema,
  'trace_metadata?': JsonListStringSchema,
  'feedback_scores?': type(FeedbackScoreSchema).array(),
  'comments?': type(CommentSchema).array(),
  'total_estimated_cost?': 'number',
  'duration?': 'number',
  'usage?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'trace_visibility_mode?': "'default' | 'hidden'",
  'description?': 'string',
  'execution_policy?': ExecutionPolicySchema,
  'assertion_results?': type(AssertionResultSchema).array(),
  'status?': "'passed' | 'failed'",
  'dataset_item_data?': JsonNodeSchema,
})

export type ExperimentItem = typeof ExperimentItemSchema.infer

export const ExperimentRunSummarySchema = type({
  'passed_runs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total_runs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': "'passed' | 'failed'",
})

export type ExperimentRunSummary = typeof ExperimentRunSummarySchema.infer

export const DatasetItemSchema = type({
  'id?': type('string.uuid').describe(
    'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
  ),
  'dataset_item_id?': type('string.uuid').describe(
    "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
  ),
  'trace_id?': 'string.uuid',
  'span_id?': 'string.uuid',
  source: "'manual' | 'trace' | 'span' | 'sdk'",
  data: JsonNodeSchema,
  'description?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'evaluators?': type(EvaluatorItemSchema).array(),
  'execution_policy?': ExecutionPolicySchema,
  'experiment_items?': type(ExperimentItemSchema).array(),
  'run_summaries_by_experiment?': type({ '[string]': ExperimentRunSummarySchema }),
  'dataset_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
})

export type DatasetItem = typeof DatasetItemSchema.infer

export const DatasetItemBatchSchema = type({
  'dataset_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .describe('If null, dataset_id must be provided'),
  'dataset_id?': type('string.uuid').describe('If null, dataset_name must be provided'),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
    ),
  'project_id?': type('string.uuid').describe(
    'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
  ),
  items: type(type(DatasetItemSchema).array()).and(type('1 <= unknown[] <= 1000')),
  'batch_group_id?': type('string.uuid').describe(
    'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
  ),
  'copy_from_dataset_id?': type('string.uuid').describe(
    "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
  ),
  'copy_from_version_id?': type('string.uuid').describe(
    'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
  ),
})

export type DatasetItemBatch = typeof DatasetItemBatchSchema.infer

export const EvaluatorItemWriteSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: "'llm_judge' | 'code_metric'",
  config: JsonNodeWriteSchema,
})

export type EvaluatorItemWrite = typeof EvaluatorItemWriteSchema.infer

export const ExecutionPolicyWriteSchema = type({
  'runs_per_item?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  'pass_threshold?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
})

export type ExecutionPolicyWrite = typeof ExecutionPolicyWriteSchema.infer

export const DatasetItemWriteSchema = type({
  'id?': type('string.uuid').describe(
    'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
  ),
  'trace_id?': 'string.uuid',
  'span_id?': 'string.uuid',
  source: "'manual' | 'trace' | 'span' | 'sdk'",
  data: JsonNodeSchema,
  'description?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'evaluators?': type(EvaluatorItemWriteSchema).array(),
  'execution_policy?': ExecutionPolicyWriteSchema,
})

export type DatasetItemWrite = typeof DatasetItemWriteSchema.infer

export const DatasetItemBatchWriteSchema = type({
  'dataset_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .describe('If null, dataset_id must be provided'),
  'dataset_id?': type('string.uuid').describe('If null, dataset_name must be provided'),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
    ),
  'project_id?': type('string.uuid').describe(
    'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
  ),
  items: type(type(DatasetItemWriteSchema).array()).and(type('1 <= unknown[] <= 1000')),
  'batch_group_id?': type('string.uuid').describe(
    'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
  ),
  'copy_from_dataset_id?': type('string.uuid').describe(
    "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
  ),
  'copy_from_version_id?': type('string.uuid').describe(
    'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
  ),
})

export type DatasetItemBatchWrite = typeof DatasetItemBatchWriteSchema.infer

export const SpanEnrichmentOptionsSchema = type({
  'includeTags?': 'boolean',
  'includeFeedbackScores?': 'boolean',
  'includeComments?': 'boolean',
  'includeUsage?': 'boolean',
  'includeMetadata?': 'boolean',
}).describe('Options for enriching span data')

export type SpanEnrichmentOptions = typeof SpanEnrichmentOptionsSchema.infer

export const CreateDatasetItemsFromSpansRequestSchema = type({
  span_ids: type(
    type(type('string.uuid').describe('Set of span IDs to add to the dataset')).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Set of span IDs to add to the dataset'),
  enrichment_options: SpanEnrichmentOptionsSchema,
  'evaluators?': type(EvaluatorItemSchema)
    .array()
    .describe('Optional evaluators to apply to the created items'),
  'execution_policy?': ExecutionPolicySchema,
  'field_mappings?': type({
    '[string]': type('string').describe(
      "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
    ),
  }).describe(
    "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
  ),
})

export type CreateDatasetItemsFromSpansRequest =
  typeof CreateDatasetItemsFromSpansRequestSchema.infer

export const TraceEnrichmentOptionsSchema = type({
  'includeSpans?': 'boolean',
  'includeTags?': 'boolean',
  'includeFeedbackScores?': 'boolean',
  'includeComments?': 'boolean',
  'includeUsage?': 'boolean',
  'includeMetadata?': 'boolean',
}).describe('Options for enriching trace data')

export type TraceEnrichmentOptions = typeof TraceEnrichmentOptionsSchema.infer

export const CreateDatasetItemsFromTracesRequestSchema = type({
  trace_ids: type(
    type(type('string.uuid').describe('Set of trace IDs to add to the dataset')).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Set of trace IDs to add to the dataset'),
  enrichment_options: TraceEnrichmentOptionsSchema,
  'evaluators?': type(EvaluatorItemSchema)
    .array()
    .describe('Optional evaluators to apply to the created items'),
  'execution_policy?': ExecutionPolicySchema,
  'field_mappings?': type({
    '[string]': type('string').describe(
      "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
    ),
  }).describe(
    "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
  ),
})

export type CreateDatasetItemsFromTracesRequest =
  typeof CreateDatasetItemsFromTracesRequestSchema.infer

export const DatasetIdentifierSchema = type({
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_name?': 'string',
})

export type DatasetIdentifier = typeof DatasetIdentifierSchema.infer

export const DatasetItemsDeleteSchema = type({
  'item_ids?': type(
    type(
      type('string.uuid').describe(
        "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
    ),
  'dataset_id?': type('string.uuid').describe(
    "Dataset ID to scope the deletion. Required when using 'filters'. Mutually exclusive with 'item_ids'.",
  ),
  'filters?': type(DatasetItemFilterSchema)
    .array()
    .describe(
      "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
    ),
  'batch_group_id?': type('string.uuid').describe(
    'Optional batch group ID to group multiple delete operations into a single dataset version. If null, mutates the latest version instead of creating a new one.',
  ),
}).describe('Request to delete multiple dataset items')

export type DatasetItemsDelete = typeof DatasetItemsDeleteSchema.infer

export const DatasetExpansionResponseSchema = type({
  'generated_samples?': type(DatasetItemSchema)
    .array()
    .describe('List of generated synthetic dataset items'),
  'model?': type('string').describe('Model used for generation'),
  'total_generated?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of samples generated',
  ),
  'generation_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Generation timestamp'),
})

export type DatasetExpansionResponse = typeof DatasetExpansionResponseSchema.infer

export const DatasetExpansionSchema = type({
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The model to use for synthetic data generation'),
  'sample_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
  ).describe('Number of synthetic samples to generate'),
  'preserve_fields?': type(
    type('string').describe('Fields to preserve patterns from original data'),
  )
    .array()
    .describe('Fields to preserve patterns from original data'),
  'variation_instructions?': type('string').describe('Additional instructions for data variation'),
  'custom_prompt?': type('string').describe(
    'Custom prompt to use for generation instead of auto-generated one',
  ),
  'max_completion_tokens?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 100',
  ).describe(
    'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
  ),
})

export type DatasetExpansion = typeof DatasetExpansionSchema.infer

export const DatasetExpansionWriteSchema = type({
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The model to use for synthetic data generation'),
  'sample_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
  ).describe('Number of synthetic samples to generate'),
  'preserve_fields?': type(
    type('string').describe('Fields to preserve patterns from original data'),
  )
    .array()
    .describe('Fields to preserve patterns from original data'),
  'variation_instructions?': type('string').describe('Additional instructions for data variation'),
  'custom_prompt?': type('string').describe(
    'Custom prompt to use for generation instead of auto-generated one',
  ),
  'max_completion_tokens?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 100',
  ).describe(
    'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
  ),
})

export type DatasetExpansionWrite = typeof DatasetExpansionWriteSchema.infer

export const AssertionResultCompareSchema = type({
  'value?': 'string',
  'passed?': 'boolean',
  'reason?': 'string',
})

export type AssertionResultCompare = typeof AssertionResultCompareSchema.infer

export const ColumnCompareSchema = type({
  'name?': 'string',
  'types?': type("'string' | 'number' | 'object' | 'boolean' | 'array' | 'null'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'filter_field_prefix?': 'string',
  'filterField?': type('string').describe('The field to use for filtering'),
})

export type ColumnCompare = typeof ColumnCompareSchema.infer

export const CommentCompareSchema = type({
  'id?': 'string.uuid',
  text: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'source_queue_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
})

export type CommentCompare = typeof CommentCompareSchema.infer

export const JsonNodeCompareSchema = type({})

export type JsonNodeCompare = typeof JsonNodeCompareSchema.infer

export const EvaluatorItemCompareSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: "'llm_judge' | 'code_metric'",
  config: JsonNodeCompareSchema,
})

export type EvaluatorItemCompare = typeof EvaluatorItemCompareSchema.infer

export const ExecutionPolicyCompareSchema = type({
  'runs_per_item?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  'pass_threshold?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
})

export type ExecutionPolicyCompare = typeof ExecutionPolicyCompareSchema.infer

export const JsonListStringCompareSchema = type(type(type({})).or(type(type({})).array())).or(
  'string',
)

export type JsonListStringCompare = typeof JsonListStringCompareSchema.infer

export const ValueEntryCompareSchema = type({
  'value?': 'number',
  'reason?': 'string',
  'category_name?': 'string',
  'source?': "'ui' | 'sdk' | 'online_scoring'",
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'span_type?': 'string',
  'span_id?': 'string',
  'source_queue_id?': 'string',
  'author?': 'string',
})

export type ValueEntryCompare = typeof ValueEntryCompareSchema.infer

export const FeedbackScoreCompareSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'category_name?': 'string',
  value: 'number >= -1000000000 & number <= 1000000000',
  'reason?': 'string',
  source: "'ui' | 'sdk' | 'online_scoring'",
  'source_queue_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'value_by_author?': type({ '[string]': ValueEntryCompareSchema }),
})

export type FeedbackScoreCompare = typeof FeedbackScoreCompareSchema.infer

export const ExperimentItemCompareSchema = type({
  'id?': 'string.uuid',
  experiment_id: 'string.uuid',
  dataset_item_id: 'string.uuid',
  trace_id: 'string.uuid',
  'project_id?': 'string.uuid',
  'input?': JsonListStringCompareSchema,
  'output?': JsonListStringCompareSchema,
  'trace_metadata?': JsonListStringCompareSchema,
  'feedback_scores?': type(FeedbackScoreCompareSchema).array(),
  'comments?': type(CommentCompareSchema).array(),
  'total_estimated_cost?': 'number',
  'duration?': 'number',
  'usage?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'trace_visibility_mode?': "'default' | 'hidden'",
  'description?': 'string',
  'execution_policy?': ExecutionPolicyCompareSchema,
  'assertion_results?': type(AssertionResultCompareSchema).array(),
  'status?': "'passed' | 'failed'",
  'dataset_item_data?': JsonNodeSchema,
})

export type ExperimentItemCompare = typeof ExperimentItemCompareSchema.infer

export const ExperimentRunSummaryCompareSchema = type({
  'passed_runs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total_runs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': "'passed' | 'failed'",
})

export type ExperimentRunSummaryCompare = typeof ExperimentRunSummaryCompareSchema.infer

export const DatasetItemCompareSchema = type({
  'id?': type('string.uuid').describe(
    'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
  ),
  'dataset_item_id?': type('string.uuid').describe(
    "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
  ),
  'trace_id?': 'string.uuid',
  'span_id?': 'string.uuid',
  source: "'manual' | 'trace' | 'span' | 'sdk'",
  data: JsonNodeSchema,
  'description?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'evaluators?': type(EvaluatorItemCompareSchema).array(),
  'execution_policy?': ExecutionPolicyCompareSchema,
  'experiment_items?': type(ExperimentItemCompareSchema).array(),
  'run_summaries_by_experiment?': type({ '[string]': ExperimentRunSummaryCompareSchema }),
  'dataset_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
})

export type DatasetItemCompare = typeof DatasetItemCompareSchema.infer

export const DatasetItemPageCompareSchema = type({
  'content?': type(DatasetItemCompareSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'columns?': type(ColumnCompareSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'sortableBy?': 'string[]',
})

export type DatasetItemPageCompare = typeof DatasetItemPageCompareSchema.infer

export const DatasetVersionSummaryPublicSchema = type({
  'id?': type('string.uuid').describe('Unique identifier of the version'),
  'version_hash?': type('string').describe('Hash of the version content'),
  'version_name?': type('string').describe("Sequential version name formatted as 'v1', 'v2', etc."),
  'change_description?': type('string').describe('Description of changes in this version'),
  'tags?': type(type('string').describe('Tags associated with this version'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags associated with this version'),
}).describe('Summary of the latest dataset version')

export type DatasetVersionSummaryPublic = typeof DatasetVersionSummaryPublicSchema.infer

export const DatasetPublicSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'type?': "'dataset' | 'evaluation_suite'",
  'visibility?': "'private' | 'public'",
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'experiment_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dataset_items_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'optimization_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'most_recent_experiment_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_created_experiment_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'most_recent_optimization_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_created_optimization_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'unknown' | 'processing' | 'completed' | 'failed'",
  'latest_version?': DatasetVersionSummaryPublicSchema,
})

export type DatasetPublic = typeof DatasetPublicSchema.infer

export const DatasetPagePublicSchema = type({
  'content?': type(DatasetPublicSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sortableBy?': 'string[]',
})

export type DatasetPagePublic = typeof DatasetPagePublicSchema.infer

export const DatasetIdentifierPublicSchema = type({
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_name?': 'string',
})

export type DatasetIdentifierPublic = typeof DatasetIdentifierPublicSchema.infer

export const ProjectStatItemObjectPublicSchema = type({
  'name?': 'string',
  'type?': "'COUNT' | 'PERCENTAGE' | 'AVG'",
})

export type ProjectStatItemObjectPublic = typeof ProjectStatItemObjectPublicSchema.infer

export const AvgValueStatPublicSchema = type(ProjectStatItemObjectPublicSchema).and(
  type({ 'value?': 'number' }),
)

export type AvgValueStatPublic = typeof AvgValueStatPublicSchema.infer

export const CountValueStatPublicSchema = type(ProjectStatItemObjectPublicSchema).and(
  type({
    'value?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
)

export type CountValueStatPublic = typeof CountValueStatPublicSchema.infer

export const PercentageValuesPublicSchema = type({
  'p50?': 'number',
  'p90?': 'number',
  'p99?': 'number',
})

export type PercentageValuesPublic = typeof PercentageValuesPublicSchema.infer

export const PercentageValueStatPublicSchema = type(ProjectStatItemObjectPublicSchema).and(
  type({ 'value?': PercentageValuesPublicSchema }),
)

export type PercentageValueStatPublic = typeof PercentageValueStatPublicSchema.infer

export const ProjectStatsPublicSchema = type({
  'stats?': type(ProjectStatItemObjectPublicSchema).array(),
})

export type ProjectStatsPublic = typeof ProjectStatsPublicSchema.infer

export const DatasetExportJobPublicSchema = type({
  'id?': 'string.uuid',
  'dataset_id?': 'string.uuid',
  'dataset_name?': 'string',
  'status?': "'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'",
  'file_path?': 'string',
  'error_message?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'viewed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
})

export type DatasetExportJobPublic = typeof DatasetExportJobPublicSchema.infer

export const ExperimentItemPublicSchema = type({
  'id?': 'string.uuid',
  experiment_id: 'string.uuid',
  dataset_item_id: 'string.uuid',
  trace_id: 'string.uuid',
  'project_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'trace_visibility_mode?': "'default' | 'hidden'",
})

export type ExperimentItemPublic = typeof ExperimentItemPublicSchema.infer

export const ExperimentRunSummaryPublicSchema = type({
  'passed_runs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total_runs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': "'passed' | 'failed'",
})

export type ExperimentRunSummaryPublic = typeof ExperimentRunSummaryPublicSchema.infer

export const DatasetItemPublicSchema = type({
  'id?': type('string.uuid').describe(
    'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
  ),
  'dataset_item_id?': type('string.uuid').describe(
    "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
  ),
  'trace_id?': 'string.uuid',
  'span_id?': 'string.uuid',
  source: "'manual' | 'trace' | 'span' | 'sdk'",
  data: JsonNodeSchema,
  'description?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'evaluators?': type(EvaluatorItemPublicSchema).array(),
  'execution_policy?': ExecutionPolicyPublicSchema,
  'experiment_items?': type(ExperimentItemPublicSchema).array(),
  'run_summaries_by_experiment?': type({ '[string]': ExperimentRunSummaryPublicSchema }),
  'dataset_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
})

export type DatasetItemPublic = typeof DatasetItemPublicSchema.infer

export const ColumnPublicSchema = type({
  'name?': 'string',
  'types?': type("'string' | 'number' | 'object' | 'boolean' | 'array' | 'null'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'filter_field_prefix?': 'string',
  'filterField?': type('string').describe('The field to use for filtering'),
})

export type ColumnPublic = typeof ColumnPublicSchema.infer

export const DatasetItemPagePublicSchema = type({
  'content?': type(DatasetItemPublicSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'columns?': type(ColumnPublicSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'sortableBy?': 'string[]',
})

export type DatasetItemPagePublic = typeof DatasetItemPagePublicSchema.infer

export const ColumnSchema = type({
  'name?': 'string',
  'types?': type("'string' | 'number' | 'object' | 'boolean' | 'array' | 'null'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'filter_field_prefix?': 'string',
  'filterField?': type('string').describe('The field to use for filtering'),
})

export type Column = typeof ColumnSchema.infer

export const PageColumnsSchema = type({ 'columns?': type(ColumnSchema).array() })

export type PageColumns = typeof PageColumnsSchema.infer

export const ChunkedOutputJsonNodeSchema = type({
  'type?': type({ 'typeName?': 'string' }),
  'closed?': 'boolean',
})

export type ChunkedOutputJsonNode = typeof ChunkedOutputJsonNodeSchema.infer

export const DatasetExperimentItemStreamRequestSchema = type({
  'dataset_id?': type('string.uuid').describe('Dataset ID. Set this or dataset_name'),
  'dataset_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .describe('Dataset name. Set this or dataset_id'),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .describe('Project of the dataset, used with dataset_name'),
  'dataset_versions?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 20'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
    ),
  'filters?': type('string').describe(
    'JSON array of dataset item filters, evaluated against the newest version of each item that the experiments reference',
  ),
  'limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2000',
  ).describe('Maximum number of experiment items to return'),
  'last_retrieved_experiment_id?': type('string.uuid').describe(
    'Optional hint: experiment_id of the last experiment item received. Used only if that item was deleted, to resume from the start of its experiment instead of from the start of the stream. Requires last_retrieved_id',
  ),
  'last_retrieved_id?': type('string.uuid').describe('id of the last experiment item received'),
  'truncate?': type('boolean').describe(
    'Truncate image included in either input, output or metadata',
  ),
})

export type DatasetExperimentItemStreamRequest =
  typeof DatasetExperimentItemStreamRequestSchema.infer

export const DatasetItemStreamRequestSchema = type({
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'last_retrieved_id?': 'string.uuid',
  'steam_limit?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2000',
  'dataset_version?': 'string',
  'project_name?': 'string',
  'filters?': 'string',
})

export type DatasetItemStreamRequest = typeof DatasetItemStreamRequestSchema.infer

export const DatasetUpdateSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'visibility?': "'private' | 'public'",
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type DatasetUpdate = typeof DatasetUpdateSchema.infer

export const DatasetVersionDiffStatsSchema = type({
  'itemsAdded?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'itemsModified?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'itemsDeleted?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'itemsUnchanged?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetVersionDiffStats = typeof DatasetVersionDiffStatsSchema.infer

export const DatasetVersionDiffSchema = type({
  'from_version?': 'string',
  'to_version?': 'string',
  'statistics?': DatasetVersionDiffStatsSchema,
})

export type DatasetVersionDiff = typeof DatasetVersionDiffSchema.infer

export const DatasetVersionTagSchema = type({
  tag: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
})

export type DatasetVersionTag = typeof DatasetVersionTagSchema.infer

export const DatasetVersionPagePublicSchema = type({
  'content?': type(DatasetVersionPublicSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type DatasetVersionPagePublic = typeof DatasetVersionPagePublicSchema.infer

export const DatasetVersionRestorePublicSchema = type({
  version_ref: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Version hash or tag to restore from'),
})

export type DatasetVersionRestorePublic = typeof DatasetVersionRestorePublicSchema.infer

export const DatasetVersionRetrieveRequestPublicSchema = type({
  version_name: type('string')
    .and(/^v\d+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Version name in format 'vN' (e.g., 'v1', 'v373')"),
})

export type DatasetVersionRetrieveRequestPublic =
  typeof DatasetVersionRetrieveRequestPublicSchema.infer

export const DatasetVersionUpdatePublicSchema = type({
  'change_description?': type('string').describe('Optional description of changes in this version'),
  'tags_to_add?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Optional list of tags to add to this version'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 100'))
    .describe('Optional list of tags to add to this version'),
})

export type DatasetVersionUpdatePublic = typeof DatasetVersionUpdatePublicSchema.infer

export const EnvironmentSchema = type({
  'id?': 'string.uuid',
  name: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  'color?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type Environment = typeof EnvironmentSchema.infer

export const EnvironmentWriteSchema = type({
  'id?': 'string.uuid',
  name: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  'color?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type EnvironmentWrite = typeof EnvironmentWriteSchema.infer

export const EnvironmentPublicSchema = type({
  'id?': 'string.uuid',
  name: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  'color?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type EnvironmentPublic = typeof EnvironmentPublicSchema.infer

export const EnvironmentPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(EnvironmentPublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type EnvironmentPagePublic = typeof EnvironmentPagePublicSchema.infer

export const EnvironmentUpdateSchema = type({
  'name?': type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  'color?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type EnvironmentUpdate = typeof EnvironmentUpdateSchema.infer

export const ExperimentScoreSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'number',
})

export type ExperimentScore = typeof ExperimentScoreSchema.infer

export const ExperimentUpdateSchema = type({
  'name?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'metadata?': JsonNodeSchema,
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags'),
  'tags_to_add?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags to add'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags to add'),
  'tags_to_remove?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags to remove'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags to remove'),
  'type?': "'regular' | 'trial' | 'mini-batch' | 'mutation'",
  'status?': type("'running' | 'completed' | 'cancelled' | 'failed'").describe(
    'The status of the experiment',
  ),
  'experiment_scores?': type(ExperimentScoreSchema).array(),
})

export type ExperimentUpdate = typeof ExperimentUpdateSchema.infer

export const ExperimentBatchUpdateSchema = type({
  ids: type(
    type(type('string.uuid').describe('List of experiment IDs to update (max 1000)')).array(),
  )
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of experiment IDs to update (max 1000)'),
  update: ExperimentUpdateSchema,
  'merge_tags?': type('boolean').describe(
    'If true, merge tags with existing tags instead of replacing them. Default: false',
  ),
}).describe('Request to batch update multiple experiments')

export type ExperimentBatchUpdate = typeof ExperimentBatchUpdateSchema.infer

export const IdsHolderSchema = type({
  ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type IdsHolder = typeof IdsHolderSchema.infer

export const AssertionScoreAverageSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'number',
}).describe(
  'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
)

export type AssertionScoreAverage = typeof AssertionScoreAverageSchema.infer

export const PercentageValuesSchema = type({ 'p50?': 'number', 'p90?': 'number', 'p99?': 'number' })

export type PercentageValues = typeof PercentageValuesSchema.infer

export const PromptVersionLinkSchema = type({
  id: 'string.uuid',
  'commit?': 'string',
  'version_number?': type('string').describe(
    'sequential version number in the format v<N>; null for masks',
  ),
  'prompt_id?': 'string.uuid',
  'prompt_name?': 'string',
})

export type PromptVersionLink = typeof PromptVersionLinkSchema.infer

export const ExperimentSchema = type({
  'id?': 'string.uuid',
  dataset_name: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'dataset_id?': 'string.uuid',
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    ),
  'name?': 'string',
  'metadata?': JsonListStringSchema,
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'type?': "'regular' | 'trial' | 'mini-batch' | 'mutation'",
  'evaluation_method?': "'dataset' | 'evaluation_suite'",
  'optimization_id?': 'string.uuid',
  'feedback_scores?': type(FeedbackScoreAverageSchema).array(),
  'comments?': type(CommentSchema).array(),
  'trace_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dataset_item_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration?': PercentageValuesSchema,
  'total_estimated_cost?': 'number',
  'total_estimated_cost_avg?': 'number',
  'usage?': type({ '[string]': 'number' }),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'status?': "'running' | 'completed' | 'cancelled' | 'failed'",
  'finished_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the run stopped producing items. Unset while it may still produce more, whatever its status',
  ),
  'experiment_scores?': type(ExperimentScoreSchema).array(),
  'prompt_version?': PromptVersionLinkSchema,
  'prompt_versions?': type(PromptVersionLinkSchema).array(),
  'dataset_version_id?': type('string.uuid').describe(
    'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
  ),
  'dataset_version_summary?': DatasetVersionSummarySchema,
  'pass_rate?': type('number').describe(
    'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
  ),
  'passed_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of items that passed for test suite experiments. Null for regular experiments.',
    ),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of items for test suite experiments. Null for regular experiments.'),
  'assertion_scores?': type(AssertionScoreAverageSchema)
    .array()
    .describe(
      'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
    ),
})

export type Experiment = typeof ExperimentSchema.infer

export const ExperimentScoreWriteSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'number',
})

export type ExperimentScoreWrite = typeof ExperimentScoreWriteSchema.infer

export const JsonListStringWriteSchema = type(type(type({})).or(type(type({})).array())).or(
  'string',
)

export type JsonListStringWrite = typeof JsonListStringWriteSchema.infer

export const PromptVersionLinkWriteSchema = type({ id: 'string.uuid' })

export type PromptVersionLinkWrite = typeof PromptVersionLinkWriteSchema.infer

export const ExperimentWriteSchema = type({
  'id?': 'string.uuid',
  dataset_name: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    ),
  'name?': 'string',
  'metadata?': JsonListStringWriteSchema,
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'type?': "'regular' | 'trial' | 'mini-batch' | 'mutation'",
  'evaluation_method?': "'dataset' | 'evaluation_suite'",
  'optimization_id?': 'string.uuid',
  'status?': "'running' | 'completed' | 'cancelled' | 'failed'",
  'experiment_scores?': type(ExperimentScoreWriteSchema).array(),
  'prompt_version?': PromptVersionLinkWriteSchema,
  'prompt_versions?': type(PromptVersionLinkWriteSchema).array(),
  'dataset_version_id?': type('string.uuid').describe(
    'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
  ),
})

export type ExperimentWrite = typeof ExperimentWriteSchema.infer

export const ExperimentItemsBatchSchema = type({
  experiment_items: type(type(ExperimentItemSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ExperimentItemsBatch = typeof ExperimentItemsBatchSchema.infer

export const ExperimentItemsDeleteSchema = type({
  ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ExperimentItemsDelete = typeof ExperimentItemsDeleteSchema.infer

export const DeleteIdsHolderSchema = type({
  ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type DeleteIdsHolder = typeof DeleteIdsHolderSchema.infer

export const ExperimentInfoSchema = type({
  'experiment_id?': 'string.uuid',
  'prompt_index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total_items?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ExperimentInfo = typeof ExperimentInfoSchema.infer

export const ExperimentExecutionResponseSchema = type({
  'experiments?': type(ExperimentInfoSchema).array(),
  'total_items?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ExperimentExecutionResponse = typeof ExperimentExecutionResponseSchema.infer

export const PromptVariantSchema = type({
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  messages: type(type(MessageSchema).array()).and(type('unknown[] >= 1')),
  'configs?': type({ '[string]': JsonNodeSchema }),
  'prompt_versions?': type(PromptVersionLinkSchema).array(),
  'experiment_name?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
})

export type PromptVariant = typeof PromptVariantSchema.infer

export const ExperimentExecutionRequestSchema = type({
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'dataset_version_id?': 'string.uuid',
  prompts: type(type(PromptVariantSchema).array()).and(type('unknown[] >= 1')),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'project_id?': 'string.uuid',
  dataset_id: 'string.uuid',
  'version_hash?': 'string',
  'prompt_versions?': type(PromptVersionLinkSchema).array(),
  'selected_rule_ids?': 'string.uuid[]',
  'filters?': 'string',
})

export type ExperimentExecutionRequest = typeof ExperimentExecutionRequestSchema.infer

export const AnnotationQueueReferenceSchema = type({
  id: type('string.uuid').describe('Annotation queue ID'),
  name: type('string').describe('Annotation queue name'),
}).describe('Annotation queue reference with ID and name')

export type AnnotationQueueReference = typeof AnnotationQueueReferenceSchema.infer

export const CheckSchema = type({
  'name?': "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  'result?': "'passed' | 'failed'",
})

export type Check = typeof CheckSchema.infer

export const ErrorInfoSchema = type({
  exception_type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'message?': 'string',
  traceback: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ErrorInfo = typeof ErrorInfoSchema.infer

export const GuardrailsValidationSchema = type({
  'span_id?': 'string.uuid',
  'checks?': type(CheckSchema).array(),
})

export type GuardrailsValidation = typeof GuardrailsValidationSchema.infer

export const ExperimentItemReferenceSchema = type({
  id: type('string.uuid').describe('Experiment ID'),
  name: type('string').describe('Experiment name'),
  dataset_id: type('string.uuid').describe('Dataset ID'),
  dataset_item_id: type('string.uuid').describe('Dataset Item ID'),
}).describe('Experiment reference with ID, name, dataset ID, and dataset item ID')

export type ExperimentItemReference = typeof ExperimentItemReferenceSchema.infer

export const TraceSchema = type({
  'id?': 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'project_id?': 'string.uuid',
  'name?': 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringSchema,
  'output?': JsonListStringSchema,
  'metadata?': JsonListStringSchema,
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'error_info?': ErrorInfoSchema,
  'usage?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'feedback_scores?': type(FeedbackScoreSchema).array(),
  'span_feedback_scores?': type(FeedbackScoreSchema)
    .array()
    .describe('Aggregated feedback scores from all spans in this trace, averaged by score name'),
  'comments?': type(CommentSchema).array(),
  'guardrails_validations?': type(GuardrailsValidationSchema).array(),
  'total_estimated_cost?': 'number',
  'span_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'duration?': type('number').describe(
    'Duration in milliseconds as a decimal number to support sub-millisecond precision',
  ),
  'ttft?': type('number').describe('Time to first token in milliseconds'),
  'thread_id?': 'string',
  'visibility_mode?': "'default' | 'hidden'",
  'llm_span_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'has_tool_spans?': 'boolean',
  'providers?': type(
    type('string').describe(
      'List of unique provider names from all spans in this trace, sorted alphabetically',
    ),
  )
    .array()
    .describe('List of unique provider names from all spans in this trace, sorted alphabetically'),
  'experiment?': ExperimentItemReferenceSchema,
  'annotation_queues?': type(AnnotationQueueReferenceSchema)
    .array()
    .describe('Annotation queues this trace is currently an item of'),
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type Trace = typeof TraceSchema.infer

export const SpanSchema = type({
  'id?': 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'project_id?': 'string.uuid',
  'trace_id?': 'string.uuid',
  'parent_span_id?': 'string.uuid',
  'name?': 'string',
  'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringSchema,
  'output?': JsonListStringSchema,
  'metadata?': JsonListStringSchema,
  'model?': 'string',
  'provider?': 'string',
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'usage?': type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  'error_info?': ErrorInfoSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'feedback_scores?': type(FeedbackScoreSchema).array(),
  'comments?': type(CommentSchema).array(),
  'total_estimated_cost?': 'number >= 0',
  'total_estimated_cost_version?': 'string',
  'duration?': type('number').describe(
    'Duration in milliseconds as a decimal number to support sub-millisecond precision',
  ),
  'ttft?': type('number').describe('Time to first token in milliseconds'),
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type Span = typeof SpanSchema.infer

export const ExperimentItemBulkRecordSchema = type({
  dataset_item_id: 'string.uuid',
  'evaluate_task_result?': JsonListStringSchema,
  'trace?': TraceSchema,
  'spans?': type(type(SpanSchema).array()).and(type('0 <= unknown[] <= 100')),
  'feedback_scores?': type(type(FeedbackScoreSchema).array()).and(type('0 <= unknown[] <= 100')),
})

export type ExperimentItemBulkRecord = typeof ExperimentItemBulkRecordSchema.infer

export const ExperimentItemBulkUploadSchema = type({
  experiment_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'experiment_id?': type('string.uuid').describe(
    "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
    ),
  items: type(type(ExperimentItemBulkRecordSchema).array()).and(type('1 <= unknown[] <= 1000')),
})

export type ExperimentItemBulkUpload = typeof ExperimentItemBulkUploadSchema.infer

export const ErrorInfoExperimentItemBulkWriteViewSchema = type({
  exception_type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'message?': 'string',
  traceback: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ErrorInfoExperimentItemBulkWriteView =
  typeof ErrorInfoExperimentItemBulkWriteViewSchema.infer

export const JsonListStringExperimentItemBulkWriteViewSchema = type(
  type(type({})).or(type(type({})).array()),
).or('string')

export type JsonListStringExperimentItemBulkWriteView =
  typeof JsonListStringExperimentItemBulkWriteViewSchema.infer

export const TraceExperimentItemBulkWriteViewSchema = type({
  'id?': 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'name?': 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringExperimentItemBulkWriteViewSchema,
  'output?': JsonListStringExperimentItemBulkWriteViewSchema,
  'metadata?': JsonListStringExperimentItemBulkWriteViewSchema,
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'error_info?': ErrorInfoExperimentItemBulkWriteViewSchema,
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ttft?': type('number').describe('Time to first token in milliseconds'),
  'thread_id?': 'string',
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
}).describe('Please provide either none, only one of evaluate_task_result or trace, but never both')

export type TraceExperimentItemBulkWriteView = typeof TraceExperimentItemBulkWriteViewSchema.infer

export const SpanExperimentItemBulkWriteViewSchema = type({
  'id?': 'string.uuid',
  'parent_span_id?': 'string.uuid',
  'name?': 'string',
  'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringExperimentItemBulkWriteViewSchema,
  'output?': JsonListStringExperimentItemBulkWriteViewSchema,
  'metadata?': JsonListStringExperimentItemBulkWriteViewSchema,
  'model?': 'string',
  'provider?': 'string',
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'usage?': type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  'error_info?': ErrorInfoExperimentItemBulkWriteViewSchema,
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'total_estimated_cost?': 'number >= 0',
  'total_estimated_cost_version?': 'string',
  'ttft?': type('number').describe('Time to first token in milliseconds'),
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type SpanExperimentItemBulkWriteView = typeof SpanExperimentItemBulkWriteViewSchema.infer

export const ValueEntryExperimentItemBulkWriteViewSchema = type({
  'value?': 'number',
  'reason?': 'string',
  'category_name?': 'string',
  'source?': "'ui' | 'sdk' | 'online_scoring'",
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'span_type?': 'string',
  'span_id?': 'string',
  'source_queue_id?': 'string',
  'author?': 'string',
})

export type ValueEntryExperimentItemBulkWriteView =
  typeof ValueEntryExperimentItemBulkWriteViewSchema.infer

export const FeedbackScoreExperimentItemBulkWriteViewSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'category_name?': 'string',
  value: 'number >= -1000000000 & number <= 1000000000',
  'reason?': 'string',
  source: "'ui' | 'sdk' | 'online_scoring'",
  'source_queue_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'value_by_author?': type({ '[string]': ValueEntryExperimentItemBulkWriteViewSchema }),
})

export type FeedbackScoreExperimentItemBulkWriteView =
  typeof FeedbackScoreExperimentItemBulkWriteViewSchema.infer

export const ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema = type({
  dataset_item_id: 'string.uuid',
  'evaluate_task_result?': JsonListStringExperimentItemBulkWriteViewSchema,
  'trace?': TraceExperimentItemBulkWriteViewSchema,
  'spans?': type(type(SpanExperimentItemBulkWriteViewSchema).array()).and(
    type('0 <= unknown[] <= 100'),
  ),
  'feedback_scores?': type(type(FeedbackScoreExperimentItemBulkWriteViewSchema).array()).and(
    type('0 <= unknown[] <= 100'),
  ),
})

export type ExperimentItemBulkRecordExperimentItemBulkWriteView =
  typeof ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema.infer

export const ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema = type({
  experiment_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'experiment_id?': type('string.uuid').describe(
    "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
    ),
  items: type(type(ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema).array()).and(
    type('1 <= unknown[] <= 1000'),
  ),
})

export type ExperimentItemBulkUploadExperimentItemBulkWriteView =
  typeof ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema.infer

export const AssertionScoreAveragePublicSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'number',
}).describe(
  'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
)

export type AssertionScoreAveragePublic = typeof AssertionScoreAveragePublicSchema.infer

export const CommentPublicSchema = type({
  'id?': 'string.uuid',
  text: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'source_queue_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
})

export type CommentPublic = typeof CommentPublicSchema.infer

export const JsonListStringPublicSchema = type(type(type({})).or(type(type({})).array())).or(
  'string',
)

export type JsonListStringPublic = typeof JsonListStringPublicSchema.infer

export const ExperimentScorePublicSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'number',
})

export type ExperimentScorePublic = typeof ExperimentScorePublicSchema.infer

export const PromptVersionLinkPublicSchema = type({
  'prompt_version_id?': 'string.uuid',
  'commit?': 'string',
  'prompt_id?': 'string.uuid',
  'prompt_name?': 'string',
})

export type PromptVersionLinkPublic = typeof PromptVersionLinkPublicSchema.infer

export const ExperimentPublicSchema = type({
  'id?': 'string.uuid',
  dataset_name: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'dataset_id?': 'string.uuid',
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    ),
  'name?': 'string',
  'metadata?': JsonListStringPublicSchema,
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'type?': "'regular' | 'trial' | 'mini-batch' | 'mutation'",
  'evaluation_method?': "'dataset' | 'evaluation_suite'",
  'optimization_id?': 'string.uuid',
  'feedback_scores?': type(FeedbackScoreAveragePublicSchema).array(),
  'comments?': type(CommentPublicSchema).array(),
  'trace_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dataset_item_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration?': PercentageValuesPublicSchema,
  'total_estimated_cost?': 'number',
  'total_estimated_cost_avg?': 'number',
  'usage?': type({ '[string]': 'number' }),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'status?': "'running' | 'completed' | 'cancelled' | 'failed'",
  'finished_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the run stopped producing items. Unset while it may still produce more, whatever its status',
  ),
  'experiment_scores?': type(ExperimentScorePublicSchema).array(),
  'prompt_version?': PromptVersionLinkPublicSchema,
  'prompt_versions?': type(PromptVersionLinkPublicSchema).array(),
  'dataset_version_id?': type('string.uuid').describe(
    'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
  ),
  'dataset_version_summary?': DatasetVersionSummaryPublicSchema,
  'pass_rate?': type('number').describe(
    'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
  ),
  'passed_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of items that passed for test suite experiments. Null for regular experiments.',
    ),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of items for test suite experiments. Null for regular experiments.'),
  'assertion_scores?': type(AssertionScoreAveragePublicSchema)
    .array()
    .describe(
      'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
    ),
})

export type ExperimentPublic = typeof ExperimentPublicSchema.infer

export const ExperimentPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(ExperimentPublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type ExperimentPagePublic = typeof ExperimentPagePublicSchema.infer

export const ScoreNamePublicSchema = type({ 'name?': 'string', 'type?': 'string' })

export type ScoreNamePublic = typeof ScoreNamePublicSchema.infer

export const FeedbackScoreNamesPublicSchema = type({
  'scores?': type(ScoreNamePublicSchema).array(),
})

export type FeedbackScoreNamesPublic = typeof FeedbackScoreNamesPublicSchema.infer

export const GroupContentSchema = type({ 'label?': 'string' })

export type GroupContent = typeof GroupContentSchema.infer

export const GroupDetailSchema = type({ 'group_sorting?': 'string[]' })

export type GroupDetail = typeof GroupDetailSchema.infer

export const GroupDetailsSchema = type({ 'groups_details?': type(GroupDetailSchema).array() })

export type GroupDetails = typeof GroupDetailsSchema.infer

export const ExperimentGroupResponseSchema = type({
  'content?': type({ '[string]': GroupContentSchema }),
  'details?': GroupDetailsSchema,
})

export type ExperimentGroupResponse = typeof ExperimentGroupResponseSchema.infer

export const AggregationDataSchema = type({
  'experiment_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'trace_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_estimated_cost?': 'number',
  'total_estimated_cost_avg?': 'number',
  'duration?': PercentageValuesSchema,
  'feedback_scores?': type(FeedbackScoreAverageSchema).array(),
  'experiment_scores?': type(FeedbackScoreAverageSchema).array(),
  'pass_rate_avg?': 'number',
  'passed_count_sum?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_count_sum?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AggregationData = typeof AggregationDataSchema.infer

export const GroupContentWithAggregationsSchema = type({
  'label?': 'string',
  'aggregations?': AggregationDataSchema,
})

export type GroupContentWithAggregations = typeof GroupContentWithAggregationsSchema.infer

export const ExperimentGroupAggregationsResponseSchema = type({
  'content?': type({ '[string]': GroupContentWithAggregationsSchema }),
})

export type ExperimentGroupAggregationsResponse =
  typeof ExperimentGroupAggregationsResponseSchema.infer

export const ExperimentItemStreamRequestSchema = type({
  experiment_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'limit?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2000',
  'last_retrieved_id?': 'string.uuid',
  'truncate?': type('boolean').describe(
    'Truncate image included in either input, output or metadata',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type ExperimentItemStreamRequest = typeof ExperimentItemStreamRequestSchema.infer

export const ChunkedOutputJsonNodePublicSchema = type({
  'type?': type({ 'typeName?': 'string' }),
  'closed?': 'boolean',
})

export type ChunkedOutputJsonNodePublic = typeof ChunkedOutputJsonNodePublicSchema.infer

export const ExperimentStreamRequestPublicSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'limit?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2000',
  'last_retrieved_id?': 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type ExperimentStreamRequestPublic = typeof ExperimentStreamRequestPublicSchema.infer

export const FeedbackSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional description for the feedback definition'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdBy?': 'string',
  'lastUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUpdatedBy?': 'string',
  type: "'numerical' | 'categorical' | 'boolean'",
})

export type Feedback = typeof FeedbackSchema.infer

export const BooleanFeedbackDetailSchema = type({
  trueLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for true/1 value'),
  falseLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for false/0 value'),
})

export type BooleanFeedbackDetail = typeof BooleanFeedbackDetailSchema.infer

export const BooleanFeedbackDefinitionSchema = type(FeedbackSchema).and(
  type({
    'details?': BooleanFeedbackDetailSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'created_by?': 'string',
    'last_updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_updated_by?': 'string',
  }),
)

export type BooleanFeedbackDefinition = typeof BooleanFeedbackDefinitionSchema.infer

export const CategoricalFeedbackDetailSchema = type({ categories: type({ '[string]': 'number' }) })

export type CategoricalFeedbackDetail = typeof CategoricalFeedbackDetailSchema.infer

export const CategoricalFeedbackDefinitionSchema = type(FeedbackSchema).and(
  type({
    'details?': CategoricalFeedbackDetailSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'created_by?': 'string',
    'last_updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_updated_by?': 'string',
  }),
)

export type CategoricalFeedbackDefinition = typeof CategoricalFeedbackDefinitionSchema.infer

export const NumericalFeedbackDetailSchema = type({ max: 'number', min: 'number' })

export type NumericalFeedbackDetail = typeof NumericalFeedbackDetailSchema.infer

export const NumericalFeedbackDefinitionSchema = type(FeedbackSchema).and(
  type({
    'details?': NumericalFeedbackDetailSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'created_by?': 'string',
    'last_updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_updated_by?': 'string',
  }),
)

export type NumericalFeedbackDefinition = typeof NumericalFeedbackDefinitionSchema.infer

export const FeedbackCreateSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional description for the feedback definition'),
  type: "'numerical' | 'categorical' | 'boolean'",
})

export type FeedbackCreate = typeof FeedbackCreateSchema.infer

export const BooleanFeedbackDetailCreateSchema = type({
  trueLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for true/1 value'),
  falseLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for false/0 value'),
})

export type BooleanFeedbackDetailCreate = typeof BooleanFeedbackDetailCreateSchema.infer

export const BooleanFeedbackDefinitionCreateSchema = type(FeedbackCreateSchema).and(
  type({ 'details?': BooleanFeedbackDetailCreateSchema }),
)

export type BooleanFeedbackDefinitionCreate = typeof BooleanFeedbackDefinitionCreateSchema.infer

export const CategoricalFeedbackDetailCreateSchema = type({
  categories: type({ '[string]': 'number' }),
})

export type CategoricalFeedbackDetailCreate = typeof CategoricalFeedbackDetailCreateSchema.infer

export const CategoricalFeedbackDefinitionCreateSchema = type(FeedbackCreateSchema).and(
  type({ 'details?': CategoricalFeedbackDetailCreateSchema }),
)

export type CategoricalFeedbackDefinitionCreate =
  typeof CategoricalFeedbackDefinitionCreateSchema.infer

export const NumericalFeedbackDetailCreateSchema = type({ max: 'number', min: 'number' })

export type NumericalFeedbackDetailCreate = typeof NumericalFeedbackDetailCreateSchema.infer

export const NumericalFeedbackDefinitionCreateSchema = type(FeedbackCreateSchema).and(
  type({ 'details?': NumericalFeedbackDetailCreateSchema }),
)

export type NumericalFeedbackDefinitionCreate = typeof NumericalFeedbackDefinitionCreateSchema.infer

export const FeedbackPublicSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional description for the feedback definition'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdBy?': 'string',
  'lastUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUpdatedBy?': 'string',
  type: "'numerical' | 'categorical' | 'boolean'",
})

export type FeedbackPublic = typeof FeedbackPublicSchema.infer

export const BooleanFeedbackDetailPublicSchema = type({
  trueLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for true/1 value'),
  falseLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for false/0 value'),
})

export type BooleanFeedbackDetailPublic = typeof BooleanFeedbackDetailPublicSchema.infer

export const BooleanFeedbackDefinitionPublicSchema = type(FeedbackPublicSchema).and(
  type({
    'details?': BooleanFeedbackDetailPublicSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'created_by?': 'string',
    'last_updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_updated_by?': 'string',
  }),
)

export type BooleanFeedbackDefinitionPublic = typeof BooleanFeedbackDefinitionPublicSchema.infer

export const CategoricalFeedbackDetailPublicSchema = type({
  categories: type({ '[string]': 'number' }),
})

export type CategoricalFeedbackDetailPublic = typeof CategoricalFeedbackDetailPublicSchema.infer

export const CategoricalFeedbackDefinitionPublicSchema = type(FeedbackPublicSchema).and(
  type({
    'details?': CategoricalFeedbackDetailPublicSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'created_by?': 'string',
    'last_updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_updated_by?': 'string',
  }),
)

export type CategoricalFeedbackDefinitionPublic =
  typeof CategoricalFeedbackDefinitionPublicSchema.infer

export const FeedbackObjectPublicSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional description for the feedback definition'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdBy?': 'string',
  'lastUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUpdatedBy?': 'string',
  type: "'numerical' | 'categorical' | 'boolean'",
})

export type FeedbackObjectPublic = typeof FeedbackObjectPublicSchema.infer

export const FeedbackDefinitionPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(FeedbackObjectPublicSchema).array(),
})

export type FeedbackDefinitionPagePublic = typeof FeedbackDefinitionPagePublicSchema.infer

export const NumericalFeedbackDetailPublicSchema = type({ max: 'number', min: 'number' })

export type NumericalFeedbackDetailPublic = typeof NumericalFeedbackDetailPublicSchema.infer

export const NumericalFeedbackDefinitionPublicSchema = type(FeedbackPublicSchema).and(
  type({
    'details?': NumericalFeedbackDetailPublicSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'created_by?': 'string',
    'last_updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_updated_by?': 'string',
  }),
)

export type NumericalFeedbackDefinitionPublic = typeof NumericalFeedbackDefinitionPublicSchema.infer

export const FeedbackUpdateSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional description for the feedback definition'),
  type: "'numerical' | 'categorical' | 'boolean'",
})

export type FeedbackUpdate = typeof FeedbackUpdateSchema.infer

export const BooleanFeedbackDetailUpdateSchema = type({
  trueLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for true/1 value'),
  falseLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for false/0 value'),
})

export type BooleanFeedbackDetailUpdate = typeof BooleanFeedbackDetailUpdateSchema.infer

export const BooleanFeedbackDefinitionUpdateSchema = type(FeedbackUpdateSchema).and(
  type({ 'details?': BooleanFeedbackDetailUpdateSchema }),
)

export type BooleanFeedbackDefinitionUpdate = typeof BooleanFeedbackDefinitionUpdateSchema.infer

export const CategoricalFeedbackDetailUpdateSchema = type({
  categories: type({ '[string]': 'number' }),
})

export type CategoricalFeedbackDetailUpdate = typeof CategoricalFeedbackDetailUpdateSchema.infer

export const CategoricalFeedbackDefinitionUpdateSchema = type(FeedbackUpdateSchema).and(
  type({ 'details?': CategoricalFeedbackDetailUpdateSchema }),
)

export type CategoricalFeedbackDefinitionUpdate =
  typeof CategoricalFeedbackDefinitionUpdateSchema.infer

export const NumericalFeedbackDetailUpdateSchema = type({ max: 'number', min: 'number' })

export type NumericalFeedbackDetailUpdate = typeof NumericalFeedbackDetailUpdateSchema.infer

export const NumericalFeedbackDefinitionUpdateSchema = type(FeedbackUpdateSchema).and(
  type({ 'details?': NumericalFeedbackDetailUpdateSchema }),
)

export type NumericalFeedbackDefinitionUpdate = typeof NumericalFeedbackDefinitionUpdateSchema.infer

export const GuardrailModelConfigSchema = type({
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The shape of this config, which the server sets',
  ),
  prompt: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
    ),
}).describe(
  'A new config, replacing the current one whole; it applies from the next check, with no retrain',
)

export type GuardrailModelConfig = typeof GuardrailModelConfigSchema.infer

export const GuardrailTrainingRunSchema = type({
  id: 'string.uuid',
  model_id: 'string.uuid',
  status: "'queued' | 'running' | 'completed' | 'failed' | 'cancelled'",
  'status_message?': type('string').describe(
    'Why the run ended failed or cancelled; null otherwise',
  ),
  attempt: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Which attempt of one training the run is, 1 for the first',
  ),
  'finished_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run reached completed, failed or cancelled; null while it is in flight'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string',
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated_by: 'string',
})

export type GuardrailTrainingRun = typeof GuardrailTrainingRunSchema.infer

export const GuardrailModelSchema = type({
  id: 'string.uuid',
  name: type('string').describe('Unique in the workspace, ignoring case; never changes'),
  'description?': type('string').describe(
    'A note for people on what the model is for; the classifier never sees it',
  ),
  config: GuardrailModelConfigSchema,
  'serving_run?': GuardrailTrainingRunSchema,
  'latest_run?': GuardrailTrainingRunSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string',
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated_by: 'string',
})

export type GuardrailModel = typeof GuardrailModelSchema.infer

export const GuardrailModelPageSchema = type({
  'content?': type(GuardrailModelSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sortable_by?': 'string[]',
})

export type GuardrailModelPage = typeof GuardrailModelPageSchema.infer

export const GuardrailTrainingRunPageSchema = type({
  'content?': type(GuardrailTrainingRunSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type GuardrailTrainingRunPage = typeof GuardrailTrainingRunPageSchema.infer

export const GuardrailModelUpdateSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('A new note for people; a blank one removes the note'),
  'config?': GuardrailModelConfigSchema,
})

export type GuardrailModelUpdate = typeof GuardrailModelUpdateSchema.infer

export const GuardrailPolicyRuleSchema = type({
  type: "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  config: JsonNodeSchema,
}).describe('At most one rule per type')

export type GuardrailPolicyRule = typeof GuardrailPolicyRuleSchema.infer

export const GuardrailPolicySchema = type({
  'id?': type('string.uuid').describe(
    'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The SDK names policies by name, so it is unique in the workspace, ignoring case'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  'execution_scope?': type("'on_request' | 'global'").describe(
    'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
  ),
  rules: type(type(GuardrailPolicyRuleSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('At most one rule per type'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type GuardrailPolicy = typeof GuardrailPolicySchema.infer

export const GuardrailPolicyRuleWriteSchema = type({
  type: "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  config: JsonNodeSchema,
}).describe('At most one rule per type')

export type GuardrailPolicyRuleWrite = typeof GuardrailPolicyRuleWriteSchema.infer

export const GuardrailPolicyWriteSchema = type({
  'id?': type('string.uuid').describe(
    'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The SDK names policies by name, so it is unique in the workspace, ignoring case'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  'execution_scope?': type("'on_request' | 'global'").describe(
    'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
  ),
  rules: type(type(GuardrailPolicyRuleWriteSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('At most one rule per type'),
})

export type GuardrailPolicyWrite = typeof GuardrailPolicyWriteSchema.infer

export const GuardrailPolicyRulePublicSchema = type({
  type: "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  config: JsonNodeSchema,
}).describe('At most one rule per type')

export type GuardrailPolicyRulePublic = typeof GuardrailPolicyRulePublicSchema.infer

export const GuardrailPolicyPublicSchema = type({
  'id?': type('string.uuid').describe(
    'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The SDK names policies by name, so it is unique in the workspace, ignoring case'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  'execution_scope?': type("'on_request' | 'global'").describe(
    'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
  ),
  rules: type(type(GuardrailPolicyRulePublicSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('At most one rule per type'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type GuardrailPolicyPublic = typeof GuardrailPolicyPublicSchema.infer

export const GuardrailPolicyPagePublicSchema = type({
  'content?': type(GuardrailPolicyPublicSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sortable_by?': 'string[]',
})

export type GuardrailPolicyPagePublic = typeof GuardrailPolicyPagePublicSchema.infer

export const GuardrailSchema = type({
  'id?': 'string.uuid',
  entity_id: 'string.uuid',
  secondary_id: 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'project_id?': 'string.uuid',
  name: "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  result: "'passed' | 'failed'",
  config: JsonNodeSchema,
  details: JsonNodeSchema,
})

export type Guardrail = typeof GuardrailSchema.infer

export const GuardrailBatchSchema = type({
  guardrails: type(type(GuardrailSchema).array()).and(type('1 <= unknown[] <= 1000')),
})

export type GuardrailBatch = typeof GuardrailBatchSchema.infer

export const GuardrailWriteSchema = type({
  entity_id: 'string.uuid',
  secondary_id: 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'project_id?': 'string.uuid',
  name: "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  result: "'passed' | 'failed'",
  config: JsonNodeSchema,
  details: JsonNodeSchema,
})

export type GuardrailWrite = typeof GuardrailWriteSchema.infer

export const GuardrailBatchWriteSchema = type({
  guardrails: type(type(GuardrailWriteSchema).array()).and(type('1 <= unknown[] <= 1000')),
})

export type GuardrailBatchWrite = typeof GuardrailBatchWriteSchema.infer

export const ValidationResultSchema = type({
  'validation_passed?': 'boolean',
  type: "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  validation_config: JsonNodeSchema,
  validation_details: JsonNodeSchema,
  'error?': type('string').describe('Set when the check could not run; the entry then passes'),
})

export type ValidationResult = typeof ValidationResultSchema.infer

export const GuardrailsValidationResponseSchema = type({
  'validation_passed?': 'boolean',
  validations: type(ValidationResultSchema).array(),
})

export type GuardrailsValidationResponse = typeof GuardrailsValidationResponseSchema.infer

export const ValidationDescriptorSchema = type({
  type: "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  config: JsonNodeSchema,
}).describe(
  'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
)

export type ValidationDescriptor = typeof ValidationDescriptorSchema.infer

export const GuardrailsValidationRequestSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The text to check, at most 16384 characters as the decision service counts them: on the text's JSON encoding, so the two quotes count, a quote, backslash or line break counts as 2, and any other control or non-ASCII character as 6 (an emoji as 12). In practice about 16,380 characters of English text fit, about 2,730 of text in Cyrillic, Greek, Hebrew, Arabic, Chinese or Japanese, and about 1,365 emoji. A longer text is rejected rather than cut.",
    ),
  validations: type(type(ValidationDescriptorSchema).array())
    .and(type('1 <= unknown[] <= 32'))
    .describe(
      'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
    ),
})

export type GuardrailsValidationRequest = typeof GuardrailsValidationRequestSchema.infer

export const EffortParamSchema = type({
  'accepted?': 'boolean',
  'levels?': 'string[]',
  'default?': 'string',
})

export type EffortParam = typeof EffortParamSchema.infer

export const FlagParamSchema = type({ 'accepted?': 'boolean' })

export type FlagParam = typeof FlagParamSchema.infer

export const NumberParamSchema = type({
  'accepted?': 'boolean',
  'min?': 'number',
  'max?': 'number',
  'default?': 'number',
})

export type NumberParam = typeof NumberParamSchema.infer

export const ToolsParamSchema = type({
  'chatCompletions?': "'effortNoneOnly' | 'refused'",
  'forcedChoice?': FlagParamSchema,
})

export type ToolsParam = typeof ToolsParamSchema.infer

export const ModelParamsSchema = scope({
  NumberParamSchema: NumberParamSchema,
  FlagParamSchema: FlagParamSchema,
  EffortParamSchema: EffortParamSchema,
  ToolsParamSchema: ToolsParamSchema,
  ModelParamsSchema: {
    'temperature?': 'NumberParamSchema',
    'topP?': 'NumberParamSchema',
    'topK?': 'NumberParamSchema',
    'frequencyPenalty?': 'NumberParamSchema',
    'presencePenalty?': 'NumberParamSchema',
    'maxOutputTokens?': 'NumberParamSchema',
    'stop?': 'FlagParamSchema',
    'seed?': 'FlagParamSchema',
    'effort?': 'EffortParamSchema',
    'tools?': 'ToolsParamSchema',
    'samplingExclusive?': 'boolean',
    'thinksByDefault?': 'boolean',
    'onlyRoute?': 'string',
    'routes?': { '[string]': 'ModelParamsSchema' },
  },
}).export().ModelParamsSchema

export type ModelParams = typeof ModelParamsSchema.infer

export const CredentialPublicSchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  'secret?': type('boolean').describe(
    'Secret values are encrypted at rest and never read back; once true it cannot be unset',
  ),
}).describe(
  "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
)

export type CredentialPublic = typeof CredentialPublicSchema.infer

export const ProviderAuthConfigPublicSchema = type({
  'token_url?': type('string').describe('Auth service URL the credentials are sent to'),
  'send_as?': type("'form' | 'json' | 'basic'").describe(
    'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
  ),
  'credentials?': type(type(CredentialPublicSchema).array())
    .and(type('0 <= unknown[] <= 20'))
    .describe(
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
    ),
  'token_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
    ),
  'expires_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
    ),
  'fallback_ttl_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 31536000n || ctx.mustBe('at most 31536000'))
    .describe(
      "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
    ),
}).describe(
  'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
)

export type ProviderAuthConfigPublic = typeof ProviderAuthConfigPublicSchema.infer

export const ProviderApiKeyPublicSchema = type({
  'id?': 'string.uuid',
  provider:
    "'openai' | 'anthropic' | 'gemini' | 'openrouter' | 'vertex-ai' | 'bedrock' | 'ollama' | 'custom-llm' | 'opik-free'",
  'api_key?': 'string',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'provider_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
    ),
  'headers?': type({ '[string]': 'string' }),
  'configuration?': type({ '[string]': 'string' }),
  'base_url?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'auth_config?': ProviderAuthConfigPublicSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'read_only?': type('boolean').describe(
    'If true, this provider is system-managed and cannot be edited or deleted',
  ),
})

export type ProviderApiKeyPublic = typeof ProviderApiKeyPublicSchema.infer

export const ProviderApiKeyPagePublicSchema = type({
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(ProviderApiKeyPublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type ProviderApiKeyPagePublic = typeof ProviderApiKeyPagePublicSchema.infer

export const UnavailableDecisionModelSchema = type({
  'model?': 'string',
  'region?': "'global' | 'eu' | 'us' | 'unknown'",
}).describe(
  "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
)

export type UnavailableDecisionModel = typeof UnavailableDecisionModelSchema.infer

export const OpenRouterRegionResponseSchema = type({
  'region?': type("'global' | 'eu' | 'us' | 'unknown'").describe(
    "Where the workspace's OpenRouter requests go: the host of its OpenRouter provider's base_url, or of the server's default OpenRouter URL when it has none. unknown for a host other than openrouter.ai, eu.openrouter.ai or us.openrouter.ai",
  ),
  'unavailable_decision_models?': type(UnavailableDecisionModelSchema)
    .array()
    .describe(
      "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
    ),
})

export type OpenRouterRegionResponse = typeof OpenRouterRegionResponseSchema.infer

export const CredentialSchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  'secret?': type('boolean').describe(
    'Secret values are encrypted at rest and never read back; once true it cannot be unset',
  ),
}).describe(
  "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
)

export type Credential = typeof CredentialSchema.infer

export const ProviderAuthConfigSchema = type({
  'token_url?': type('string').describe('Auth service URL the credentials are sent to'),
  'send_as?': type("'form' | 'json' | 'basic'").describe(
    'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
  ),
  'credentials?': type(type(CredentialSchema).array())
    .and(type('0 <= unknown[] <= 20'))
    .describe(
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
    ),
  'token_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
    ),
  'expires_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
    ),
  'fallback_ttl_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 31536000n || ctx.mustBe('at most 31536000'))
    .describe(
      "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
    ),
}).describe(
  "Dynamic token auth recipe. Send the '__SECRET__' sentinel as a credential value to keep the stored secret; send an empty object to clear the auth config.",
)

export type ProviderAuthConfig = typeof ProviderAuthConfigSchema.infer

export const ProviderApiKeySchema = type({
  'id?': 'string.uuid',
  provider:
    "'openai' | 'anthropic' | 'gemini' | 'openrouter' | 'vertex-ai' | 'bedrock' | 'ollama' | 'custom-llm' | 'opik-free'",
  'api_key?': 'string',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'provider_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
    ),
  'headers?': type({ '[string]': 'string' }),
  'configuration?': type({ '[string]': 'string' }),
  'base_url?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'auth_config?': ProviderAuthConfigSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'read_only?': type('boolean').describe(
    'If true, this provider is system-managed and cannot be edited or deleted',
  ),
})

export type ProviderApiKey = typeof ProviderApiKeySchema.infer

export const CredentialWriteSchema = type({
  key: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  'secret?': type('boolean').describe(
    'Secret values are encrypted at rest and never read back; once true it cannot be unset',
  ),
}).describe(
  "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
)

export type CredentialWrite = typeof CredentialWriteSchema.infer

export const ProviderAuthConfigWriteSchema = type({
  'token_url?': type('string').describe('Auth service URL the credentials are sent to'),
  'send_as?': type("'form' | 'json' | 'basic'").describe(
    'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
  ),
  'credentials?': type(type(CredentialWriteSchema).array())
    .and(type('0 <= unknown[] <= 20'))
    .describe(
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
    ),
  'token_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
    ),
  'expires_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
    ),
  'fallback_ttl_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 31536000n || ctx.mustBe('at most 31536000'))
    .describe(
      "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
    ),
}).describe(
  'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
)

export type ProviderAuthConfigWrite = typeof ProviderAuthConfigWriteSchema.infer

export const ProviderApiKeyWriteSchema = type({
  provider:
    "'openai' | 'anthropic' | 'gemini' | 'openrouter' | 'vertex-ai' | 'bedrock' | 'ollama' | 'custom-llm' | 'opik-free'",
  'api_key?': 'string',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'provider_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
    ),
  'headers?': type({ '[string]': 'string' }),
  'configuration?': type({ '[string]': 'string' }),
  'base_url?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'auth_config?': ProviderAuthConfigWriteSchema,
})

export type ProviderApiKeyWrite = typeof ProviderApiKeyWriteSchema.infer

export const ResultSchema = type({ 'name?': 'string', 'current?': 'number', 'previous?': 'number' })

export type Result = typeof ResultSchema.infer

export const ProviderAuthCheckSchema = type({
  'provider_id?': type('string.uuid').describe(
    'Test the stored auth config of this provider; also the sentinel-resolution target when auth_config is sent',
  ),
  'auth_config?': ProviderAuthConfigSchema,
})

export type ProviderAuthCheck = typeof ProviderAuthCheckSchema.infer

export const ProviderApiKeyUpdateSchema = type({
  'api_key?': 'string',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'provider_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
    ),
  'headers?': type({ '[string]': 'string' }),
  'configuration?': type({ '[string]': 'string' }),
  'base_url?': 'string',
  'auth_config?': ProviderAuthConfigSchema,
})

export type ProviderApiKeyUpdate = typeof ProviderApiKeyUpdateSchema.infer

export const LocalRunnerLogEntrySchema = type({
  stream: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  text: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type LocalRunnerLogEntry = typeof LocalRunnerLogEntrySchema.infer

export const BridgeCommandSubmitResponseSchema = type({ 'command_id?': 'string.uuid' })

export type BridgeCommandSubmitResponse = typeof BridgeCommandSubmitResponseSchema.infer

export const BridgeCommandSubmitRequestSchema = type({
  type: "'ReadFile' | 'WriteFile' | 'EditFile' | 'ListFiles' | 'SearchFiles' | 'Exec'",
  args: JsonNodeSchema,
  'timeout_seconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type BridgeCommandSubmitRequest = typeof BridgeCommandSubmitRequestSchema.infer

export const LocalRunnerJobMetadataSchema = type({
  'dataset_id?': 'string.uuid',
  'dataset_version_id?': 'string.uuid',
  'dataset_item_version_id?': 'string.uuid',
  'dataset_item_id?': 'string.uuid',
})

export type LocalRunnerJobMetadata = typeof LocalRunnerJobMetadataSchema.infer

export const CreateLocalRunnerJobRequestSchema = type({
  agent_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'inputs?': JsonNodeSchema,
  project_id: 'string.uuid',
  'mask_id?': type('string.uuid').describe(
    'Deprecated. Use prompt_masks to pass one or more mask overlays keyed by prompt id.',
  ),
  'prompt_masks?': type({
    '[string]': type('string.uuid').describe(
      'Mask overlays to apply during agent execution, keyed by prompt id.',
    ),
  }).describe('Mask overlays to apply during agent execution, keyed by prompt id.'),
  'blueprint_name?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'metadata?': LocalRunnerJobMetadataSchema,
})

export type CreateLocalRunnerJobRequest = typeof CreateLocalRunnerJobRequestSchema.infer

export const BridgeCommandSchema = type({
  'command_id?': 'string.uuid',
  'runner_id?': 'string.uuid',
  'type?': "'ReadFile' | 'WriteFile' | 'EditFile' | 'ListFiles' | 'SearchFiles' | 'Exec'",
  'status?': "'pending' | 'picked_up' | 'completed' | 'failed' | 'timed_out'",
  'args?': JsonNodeSchema,
  'result?': JsonNodeSchema,
  'error?': JsonNodeSchema,
  'timeout_seconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'picked_up_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration_ms?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BridgeCommand = typeof BridgeCommandSchema.infer

export const LocalRunnerJobSchema = type({
  'id?': 'string.uuid',
  'runner_id?': 'string.uuid',
  'agent_name?': 'string',
  'status?': "'pending' | 'running' | 'completed' | 'failed' | 'cancelled'",
  'inputs?': JsonNodeSchema,
  'result?': JsonNodeSchema,
  'error?': 'string',
  'project_id?': 'string.uuid',
  'trace_id?': 'string.uuid',
  'mask_id?': type('string.uuid').describe(
    'Deprecated. Use prompt_masks to read one or more mask overlays keyed by prompt id.',
  ),
  'prompt_masks?': type({
    '[string]': type('string.uuid').describe(
      'Mask overlays to apply during agent execution, keyed by prompt id.',
    ),
  }).describe('Mask overlays to apply during agent execution, keyed by prompt id.'),
  'blueprint_name?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'metadata?': LocalRunnerJobMetadataSchema,
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type LocalRunnerJob = typeof LocalRunnerJobSchema.infer

export const ParamSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'presence?': "'required' | 'optional'",
})

export type Param = typeof ParamSchema.infer

export const AgentSchema = type({
  'name?': 'string',
  'description?': 'string',
  'language?': 'string',
  'executable?': 'string',
  'source_file?': 'string',
  'params?': type(ParamSchema).array(),
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Agent = typeof AgentSchema.infer

export const LocalRunnerSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  'project_id?': 'string.uuid',
  'status?': "'pairing' | 'connected' | 'disconnected'",
  'connected_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'agents?': type(AgentSchema).array(),
  'capabilities?': 'string[]',
  'checklist?': JsonNodeSchema,
  'type?': "'connect' | 'endpoint'",
})

export type LocalRunner = typeof LocalRunnerSchema.infer

export const LocalRunnerHeartbeatResponseSchema = type({ 'cancelled_job_ids?': 'string.uuid[]' })

export type LocalRunnerHeartbeatResponse = typeof LocalRunnerHeartbeatResponseSchema.infer

export const LocalRunnerHeartbeatRequestSchema = type({ 'capabilities?': 'string[]' })

export type LocalRunnerHeartbeatRequest = typeof LocalRunnerHeartbeatRequestSchema.infer

export const LocalRunnerJobPageSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(LocalRunnerJobSchema).array(),
})

export type LocalRunnerJobPage = typeof LocalRunnerJobPageSchema.infer

export const LocalRunnerPageSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(LocalRunnerSchema).array(),
})

export type LocalRunnerPage = typeof LocalRunnerPageSchema.infer

export const BridgeCommandItemSchema = type({
  'command_id?': 'string.uuid',
  'type?': "'ReadFile' | 'WriteFile' | 'EditFile' | 'ListFiles' | 'SearchFiles' | 'Exec'",
  'args?': JsonNodeSchema,
  'timeout_seconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type BridgeCommandItem = typeof BridgeCommandItemSchema.infer

export const BridgeCommandBatchResponseSchema = type({
  'commands?': type(BridgeCommandItemSchema).array(),
})

export type BridgeCommandBatchResponse = typeof BridgeCommandBatchResponseSchema.infer

export const BridgeCommandNextRequestSchema = type({
  'max_commands?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type BridgeCommandNextRequest = typeof BridgeCommandNextRequestSchema.infer

export const BridgeCommandResultRequestSchema = type({
  status: "'pending' | 'picked_up' | 'completed' | 'failed' | 'timed_out'",
  'result?': JsonNodeSchema,
  'error?': JsonNodeSchema,
  'duration_ms?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BridgeCommandResultRequest = typeof BridgeCommandResultRequestSchema.infer

export const LocalRunnerJobResultRequestSchema = type({
  status: "'pending' | 'running' | 'completed' | 'failed' | 'cancelled'",
  'result?': JsonNodeSchema,
  'error?': 'string',
  'trace_id?': 'string.uuid',
})

export type LocalRunnerJobResultRequest = typeof LocalRunnerJobResultRequestSchema.infer

export const ManualEvaluationResponseSchema = type({
  'entities_queued?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of entities queued for evaluation',
  ),
  'rules_applied?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of rules that will be applied',
  ),
})

export type ManualEvaluationResponse = typeof ManualEvaluationResponseSchema.infer

export const ManualEvaluationRequestSchema = type({
  project_id: type('string.uuid').describe('Project ID'),
  entity_ids: type(
    type(
      type('string.uuid').describe('List of entity IDs (trace IDs or thread IDs) to evaluate'),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('List of entity IDs (trace IDs or thread IDs) to evaluate'),
  rule_ids: type(type(type('string.uuid').describe('List of automation rule IDs to apply')).array())
    .and(type('unknown[] >= 1'))
    .describe('List of automation rule IDs to apply'),
  entity_type: type("'trace' | 'thread' | 'span'").describe(
    'Type of entity to evaluate (trace or thread)',
  ),
})

export type ManualEvaluationRequest = typeof ManualEvaluationRequestSchema.infer

export const OllamaModelSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Model name'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Model size in bytes'),
  'digest?': type('string').describe('Model digest/hash'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Model modification date'),
}).describe('Ollama model information')

export type OllamaModel = typeof OllamaModelSchema.infer

export const OllamaInstanceBaseUrlRequestSchema = type({
  base_url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Base URL of the Ollama instance. May include /v1 suffix which will be automatically removed for connection testing. For inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
    ),
  'api_key?': type('string').describe(
    'Optional API key for authenticated Ollama instances. If provided, will be sent as Bearer token in Authorization header.',
  ),
}).describe('Request with Ollama instance base URL for connection testing or model discovery.')

export type OllamaInstanceBaseUrlRequest = typeof OllamaInstanceBaseUrlRequestSchema.infer

export const OllamaConnectionTestResponseSchema = type({
  'connected?': type('boolean').describe('Whether the connection was successful'),
  'version?': type('string').describe(
    'Server version (returned even if connection failed or version is incompatible)',
  ),
  'error_message?': type('string').describe('Error message if connection failed'),
}).describe('Response from Ollama connection test.')

export type OllamaConnectionTestResponse = typeof OllamaConnectionTestResponseSchema.infer

export const ExportTraceServiceRequestSchema = JsonNodeSchema

export type ExportTraceServiceRequest = typeof ExportTraceServiceRequestSchema.infer

export const StudioMessageSchema = type({
  role: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  content: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type StudioMessage = typeof StudioMessageSchema.infer

export const StudioPromptSchema = type({
  messages: type(type(StudioMessageSchema).array()).and(type('unknown[] >= 1')),
})

export type StudioPrompt = typeof StudioPromptSchema.infer

export const StudioLlmModelSchema = type({
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodeSchema,
})

export type StudioLlmModel = typeof StudioLlmModelSchema.infer

export const StudioMetricSchema = type({
  type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodeSchema,
})

export type StudioMetric = typeof StudioMetricSchema.infer

export const StudioEvaluationSchema = type({
  metrics: type(type(StudioMetricSchema).array()).and(type('unknown[] >= 1')),
})

export type StudioEvaluation = typeof StudioEvaluationSchema.infer

export const StudioOptimizerSchema = type({
  type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodeSchema,
})

export type StudioOptimizer = typeof StudioOptimizerSchema.infer

export const OptimizationStudioConfigSchema = type({
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  prompt: StudioPromptSchema,
  llm_model: StudioLlmModelSchema,
  evaluation: StudioEvaluationSchema,
  optimizer: StudioOptimizerSchema,
})

export type OptimizationStudioConfig = typeof OptimizationStudioConfigSchema.infer

export const OptimizationSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  objective_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: "'running' | 'completed' | 'cancelled' | 'initialized' | 'error'",
  'metadata?': JsonListStringSchema,
  'studio_config?': OptimizationStudioConfigSchema,
  'error_info?': ErrorInfoSchema,
  'dataset_id?': 'string.uuid',
  'num_trials?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'feedback_scores?': type(FeedbackScoreAverageSchema).array(),
  'experiment_scores?': type(FeedbackScoreAverageSchema).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'baseline_objective_score?': 'number',
  'best_objective_score?': 'number',
  'baseline_duration?': 'number',
  'best_duration?': 'number',
  'baseline_cost?': 'number',
  'best_cost?': 'number',
  'total_optimization_cost?': 'number',
})

export type Optimization = typeof OptimizationSchema.infer

export const ErrorInfoWriteSchema = type({
  exception_type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'message?': 'string',
  traceback: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ErrorInfoWrite = typeof ErrorInfoWriteSchema.infer

export const StudioMessageWriteSchema = type({
  role: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  content: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type StudioMessageWrite = typeof StudioMessageWriteSchema.infer

export const StudioPromptWriteSchema = type({
  messages: type(type(StudioMessageWriteSchema).array()).and(type('unknown[] >= 1')),
})

export type StudioPromptWrite = typeof StudioPromptWriteSchema.infer

export const StudioLlmModelWriteSchema = type({
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodeWriteSchema,
})

export type StudioLlmModelWrite = typeof StudioLlmModelWriteSchema.infer

export const StudioMetricWriteSchema = type({
  type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodeWriteSchema,
})

export type StudioMetricWrite = typeof StudioMetricWriteSchema.infer

export const StudioEvaluationWriteSchema = type({
  metrics: type(type(StudioMetricWriteSchema).array()).and(type('unknown[] >= 1')),
})

export type StudioEvaluationWrite = typeof StudioEvaluationWriteSchema.infer

export const StudioOptimizerWriteSchema = type({
  type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodeWriteSchema,
})

export type StudioOptimizerWrite = typeof StudioOptimizerWriteSchema.infer

export const OptimizationStudioConfigWriteSchema = type({
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  prompt: StudioPromptWriteSchema,
  llm_model: StudioLlmModelWriteSchema,
  evaluation: StudioEvaluationWriteSchema,
  optimizer: StudioOptimizerWriteSchema,
})

export type OptimizationStudioConfigWrite = typeof OptimizationStudioConfigWriteSchema.infer

export const OptimizationWriteSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  objective_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: "'running' | 'completed' | 'cancelled' | 'initialized' | 'error'",
  'metadata?': JsonListStringWriteSchema,
  'studio_config?': OptimizationStudioConfigWriteSchema,
  'error_info?': ErrorInfoWriteSchema,
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OptimizationWrite = typeof OptimizationWriteSchema.infer

export const ErrorInfoPublicSchema = type({
  exception_type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'message?': 'string',
  traceback: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ErrorInfoPublic = typeof ErrorInfoPublicSchema.infer

export const StudioMessagePublicSchema = type({
  role: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  content: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type StudioMessagePublic = typeof StudioMessagePublicSchema.infer

export const StudioPromptPublicSchema = type({
  messages: type(type(StudioMessagePublicSchema).array()).and(type('unknown[] >= 1')),
})

export type StudioPromptPublic = typeof StudioPromptPublicSchema.infer

export const StudioLlmModelPublicSchema = type({
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodePublicSchema,
})

export type StudioLlmModelPublic = typeof StudioLlmModelPublicSchema.infer

export const StudioMetricPublicSchema = type({
  type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodePublicSchema,
})

export type StudioMetricPublic = typeof StudioMetricPublicSchema.infer

export const StudioEvaluationPublicSchema = type({
  metrics: type(type(StudioMetricPublicSchema).array()).and(type('unknown[] >= 1')),
})

export type StudioEvaluationPublic = typeof StudioEvaluationPublicSchema.infer

export const StudioOptimizerPublicSchema = type({
  type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': JsonNodePublicSchema,
})

export type StudioOptimizerPublic = typeof StudioOptimizerPublicSchema.infer

export const OptimizationStudioConfigPublicSchema = type({
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  prompt: StudioPromptPublicSchema,
  llm_model: StudioLlmModelPublicSchema,
  evaluation: StudioEvaluationPublicSchema,
  optimizer: StudioOptimizerPublicSchema,
})

export type OptimizationStudioConfigPublic = typeof OptimizationStudioConfigPublicSchema.infer

export const OptimizationPublicSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  dataset_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  objective_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: "'running' | 'completed' | 'cancelled' | 'initialized' | 'error'",
  'metadata?': JsonListStringPublicSchema,
  'studio_config?': OptimizationStudioConfigPublicSchema,
  'error_info?': ErrorInfoPublicSchema,
  'dataset_id?': 'string.uuid',
  'num_trials?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'feedback_scores?': type(FeedbackScoreAveragePublicSchema).array(),
  'experiment_scores?': type(FeedbackScoreAveragePublicSchema).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'baseline_objective_score?': 'number',
  'best_objective_score?': 'number',
  'baseline_duration?': 'number',
  'best_duration?': 'number',
  'baseline_cost?': 'number',
  'best_cost?': 'number',
  'total_optimization_cost?': 'number',
})

export type OptimizationPublic = typeof OptimizationPublicSchema.infer

export const OptimizationPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(OptimizationPublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type OptimizationPagePublic = typeof OptimizationPagePublicSchema.infer

export const OptimizationStudioLogSchema = type({
  'url?': 'string',
  'last_modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OptimizationStudioLog = typeof OptimizationStudioLogSchema.infer

export const OptimizationUpdateSchema = type({
  'name?': 'string',
  'status?': "'running' | 'completed' | 'cancelled' | 'initialized' | 'error'",
  'error_info?': ErrorInfoSchema,
  'metadata?': JsonListStringSchema,
})

export type OptimizationUpdate = typeof OptimizationUpdateSchema.infer

export const ActivateRequestSchema = type({
  runner_name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  hmac: type('string')
    .narrow((data, ctx) => [...data].length >= 43 || ctx.mustBe('at least 43 characters'))
    .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters')),
})

export type ActivateRequest = typeof ActivateRequestSchema.infer

export const CreateSessionResponseSchema = type({
  'session_id?': 'string.uuid',
  'runner_id?': 'string.uuid',
})

export type CreateSessionResponse = typeof CreateSessionResponseSchema.infer

export const CreateSessionRequestSchema = type({
  project_id: 'string.uuid',
  activation_key: type('string')
    .narrow((data, ctx) => [...data].length >= 43 || ctx.mustBe('at least 43 characters'))
    .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters')),
  'ttl_seconds?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 60 & number.integer <= 600',
  type: "'connect' | 'endpoint'",
})

export type CreateSessionRequest = typeof CreateSessionRequestSchema.infer

export const PromptPublicSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'template_structure?': type("'text' | 'chat'").describe(
    "Template structure type: 'text' or 'chat'. Immutable after creation.",
  ),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'version_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PromptPublic = typeof PromptPublicSchema.infer

export const PromptPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(PromptPublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type PromptPagePublic = typeof PromptPagePublicSchema.infer

export const ErrorCountWithDeviationSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deviation?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deviation_percentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ErrorCountWithDeviation = typeof ErrorCountWithDeviationSchema.infer

export const ProjectSchema = type({
  'id?': 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'visibility?': "'private' | 'public'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'last_updated_trace_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'feedback_scores?': type(FeedbackScoreAverageSchema).array(),
  'duration?': PercentageValuesSchema,
  'total_estimated_cost?': 'number',
  'total_estimated_cost_sum?': 'number',
  'usage?': type({ '[string]': 'number' }),
  'trace_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'thread_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'guardrails_failed_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'error_count?': ErrorCountWithDeviationSchema,
})

export type Project = typeof ProjectSchema.infer

export const ProjectWriteSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'visibility?': "'private' | 'public'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
})

export type ProjectWrite = typeof ProjectWriteSchema.infer

export const ProjectPublicSchema = type({
  'id?': 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'visibility?': "'private' | 'public'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'last_updated_trace_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ProjectPublic = typeof ProjectPublicSchema.infer

export const ProjectPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(ProjectPublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type ProjectPagePublic = typeof ProjectPagePublicSchema.infer

export const ScoreNameSchema = type({ 'name?': 'string', 'type?': 'string' })

export type ScoreName = typeof ScoreNameSchema.infer

export const FeedbackScoreNamesSchema = type({ 'scores?': type(ScoreNameSchema).array() })

export type FeedbackScoreNames = typeof FeedbackScoreNamesSchema.infer

export const TokenUsageNamesSchema = type({ 'names?': 'string[]' })

export type TokenUsageNames = typeof TokenUsageNamesSchema.infer

export const KpiMetricSchema = type({
  'type?': "'count' | 'errors' | 'avg_duration' | 'total_cost'",
  'current_value?': type('number').describe(
    'Metric value for the current period. Unit depends on `type`: `count` is an integer count; `errors` is a percentage in [0, 100]; `avg_duration` is milliseconds; `total_cost` is in USD.',
  ),
  'previous_value?': type('number').describe(
    'Metric value for the immediately preceding period of equal length. Same unit as `current_value`.',
  ),
})

export type KpiMetric = typeof KpiMetricSchema.infer

export const KpiCardResponseSchema = type({ 'stats?': type(KpiMetricSchema).array() })

export type KpiCardResponse = typeof KpiCardResponseSchema.infer

export const KpiCardRequestSchema = type({
  entity_type: "'traces' | 'spans' | 'threads'",
  'filters?': 'string',
  interval_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'interval_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type KpiCardRequest = typeof KpiCardRequestSchema.infer

export const DataPointNumberPublicSchema = type({
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'value?': 'number',
})

export type DataPointNumberPublic = typeof DataPointNumberPublicSchema.infer

export const ResultsNumberPublicSchema = type({
  'name?': 'string',
  'data?': type(DataPointNumberPublicSchema).array(),
})

export type ResultsNumberPublic = typeof ResultsNumberPublicSchema.infer

export const ProjectMetricResponsePublicSchema = type({
  'project_id?': 'string.uuid',
  'metric_type?': type.enumerated(
    'FEEDBACK_SCORES',
    'TRACE_COUNT',
    'TOKEN_USAGE',
    'DURATION',
    'COST',
    'GUARDRAILS_FAILED_COUNT',
    'THREAD_COUNT',
    'THREAD_DURATION',
    'THREAD_FEEDBACK_SCORES',
    'SPAN_FEEDBACK_SCORES',
    'SPAN_COUNT',
    'SPAN_DURATION',
    'SPAN_TOKEN_USAGE',
    'TRACE_AVERAGE_DURATION',
    'TRACE_ERROR_RATE',
    'SPAN_AVERAGE_DURATION',
    'SPAN_COST',
    'SPAN_ERROR_RATE',
    'THREAD_AVERAGE_DURATION',
    'THREAD_COST',
  ),
  'interval?': "'HOURLY' | 'DAILY' | 'WEEKLY' | 'TOTAL'",
  'results?': type(ResultsNumberPublicSchema).array(),
})

export type ProjectMetricResponsePublic = typeof ProjectMetricResponsePublicSchema.infer

export const BreakdownConfigPublicSchema = type({
  'field?': type(
    "'none' | 'tags' | 'metadata' | 'name' | 'error_info' | 'error_type' | 'model' | 'provider' | 'type' | 'guardrail_name'",
  ).describe(
    'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
  ),
  'metadata_key?': 'string',
  'sub_metric?': 'string',
})

export type BreakdownConfigPublic = typeof BreakdownConfigPublicSchema.infer

export const ProjectMetricRequestPublicSchema = type({
  'metric_type?': type.enumerated(
    'FEEDBACK_SCORES',
    'TRACE_COUNT',
    'TOKEN_USAGE',
    'DURATION',
    'COST',
    'GUARDRAILS_FAILED_COUNT',
    'THREAD_COUNT',
    'THREAD_DURATION',
    'THREAD_FEEDBACK_SCORES',
    'SPAN_FEEDBACK_SCORES',
    'SPAN_COUNT',
    'SPAN_DURATION',
    'SPAN_TOKEN_USAGE',
    'TRACE_AVERAGE_DURATION',
    'TRACE_ERROR_RATE',
    'SPAN_AVERAGE_DURATION',
    'SPAN_COST',
    'SPAN_ERROR_RATE',
    'THREAD_AVERAGE_DURATION',
    'THREAD_COST',
  ),
  'interval?': "'HOURLY' | 'DAILY' | 'WEEKLY' | 'TOTAL'",
  'interval_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'interval_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'span_filters?': type(SpanFilterPublicSchema).array(),
  'trace_filters?': type(TraceFilterPublicSchema).array(),
  'thread_filters?': type(TraceThreadFilterPublicSchema).array(),
  'breakdown?': BreakdownConfigPublicSchema,
})

export type ProjectMetricRequestPublic = typeof ProjectMetricRequestPublicSchema.infer

export const ProjectStatsSummaryItemSchema = type({
  'project_id?': 'string.uuid',
  'feedback_scores?': type(FeedbackScoreAverageSchema).array(),
  'duration?': PercentageValuesSchema,
  'total_estimated_cost?': 'number',
  'total_estimated_cost_sum?': 'number',
  'usage?': type({ '[string]': 'number' }),
  'trace_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'thread_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'guardrails_failed_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'error_count?': ErrorCountWithDeviationSchema,
})

export type ProjectStatsSummaryItem = typeof ProjectStatsSummaryItemSchema.infer

export const ProjectStatsSummarySchema = type({
  'content?': type(ProjectStatsSummaryItemSchema).array(),
})

export type ProjectStatsSummary = typeof ProjectStatsSummarySchema.infer

export const ErrorCountWithDeviationDetailedSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deviation?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deviation_percentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ErrorCountWithDeviationDetailed = typeof ErrorCountWithDeviationDetailedSchema.infer

export const FeedbackScoreAverageDetailedSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'number',
})

export type FeedbackScoreAverageDetailed = typeof FeedbackScoreAverageDetailedSchema.infer

export const PercentageValuesDetailedSchema = type({
  'p50?': 'number',
  'p90?': 'number',
  'p99?': 'number',
})

export type PercentageValuesDetailed = typeof PercentageValuesDetailedSchema.infer

export const ProjectDetailedSchema = type({
  'id?': 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'visibility?': "'private' | 'public'",
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'last_updated_trace_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'feedback_scores?': type(FeedbackScoreAverageDetailedSchema).array(),
  'duration?': PercentageValuesDetailedSchema,
  'total_estimated_cost?': 'number',
  'total_estimated_cost_sum?': 'number',
  'usage?': type({ '[string]': 'number' }),
  'trace_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'thread_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'guardrails_failed_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'error_count?': ErrorCountWithDeviationDetailedSchema,
})

export type ProjectDetailed = typeof ProjectDetailedSchema.infer

export const ErrorMessageDetailedSchema = type({ 'errors?': 'string[]' })

export type ErrorMessageDetailed = typeof ErrorMessageDetailedSchema.infer

export const ProjectRetrieveDetailedSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'includeStats?': 'boolean',
})

export type ProjectRetrieveDetailed = typeof ProjectRetrieveDetailedSchema.infer

export const ProjectUpdateSchema = type({
  'name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'visibility?': "'private' | 'public'",
})

export type ProjectUpdate = typeof ProjectUpdateSchema.infer

export const PromptVersionSchema = type({
  'id?': type('string.uuid').describe('version unique identifier, generated if absent'),
  'prompt_id?': 'string.uuid',
  'commit?': type('string')
    .and(/^[a-zA-Z0-9]{8}$/)
    .describe('version short unique identifier, generated if absent. it must be 8 characters long'),
  'version_number?': type('string').describe(
    'sequential version number in the format v<N>; null for masks',
  ),
  template: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': JsonNodeSchema,
  'type?': "'mustache' | 'jinja2' | 'python'",
  'version_type?': type("'prompt_version' | 'mask'").describe(
    'version type discriminator; defaults to prompt_version',
  ),
  'environment?': type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe("Deprecated: use 'environments' instead"),
  'environments?': type(
    type(
      type('string')
        .and(/^[A-Za-z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'change_description?': 'string',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'variables?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'template_structure?': "'text' | 'chat'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
})

export type PromptVersion = typeof PromptVersionSchema.infer

export const PromptSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
    ),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'template?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'metadata?': JsonNodeSchema,
  'change_description?': 'string',
  'type?': "'mustache' | 'jinja2' | 'python'",
  'template_structure?': type("'text' | 'chat'").describe(
    "Template structure type: 'text' or 'chat'. Immutable after creation.",
  ),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'version_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'latest_version?': PromptVersionSchema,
  'requested_version?': PromptVersionSchema,
})

export type Prompt = typeof PromptSchema.infer

export const PromptWriteSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
    ),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'template?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
  'metadata?': JsonNodeWriteSchema,
  'change_description?': 'string',
  'type?': "'mustache' | 'jinja2' | 'python'",
  'template_structure?': type("'text' | 'chat'").describe(
    "Template structure type: 'text' or 'chat'. Immutable after creation.",
  ),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type PromptWrite = typeof PromptWriteSchema.infer

export const JsonNodeDetailSchema = type({})

export type JsonNodeDetail = typeof JsonNodeDetailSchema.infer

export const PromptVersionDetailSchema = type({
  'id?': type('string.uuid').describe('version unique identifier, generated if absent'),
  'prompt_id?': 'string.uuid',
  'commit?': type('string')
    .and(/^[a-zA-Z0-9]{8}$/)
    .describe('version short unique identifier, generated if absent. it must be 8 characters long'),
  'version_number?': type('string').describe(
    'sequential version number in the format v<N>; null for masks',
  ),
  template: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': JsonNodeDetailSchema,
  'type?': "'mustache' | 'jinja2' | 'python'",
  'version_type?': type("'prompt_version' | 'mask'").describe(
    'version type discriminator; defaults to prompt_version',
  ),
  'environment?': type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe("Deprecated: use 'environments' instead"),
  'environments?': type(
    type(
      type('string')
        .and(/^[A-Za-z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'change_description?': 'string',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'variables?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'template_structure?': "'text' | 'chat'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
})

export type PromptVersionDetail = typeof PromptVersionDetailSchema.infer

export const ErrorMessageDetailSchema = type({ 'errors?': 'string[]' })

export type ErrorMessageDetail = typeof ErrorMessageDetailSchema.infer

export const CreatePromptVersionDetailSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  version: PromptVersionDetailSchema,
  'template_structure?': type("'text' | 'chat'").describe(
    "Template structure for the prompt: 'text' or 'chat'. Note: This field is only used when creating a new prompt. If a prompt with the given name already exists, this field is ignored and the existing prompt's template structure is used. Template structure is immutable after prompt creation.",
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'If provided, scopes the prompt to the specified project. Ignored when project_id is provided.',
    ),
})

export type CreatePromptVersionDetail = typeof CreatePromptVersionDetailSchema.infer

export const PromptDetailSchema = type({
  'id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'project_id?': type('string.uuid').describe(
    'Project ID. Takes precedence over project_name when both are provided.',
  ),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'template_structure?': type("'text' | 'chat'").describe(
    "Template structure type: 'text' or 'chat'. Immutable after creation.",
  ),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'version_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'latest_version?': PromptVersionDetailSchema,
  'requested_version?': PromptVersionDetailSchema,
})

export type PromptDetail = typeof PromptDetailSchema.infer

export const PromptVersionPublicSchema = type({
  'id?': type('string.uuid').describe('version unique identifier, generated if absent'),
  'prompt_id?': 'string.uuid',
  'commit?': type('string')
    .and(/^[a-zA-Z0-9]{8}$/)
    .describe('version short unique identifier, generated if absent. it must be 8 characters long'),
  'version_number?': type('string').describe(
    'sequential version number in the format v<N>; null for masks',
  ),
  template: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': JsonNodePublicSchema,
  'type?': "'mustache' | 'jinja2' | 'python'",
  'version_type?': type("'prompt_version' | 'mask'").describe(
    'version type discriminator; defaults to prompt_version',
  ),
  'environment?': type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe("Deprecated: use 'environments' instead"),
  'environments?': type(
    type(
      type('string')
        .and(/^[A-Za-z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'change_description?': 'string',
  'tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'template_structure?': "'text' | 'chat'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
})

export type PromptVersionPublic = typeof PromptVersionPublicSchema.infer

export const PromptVersionPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(PromptVersionPublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type PromptVersionPagePublic = typeof PromptVersionPagePublicSchema.infer

export const PromptVersionCommitsRequestPublicSchema = type({
  commits: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 1000')),
})

export type PromptVersionCommitsRequestPublic = typeof PromptVersionCommitsRequestPublicSchema.infer

export const PromptVersionRetrieveDetailSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'commit?': 'string',
  'environment?': type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'If provided, resolves to the version mapped to this environment for the prompt; mutually exclusive with commit and version_number',
    ),
  'version_number?': type('string')
    .and(/v\d+/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'If provided, resolves to the version with this sequential number (e.g. v3); mutually exclusive with commit and environment',
    ),
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      'If provided, scopes the search to the specified project; prompts belonging to other projects are never matched, and an unknown project name returns 404. Legacy prompts that are not scoped to any project are still matched as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
    ),
})

export type PromptVersionRetrieveDetail = typeof PromptVersionRetrieveDetailSchema.infer

export const PromptVersionIdsRequestDetailSchema = type({
  ids: type('string.uuid[]').and(type('1 <= unknown[] <= 1000')),
})

export type PromptVersionIdsRequestDetail = typeof PromptVersionIdsRequestDetailSchema.infer

export const PromptVersionEnvironmentUpdateSchema = type({
  environments: type(
    type(
      type('string')
        .and(/^[A-Za-z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe(
  'Replace the full set of environments assigned to a prompt version.\nThe provided set becomes the new complete set of environments for this version.\n- Non-empty set: assigns each environment to this version; if another version of the same prompt currently owns any of those environments, ownership is moved atomically.\n- Empty set: clears all environments from this version.\nAll environments must already exist in the workspace registry; unknown names return 404.\n',
)

export type PromptVersionEnvironmentUpdate = typeof PromptVersionEnvironmentUpdateSchema.infer

export const PromptUpdatableSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type PromptUpdatable = typeof PromptUpdatableSchema.infer

export const PromptVersionUpdateSchema = type({
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
        ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
    ),
}).describe(
  'Update to apply to prompt versions.\nNote: Prompt versions are immutable by design.\nOnly organizational properties (such as tags etc.) can be updated.\nCore properties like template, metadata etc. cannot be modified after creation.\n',
)

export type PromptVersionUpdate = typeof PromptVersionUpdateSchema.infer

export const PromptVersionBatchUpdateSchema = type({
  ids: type(type(type('string.uuid').describe('IDs of prompt versions to update')).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IDs of prompt versions to update'),
  update: PromptVersionUpdateSchema,
  'merge_tags?': type('boolean').describe(
    'Tag merge behavior:\n- true: Add new tags to existing tags (union)\n- false: Replace all existing tags with new tags (default behaviour if not provided)\n',
  ),
}).describe(
  'Request to update one or more prompt versions.\nNote: Prompt versions are immutable by design - only organizational properties (such as tags etc.) can be updated.\n',
)

export type PromptVersionBatchUpdate = typeof PromptVersionBatchUpdateSchema.infer

export const RecentActivityItemPublicSchema = type({
  'type?':
    "'trace_daily' | 'experiment' | 'dataset_version' | 'test_suite_version' | 'alert_event' | 'optimization' | 'prompt_version'",
  'id?': 'string.uuid',
  'name?': 'string',
  'resource_id?': 'string.uuid',
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type RecentActivityItemPublic = typeof RecentActivityItemPublicSchema.infer

export const RecentActivityPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(RecentActivityItemPublicSchema).array(),
})

export type RecentActivityPagePublic = typeof RecentActivityPagePublicSchema.infer

export const ReportFailureSchema = type({
  'id?': 'string.uuid',
  type: "'agent_insights'",
  project_id: 'string.uuid',
  reason: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'detail?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
})

export type ReportFailure = typeof ReportFailureSchema.infer

export const ReportFailurePageSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(ReportFailureSchema).array(),
})

export type ReportFailurePage = typeof ReportFailurePageSchema.infer

export const ReportCompleteRequestSchema = type({
  'content?': 'string',
  status: "'pending' | 'completed' | 'failed'",
  'session_id?': 'string',
  'recommended_actions?': JsonNodeSchema,
  'failure_reason?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
    ),
})

export type ReportCompleteRequest = typeof ReportCompleteRequestSchema.infer

export const GenerateReportResponseSchema = type({ 'reportId?': 'string.uuid' }).describe(
  'Response for report generation trigger',
)

export type GenerateReportResponse = typeof GenerateReportResponseSchema.infer

export const ReportPreferenceSchema = type({
  'project_id?': 'string.uuid',
  'enabled?': 'boolean',
  'schedule_time?': type('string').and(/\d{2}:\d{2}:\d{2}/),
  'custom_prompt?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ReportPreference = typeof ReportPreferenceSchema.infer

export const OllieReportSchema = type({
  'id?': 'string.uuid',
  'project_id?': 'string.uuid',
  'session_id?': 'string',
  'content?': 'string',
  'recommended_actions?': JsonNodeSchema,
  'status?': "'pending' | 'completed' | 'failed'",
  'failure_reason?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OllieReport = typeof OllieReportSchema.infer

export const OllieReportPageSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(OllieReportSchema).array(),
})

export type OllieReportPage = typeof OllieReportPageSchema.infer

export const RetentionRulePublicSchema = type({
  'id?': 'string.uuid',
  'workspace_id?': 'string',
  'project_id?': 'string.uuid',
  'level?': type("'organization' | 'workspace' | 'project'").describe(
    'Computed from projectId and organizationLevel',
  ),
  retention: "'short_14d' | 'base_60d' | 'extended_400d' | 'unlimited'",
  'apply_to_past?': 'boolean',
  'enabled?': 'boolean',
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'catch_up_cursor?': type('string.uuid').describe('Current position of historical data cleanup'),
  'catch_up_done?': type('boolean').describe('Whether historical catch-up is complete'),
})

export type RetentionRulePublic = typeof RetentionRulePublicSchema.infer

export const RetentionRuleWriteSchema = type({
  'project_id?': 'string.uuid',
  'organization_level?': type('boolean').describe(
    'Set to true to create an organization-level rule',
  ),
  retention: "'short_14d' | 'base_60d' | 'extended_400d' | 'unlimited'",
  'apply_to_past?': 'boolean',
})

export type RetentionRuleWrite = typeof RetentionRuleWriteSchema.infer

export const RetentionRulePagePublicSchema = type({
  'content?': type(RetentionRulePublicSchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RetentionRulePagePublic = typeof RetentionRulePagePublicSchema.infer

export const ServiceTogglesConfigSchema = type({
  pythonEvaluatorEnabled: 'boolean',
  traceThreadPythonEvaluatorEnabled: 'boolean',
  spanLlmAsJudgeEnabled: 'boolean',
  spanUserDefinedMetricPythonEnabled: 'boolean',
  guardrailsEnabled: 'boolean',
  guardrailsValidationsEnabled: 'boolean',
  guardrailsTrainingEnabled: 'boolean',
  opikAIEnabled: 'boolean',
  alertsEnabled: 'boolean',
  welcomeWizardEnabled: 'boolean',
  exportEnabled: 'boolean',
  costIntelligenceEnabled: 'boolean',
  modelPricesEnabled: 'boolean',
  datasetVersioningEnabled: 'boolean',
  datasetExportEnabled: 'boolean',
  demoDataEnabled: 'boolean',
  openaiProviderEnabled: 'boolean',
  anthropicProviderEnabled: 'boolean',
  geminiProviderEnabled: 'boolean',
  openrouterProviderEnabled: 'boolean',
  vertexaiProviderEnabled: 'boolean',
  bedrockProviderEnabled: 'boolean',
  customllmProviderEnabled: 'boolean',
  ollamaProviderEnabled: 'boolean',
  ollieEnabled: 'boolean',
  agentInsightsEnabled: 'boolean',
  agentInsightsGuidanceEnabled: 'boolean',
  projectHomepageEnabled: 'boolean',
  annotationQueueAutomationEnabled: 'boolean',
  eventBridgeAlertsEnabled: 'boolean',
  'defaultPageSize?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
  'customChartsEnabledForWorkspace?': 'boolean',
  'topicsEnabled?': 'boolean',
})

export type ServiceTogglesConfig = typeof ServiceTogglesConfigSchema.infer

export const SpanUpdateSchema = type({
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null and project_id not specified, Default Project is assumed'),
  'project_id?': type('string.uuid').describe(
    'If null and project_name not specified, Default Project is assumed',
  ),
  trace_id: 'string.uuid',
  'parent_span_id?': 'string.uuid',
  'name?': 'string',
  'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringSchema,
  'output?': JsonListStringSchema,
  'metadata?': JsonListStringSchema,
  'model?': 'string',
  'provider?': 'string',
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags'),
  'tags_to_add?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags to add'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags to add'),
  'tags_to_remove?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags to remove'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags to remove'),
  'usage?': type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  'total_estimated_cost?': 'number >= 0',
  'error_info?': ErrorInfoSchema,
  'ttft?': 'number',
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type SpanUpdate = typeof SpanUpdateSchema.infer

export const SpanBatchUpdateSchema = type({
  ids: type(type(type('string.uuid').describe('List of span IDs to update (max 1000)')).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of span IDs to update (max 1000)'),
  update: SpanUpdateSchema,
  'merge_tags?': type('boolean').describe(
    'If true, merge tags with existing tags instead of replacing them. Default: false',
  ),
}).describe('Request to batch update multiple spans')

export type SpanBatchUpdate = typeof SpanBatchUpdateSchema.infer

export const SpanWriteSchema = type({
  'id?': 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'trace_id?': 'string.uuid',
  'parent_span_id?': 'string.uuid',
  'name?': 'string',
  'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringWriteSchema,
  'output?': JsonListStringWriteSchema,
  'metadata?': JsonListStringWriteSchema,
  'model?': 'string',
  'provider?': 'string',
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'usage?': type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  'error_info?': ErrorInfoWriteSchema,
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'total_estimated_cost?': 'number >= 0',
  'total_estimated_cost_version?': 'string',
  'ttft?': type('number').describe('Time to first token in milliseconds'),
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type SpanWrite = typeof SpanWriteSchema.infer

export const SpanBatchSchema = type({
  spans: type(type(SpanSchema).array()).and(type('1 <= unknown[] <= 1000')),
})

export type SpanBatch = typeof SpanBatchSchema.infer

export const SpanBatchWriteSchema = type({
  spans: type(type(SpanWriteSchema).array()).and(type('1 <= unknown[] <= 1000')),
})

export type SpanBatchWrite = typeof SpanBatchWriteSchema.infer

export const DeleteFeedbackScoreSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'author?': 'string',
  'source_queue_id?': 'string.uuid',
})

export type DeleteFeedbackScore = typeof DeleteFeedbackScoreSchema.infer

export const ValueEntryPublicSchema = type({
  'value?': 'number',
  'reason?': 'string',
  'category_name?': 'string',
  'source?': "'ui' | 'sdk' | 'online_scoring'",
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'span_type?': 'string',
  'span_id?': 'string',
  'source_queue_id?': 'string',
  'author?': 'string',
})

export type ValueEntryPublic = typeof ValueEntryPublicSchema.infer

export const FeedbackScorePublicSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'category_name?': 'string',
  value: 'number >= -1000000000 & number <= 1000000000',
  'reason?': 'string',
  source: "'ui' | 'sdk' | 'online_scoring'",
  'source_queue_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'value_by_author?': type({ '[string]': ValueEntryPublicSchema }),
}).describe('Aggregated feedback scores from all spans in this trace, averaged by score name')

export type FeedbackScorePublic = typeof FeedbackScorePublicSchema.infer

export const SpanPublicSchema = type({
  'id?': 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'project_id?': 'string.uuid',
  'trace_id?': 'string.uuid',
  'parent_span_id?': 'string.uuid',
  'name?': 'string',
  'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringPublicSchema,
  'output?': JsonListStringPublicSchema,
  'metadata?': JsonListStringPublicSchema,
  'model?': 'string',
  'provider?': 'string',
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'usage?': type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  'error_info?': ErrorInfoPublicSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'feedback_scores?': type(FeedbackScorePublicSchema).array(),
  'comments?': type(CommentPublicSchema).array(),
  'total_estimated_cost?': 'number >= 0',
  'total_estimated_cost_version?': 'string',
  'duration?': type('number').describe(
    'Duration in milliseconds as a decimal number to support sub-millisecond precision',
  ),
  'ttft?': type('number').describe('Time to first token in milliseconds'),
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type SpanPublic = typeof SpanPublicSchema.infer

export const SpanPagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(SpanPublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type SpanPagePublic = typeof SpanPagePublicSchema.infer

export const FeedbackScoreBatchItemSchema = type({
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'project_id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'category_name?': 'string',
  value: 'number >= -1000000000 & number <= 1000000000',
  'reason?': 'string',
  source: "'ui' | 'sdk' | 'online_scoring'",
  'author?': 'string',
  'source_queue_id?': 'string.uuid',
  id: 'string.uuid',
})

export type FeedbackScoreBatchItem = typeof FeedbackScoreBatchItemSchema.infer

export const FeedbackScoreBatchSchema = type({
  scores: type(type(FeedbackScoreBatchItemSchema).array()).and(type('1 <= unknown[] <= 1000')),
})

export type FeedbackScoreBatch = typeof FeedbackScoreBatchSchema.infer

export const SpanSearchStreamRequestPublicSchema = type({
  'trace_id?': 'string.uuid',
  'project_name?': 'string',
  'project_id?': 'string.uuid',
  'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
  'filters?': type(SpanFilterPublicSchema).array(),
  'limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2000',
  ).describe('Max number of spans to be streamed'),
  'last_retrieved_id?': 'string.uuid',
  'truncate?': type('boolean').describe(
    'Truncate image included in either input, output or metadata',
  ),
  'exclude?': type(
    type
      .enumerated(
        'name',
        'type',
        'start_time',
        'end_time',
        'input',
        'output',
        'metadata',
        'model',
        'provider',
        'tags',
        'usage',
        'error_info',
        'created_at',
        'created_by',
        'last_updated_by',
        'feedback_scores',
        'comments',
        'total_estimated_cost',
        'total_estimated_cost_version',
        'duration',
        'ttft',
        'source',
        'environment',
      )
      .describe('Fields to exclude from the response'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Fields to exclude from the response'),
  'from_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Filter spans created from this time (ISO-8601 format).'),
  'to_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
  ),
})

export type SpanSearchStreamRequestPublic = typeof SpanSearchStreamRequestPublicSchema.infer

export const ExistenceResponseSchema = type({
  'exists?': type('boolean').describe(
    'Whether the project has at least one matching entity for the given scope',
  ),
})

export type ExistenceResponse = typeof ExistenceResponseSchema.infer

export const AttemptSchema = type({
  'status?': type("'running' | 'failed'").describe(
    'running: the run started and has not ended. failed: it ended without saving',
  ),
}).describe(
  "collecting only: the project's newest run when it is running or failed; omitted when it saved or there is none. The runbook's 'Reading topics' section tells the collecting cases apart",
)

export type Attempt = typeof AttemptSchema.infer

export const DayCountSchema = type({
  'day?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('A UTC date'),
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Traces created on the day'),
}).describe('One entry per day of the window, oldest first, today last')

export type DayCount = typeof DayCountSchema.infer

export const OtherStatsSchema = type({
  'series?': type(DayCountSchema)
    .array()
    .describe('One entry per day of the window, oldest first, today last'),
}).describe(
  "ready only: the traces per day with no topic, or with a topic that is no longer live. Add it to the topics' series for the project's total per day",
)

export type OtherStats = typeof OtherStatsSchema.infer

export const TopicStatsSchema = type({
  'id?': type('string.uuid').describe('The topic id, the value the traces filter uses'),
  'name?': type('string').describe("The topic's name"),
  'definition?': type('string').describe("What the topic's traces are about"),
  'born?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The UTC date the topic was made: for a discovery run's topics, the day the run started",
  ),
  'is_new?': type('boolean').describe("Born after the project's discovery run, in the last 7 days"),
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Traces of the topic in the window'),
  'share?': type('number').describe('count / total_traces, from 0 to 1, not rounded'),
  'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '1-based: topics by count, most first, then the earlier born, then the id',
  ),
  'series?': type(DayCountSchema)
    .array()
    .describe('One entry per day of the window, oldest first, today last'),
}).describe('The live topics in rank order; empty unless ready')

export type TopicStats = typeof TopicStatsSchema.infer

export const ProjectTopicsSchema = type({
  'status?': type("'disabled' | 'collecting' | 'ready' | 'too_large'").describe(
    'disabled: the workspace is not opted in to topics. collecting: the project has no topics yet. ready: topics with counts. too_large: the project has too many traces in the window to count; a retry answers the same',
  ),
  'today?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe("The UTC date of the request, the window's last day"),
  'window_from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe("The window's first UTC day, inclusive"),
  'last_run_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "When the project's last saved run (a discovery run or a nightly update) finished; omitted before the first one",
  ),
  'attempt?': AttemptSchema,
  'vectors_in_window?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('collecting only: traces with a vector in the window'),
  'min_vectors?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('collecting only: traces with a vector the discovery run needs'),
  'total_traces?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ready only: traces with a topic in the window, Other included'),
  'labelled_from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'ready only: the first day in the window with a labelled trace; earlier days are 0 because nothing was labelled. Omitted when the window has none',
  ),
  'topics?': type(TopicStatsSchema)
    .array()
    .describe('The live topics in rank order; empty unless ready'),
  'other?': OtherStatsSchema,
})

export type ProjectTopics = typeof ProjectTopicsSchema.infer

export const TraceUpdateSchema = type({
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null and project_id not specified, Default Project is assumed'),
  'project_id?': type('string.uuid').describe(
    'If null and project_name not specified, Default Project is assumed',
  ),
  'name?': 'string',
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringSchema,
  'output?': JsonListStringSchema,
  'metadata?': JsonListStringSchema,
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags'),
  'tags_to_add?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags to add'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags to add'),
  'tags_to_remove?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Tags to remove'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Tags to remove'),
  'error_info?': ErrorInfoSchema,
  'thread_id?': 'string',
  'ttft?': 'number',
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type TraceUpdate = typeof TraceUpdateSchema.infer

export const TraceBatchUpdateSchema = type({
  ids: type(type(type('string.uuid').describe('List of trace IDs to update (max 1000)')).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of trace IDs to update (max 1000)'),
  update: TraceUpdateSchema,
  'merge_tags?': type('boolean').describe(
    'If true, merge tags with existing tags instead of replacing them. Default: false',
  ),
}).describe('Request to batch update multiple traces')

export type TraceBatchUpdate = typeof TraceBatchUpdateSchema.infer

export const TraceThreadUpdateSchema = type({
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tags_to_add?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'tags_to_remove?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 50'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type TraceThreadUpdate = typeof TraceThreadUpdateSchema.infer

export const TraceThreadBatchUpdateSchema = type({
  ids: type(
    type(type('string.uuid').describe('List of thread model IDs to update (max 1000)')).array(),
  )
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of thread model IDs to update (max 1000)'),
  update: TraceThreadUpdateSchema,
  'merge_tags?': type('boolean').describe(
    'If true, merge tags with existing tags instead of replacing them. Default: false',
  ),
}).describe('Request to batch update multiple trace threads')

export type TraceThreadBatchUpdate = typeof TraceThreadBatchUpdateSchema.infer

export const TraceThreadBatchIdentifierSchema = type({
  'project_name?': 'string',
  'project_id?': 'string.uuid',
  'thread_id?': 'string',
  'thread_ids?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type TraceThreadBatchIdentifier = typeof TraceThreadBatchIdentifierSchema.infer

export const TraceWriteSchema = type({
  'id?': 'string.uuid',
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'name?': 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringWriteSchema,
  'output?': JsonListStringWriteSchema,
  'metadata?': JsonListStringWriteSchema,
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'error_info?': ErrorInfoWriteSchema,
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ttft?': type('number').describe('Time to first token in milliseconds'),
  'thread_id?': 'string',
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type TraceWrite = typeof TraceWriteSchema.infer

export const TraceBatchSchema = type({
  traces: type(type(TraceSchema).array()).and(type('1 <= unknown[] <= 1000')),
})

export type TraceBatch = typeof TraceBatchSchema.infer

export const TraceBatchWriteSchema = type({
  traces: type(type(TraceWriteSchema).array()).and(type('1 <= unknown[] <= 1000')),
})

export type TraceBatchWrite = typeof TraceBatchWriteSchema.infer

export const DeleteThreadFeedbackScoresSchema = type({
  project_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  thread_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  names: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'author?': 'string',
  'source_queue_id?': 'string.uuid',
})

export type DeleteThreadFeedbackScores = typeof DeleteThreadFeedbackScoresSchema.infer

export const DeleteTraceThreadsSchema = type({
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, project_id must be provided'),
  'project_id?': type('string.uuid').describe('If null, project_name must be provided'),
  thread_ids: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 1000')),
})

export type DeleteTraceThreads = typeof DeleteTraceThreadsSchema.infer

export const BatchDeleteByProjectSchema = type({
  ids: type(type(type('string.uuid').describe('Ids of the traces to delete')).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Ids of the traces to delete'),
  'project_id?': type('string.uuid').describe(
    "Optional. Scopes the deletion to this project. When omitted, each trace's owning project is resolved automatically and the trace is deleted under its full key, so a trace can be deleted without knowing its project.",
  ),
})

export type BatchDeleteByProject = typeof BatchDeleteByProjectSchema.infer

export const AnnotationQueueReferencePublicSchema = type({
  id: type('string.uuid').describe('Annotation queue ID'),
  name: type('string').describe('Annotation queue name'),
}).describe('Annotation queue reference with ID and name')

export type AnnotationQueueReferencePublic = typeof AnnotationQueueReferencePublicSchema.infer

export const CheckPublicSchema = type({
  'name?': "'TOPIC' | 'PII' | 'LLM_JUDGE' | 'PROMPT_INJECTION' | 'CUSTOM_CLASSIFIER'",
  'result?': "'passed' | 'failed'",
})

export type CheckPublic = typeof CheckPublicSchema.infer

export const ExperimentItemReferencePublicSchema = type({
  id: type('string.uuid').describe('Experiment ID'),
  name: type('string').describe('Experiment name'),
  dataset_id: type('string.uuid').describe('Dataset ID'),
  dataset_item_id: type('string.uuid').describe('Dataset Item ID'),
}).describe('Experiment reference with ID, name, dataset ID, and dataset item ID')

export type ExperimentItemReferencePublic = typeof ExperimentItemReferencePublicSchema.infer

export const GuardrailsValidationPublicSchema = type({
  'span_id?': 'string.uuid',
  'checks?': type(CheckPublicSchema).array(),
})

export type GuardrailsValidationPublic = typeof GuardrailsValidationPublicSchema.infer

export const TracePublicSchema = type({
  'id?': 'string.uuid',
  'project_id?': 'string.uuid',
  'name?': 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'input?': JsonListStringPublicSchema,
  'output?': JsonListStringPublicSchema,
  'metadata?': JsonListStringPublicSchema,
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'error_info?': ErrorInfoPublicSchema,
  'usage?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_by?': 'string',
  'feedback_scores?': type(FeedbackScorePublicSchema).array(),
  'span_feedback_scores?': type(FeedbackScorePublicSchema)
    .array()
    .describe('Aggregated feedback scores from all spans in this trace, averaged by score name'),
  'comments?': type(CommentPublicSchema).array(),
  'guardrails_validations?': type(GuardrailsValidationPublicSchema).array(),
  'total_estimated_cost?': 'number',
  'span_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'duration?': type('number').describe(
    'Duration in milliseconds as a decimal number to support sub-millisecond precision',
  ),
  'ttft?': type('number').describe('Time to first token in milliseconds'),
  'thread_id?': 'string',
  'visibility_mode?': "'default' | 'hidden'",
  'llm_span_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'has_tool_spans?': 'boolean',
  'providers?': type(
    type('string').describe(
      'List of unique provider names from all spans in this trace, sorted alphabetically',
    ),
  )
    .array()
    .describe('List of unique provider names from all spans in this trace, sorted alphabetically'),
  'experiment?': ExperimentItemReferencePublicSchema,
  'annotation_queues?': type(AnnotationQueueReferencePublicSchema)
    .array()
    .describe('Annotation queues this trace is currently an item of'),
  'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
  'environment?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type TracePublic = typeof TracePublicSchema.infer

export const TraceThreadSchema = type({
  'id?': 'string',
  'project_id?': 'string.uuid',
  'thread_model_id?': 'string.uuid',
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration?': 'number',
  'first_message?': JsonListStringSchema,
  'last_message?': JsonListStringSchema,
  'feedback_scores?': type(FeedbackScoreSchema).array(),
  'status?': "'active' | 'inactive'",
  'number_of_messages?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_estimated_cost?': 'number',
  'usage?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'comments?': type(CommentSchema).array(),
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'annotation_queues?': type(AnnotationQueueReferenceSchema)
    .array()
    .describe('Annotation queues this thread is currently an item of'),
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'environment?': 'string',
})

export type TraceThread = typeof TraceThreadSchema.infer

export const TraceThreadIdentifierSchema = type({
  'project_name?': 'string',
  'project_id?': 'string.uuid',
  thread_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'truncate?': 'boolean',
})

export type TraceThreadIdentifier = typeof TraceThreadIdentifierSchema.infer

export const TraceThreadPageSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(TraceThreadSchema).array(),
  'sortableBy?': 'string[]',
})

export type TraceThreadPage = typeof TraceThreadPageSchema.infer

export const TracePagePublicSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type(TracePublicSchema).array(),
  'sortableBy?': 'string[]',
})

export type TracePagePublic = typeof TracePagePublicSchema.infer

export const FeedbackScoreBatchItemThreadSchema = type({
  'project_name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('If null, the default project is used'),
  'project_id?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'category_name?': 'string',
  value: 'number >= -1000000000 & number <= 1000000000',
  'reason?': 'string',
  source: "'ui' | 'sdk' | 'online_scoring'",
  'author?': 'string',
  'source_queue_id?': 'string.uuid',
  thread_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type FeedbackScoreBatchItemThread = typeof FeedbackScoreBatchItemThreadSchema.infer

export const FeedbackScoreBatchThreadSchema = type({
  scores: type(type(FeedbackScoreBatchItemThreadSchema).array()).and(
    type('1 <= unknown[] <= 1000'),
  ),
})

export type FeedbackScoreBatchThread = typeof FeedbackScoreBatchThreadSchema.infer

export const TraceThreadSearchStreamRequestSchema = type({
  'project_name?': 'string',
  'project_id?': 'string.uuid',
  'filters?': type(TraceThreadFilterSchema).array(),
  'last_retrieved_thread_model_id?': 'string.uuid',
  'limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2000',
  ).describe('Max number of trace thread to be streamed'),
  'truncate?': type('boolean').describe('Truncate input, output and metadata to slim payloads'),
  'strip_attachments?': type('boolean').describe(
    'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
  ),
  'from_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Filter trace threads created from this time (ISO-8601 format).'),
  'to_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
  ),
})

export type TraceThreadSearchStreamRequest = typeof TraceThreadSearchStreamRequestSchema.infer

export const TraceSearchStreamRequestPublicSchema = type({
  'project_name?': 'string',
  'project_id?': 'string.uuid',
  'filters?': type(TraceFilterPublicSchema).array(),
  'last_retrieved_id?': 'string.uuid',
  'limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2000',
  ).describe('Max number of traces to be streamed'),
  'truncate?': type('boolean').describe('Truncate input, output and metadata to slim payloads'),
  'strip_attachments?': type('boolean').describe(
    'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
  ),
  'exclude?': type(
    type
      .enumerated(
        'name',
        'start_time',
        'end_time',
        'input',
        'output',
        'metadata',
        'tags',
        'error_info',
        'usage',
        'created_at',
        'created_by',
        'last_updated_by',
        'feedback_scores',
        'span_feedback_scores',
        'comments',
        'guardrails_validations',
        'total_estimated_cost',
        'span_count',
        'llm_span_count',
        'has_tool_spans',
        'duration',
        'ttft',
        'thread_id',
        'visibility_mode',
        'providers',
        'experiment',
        'annotation_queues',
        'source',
        'environment',
      )
      .describe('Fields to exclude from the response'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Fields to exclude from the response'),
  'from_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Filter traces created from this time (ISO-8601 format).'),
  'to_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
  ),
})

export type TraceSearchStreamRequestPublic = typeof TraceSearchStreamRequestPublicSchema.infer

export const ViewInputSchema = type({
  kind: type("'query'").describe('Source type'),
  query_id: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('The saved query to run'),
  'columns?': type({
    '[string]': type('string').describe(
      'The columns the author saw when it ran the query, name to type. Informational',
    ),
  }).describe('The columns the author saw when it ran the query, name to type. Informational'),
}).describe(
  'A data source of a view; the host resolves it and passes the result under the input name',
)

export type ViewInput = typeof ViewInputSchema.infer

export const ViewVersionSchema = type({
  'view_id?': 'string.uuid',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'author?': "'user' | 'ollie' | 'agent'",
  'summary?': 'string',
  'type?': "'html'",
  'engine_version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTML contract version the view was written against',
  ),
  'inputs?': type({ '[string]': ViewInputSchema }),
  'libraries?': type(
    type('string').describe(
      'Libraries the host loads before the view runs; omitted when it uses none',
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Libraries the host loads before the view runs; omitted when it uses none'),
  'html?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
}).describe('An immutable version of a view')

export type ViewVersion = typeof ViewVersionSchema.infer

export const ViewSchema = type({
  'id?': 'string.uuid',
  'area?': "'widget'",
  'name?': 'string',
  'description?': 'string',
  'current_version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'last_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': 'string',
  'version?': ViewVersionSchema,
}).describe('A generated view and the version that renders')

export type View = typeof ViewSchema.infer

export const ViewCreateSchema = type({
  area: type("'widget'").describe('The content area the view is written for; fixed after creation'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  'summary?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('What the first version shows, one line'),
  'author?': type("'user' | 'ollie' | 'agent'").describe(
    'Who produced the version: user (default), ollie or agent. Informational only',
  ),
  type: type("'html'").describe('View type'),
  engine_version: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('HTML contract version the view was written against'),
  'libraries?': type(
    type(
      type('string')
        .and(/^[a-z][a-z0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Libraries the host loads before the view runs; none when omitted'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 10'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Libraries the host loads before the view runs; none when omitted'),
  inputs: type({ '[string]': ViewInputSchema }).describe(
    'Input name to data source, one or several; the view receives one data object with a key per input',
  ),
  html: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000000 || ctx.mustBe('at most 1000000 characters'))
    .describe('The view: HTML, CSS and script rendered in a sandboxed iframe'),
})

export type ViewCreate = typeof ViewCreateSchema.infer

export const ViewVersionCreateSchema = type({
  'summary?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('What changed, one line'),
  'author?': type("'user' | 'ollie' | 'agent'").describe(
    'Who produced the version: user (default), ollie or agent. Informational only',
  ),
  type: type("'html'").describe('View type'),
  engine_version: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('HTML contract version the view was written against'),
  'libraries?': type(
    type(
      type('string')
        .and(/^[a-z][a-z0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Libraries the host loads before the view runs; none when omitted'),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 10'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Libraries the host loads before the view runs; none when omitted'),
  inputs: type({ '[string]': ViewInputSchema }).describe(
    'Input name to data source, one or several; the view receives one data object with a key per input',
  ),
  html: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000000 || ctx.mustBe('at most 1000000 characters'))
    .describe('The view: HTML, CSS and script rendered in a sandboxed iframe'),
})

export type ViewVersionCreate = typeof ViewVersionCreateSchema.infer

export const ViewVersionSummarySchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'author?': "'user' | 'ollie' | 'agent'",
  'summary?': type('string').describe('Change summary; omitted when the author gave none'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
}).describe('A version of a view without its HTML')

export type ViewVersionSummary = typeof ViewVersionSummarySchema.infer

export const ViewVersionPageSchema = type({
  'content?': type(ViewVersionSummarySchema).array(),
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of versions in this page',
  ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe("A page of a view's versions, newest first")

export type ViewVersionPage = typeof ViewVersionPageSchema.infer

export const ViewCurrentVersionSchema = type({
  version: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('An existing version number of the view, starting at 1'),
}).describe('The version to make current')

export type ViewCurrentVersion = typeof ViewCurrentVersionSchema.infer

export const ViewUpdateSchema = type({
  'name?': type('string')
    .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Omit to keep the description; an empty or blank string clears it'),
})

export type ViewUpdate = typeof ViewUpdateSchema.infer

export const WelcomeWizardTrackingSchema = type({
  'completed?': type('boolean').describe('Whether the welcome wizard has been completed'),
})

export type WelcomeWizardTracking = typeof WelcomeWizardTrackingSchema.infer

export const WelcomeWizardSubmissionSchema = type({
  'role?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Optional user role'),
  'integrations?': type(type('string').describe('List of integrations the user selected'))
    .array()
    .describe('List of integrations the user selected'),
  'email?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional user email'),
  'join_beta_program?': type('boolean').describe('Whether user wants to join beta programs'),
})

export type WelcomeWizardSubmission = typeof WelcomeWizardSubmissionSchema.infer

export const PermissionSchema = type({ 'permissionName?': 'string', 'permissionValue?': 'string' })

export type Permission = typeof PermissionSchema.infer

export const WorkspaceUserPermissionsSchema = type({
  'userName?': 'string',
  'workspaceName?': 'string',
  'permissions?': type(PermissionSchema).array(),
})

export type WorkspaceUserPermissions = typeof WorkspaceUserPermissionsSchema.infer

export const WorkspaceMetricsSummaryRequestSchema = type({
  'project_ids?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  interval_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  interval_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_before_end?': 'boolean',
})

export type WorkspaceMetricsSummaryRequest = typeof WorkspaceMetricsSummaryRequestSchema.infer

export const DataPointDoubleSchema = type({
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'value?': 'number',
})

export type DataPointDouble = typeof DataPointDoubleSchema.infer

export const WorkspaceMetricResponseSchema = type({ 'results?': type(ResultSchema).array() })

export type WorkspaceMetricResponse = typeof WorkspaceMetricResponseSchema.infer

export const WorkspaceMetricRequestSchema = type({
  'project_ids?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'name?': 'string',
  interval_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  interval_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_before_end?': 'boolean',
})

export type WorkspaceMetricRequest = typeof WorkspaceMetricRequestSchema.infer

export const WorkspaceConfigurationSchema = type({
  'timeout_to_mark_thread_as_inactive?': type('string').describe(
    'Duration in ISO-8601 format (e.g., PT30M for 30 minutes, PT2H for 2 hours, P1D for 1 day). Minimum precision supported is seconds, please use a duration with seconds precision or higher. Also, the max duration allowed is 7 days.',
  ),
  'truncation_on_tables?': type('boolean').describe(
    'Enable or disable data truncation in table views. When disabled, the frontend will limit pagination to prevent performance issues. Default: true (truncation enabled).',
  ),
  'color_map?': type({
    '[string]': type('string').describe(
      'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
    ),
  }).describe(
    'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
  ),
})

export type WorkspaceConfiguration = typeof WorkspaceConfigurationSchema.infer

export const BreakdownConfigSchema = type({
  'field?': type(
    "'none' | 'tags' | 'metadata' | 'name' | 'error_info' | 'error_type' | 'model' | 'provider' | 'type' | 'guardrail_name'",
  ).describe(
    'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
  ),
  'metadata_key?': 'string',
  'sub_metric?': 'string',
})

export type BreakdownConfig = typeof BreakdownConfigSchema.infer

export const WorkspaceSpanMetricRequestSchema = type({
  'project_ids?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'metric_type?': type.enumerated(
    'FEEDBACK_SCORES',
    'TRACE_COUNT',
    'TOKEN_USAGE',
    'DURATION',
    'COST',
    'GUARDRAILS_FAILED_COUNT',
    'THREAD_COUNT',
    'THREAD_DURATION',
    'THREAD_FEEDBACK_SCORES',
    'SPAN_FEEDBACK_SCORES',
    'SPAN_COUNT',
    'SPAN_DURATION',
    'SPAN_TOKEN_USAGE',
    'TRACE_AVERAGE_DURATION',
    'TRACE_ERROR_RATE',
    'SPAN_AVERAGE_DURATION',
    'SPAN_COST',
    'SPAN_ERROR_RATE',
    'THREAD_AVERAGE_DURATION',
    'THREAD_COST',
  ),
  'interval?': "'HOURLY' | 'DAILY' | 'WEEKLY' | 'TOTAL'",
  'breakdown?': BreakdownConfigSchema,
  'filters?': type(SpanFilterSchema).array(),
  interval_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'interval_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_before_end?': 'boolean',
})

export type WorkspaceSpanMetricRequest = typeof WorkspaceSpanMetricRequestSchema.infer

export const WorkspaceTokenUsageNamesRequestSchema = type({
  'project_ids?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
})

export type WorkspaceTokenUsageNamesRequest = typeof WorkspaceTokenUsageNamesRequestSchema.infer

export const WorkspaceMetricsSummaryResponseSchema = type({
  'results?': type(ResultSchema).array(),
})

export type WorkspaceMetricsSummaryResponse = typeof WorkspaceMetricsSummaryResponseSchema.infer

export const getOauthAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      client_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      redirect_uri: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'response_type?': 'string',
      'code_challenge?': 'string',
      'code_challenge_method?': 'string',
      'resource?': 'string',
      'state?': 'string',
    })['~standard'],
  },
})

export const postOauthAuthorizeHandler = defineHandler({
  json: { '~standard': ConsentRequestSchema['~standard'] },
  response: { '~standard': ConsentResponseSchema['~standard'] },
})

export const getOauthAuthorizeContextHandler = defineHandler({
  query: {
    '~standard': type({
      client_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      redirect_uri: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': AuthorizeContextSchema['~standard'] },
})

export const postOauthRegisterHandler = defineHandler({
  json: { '~standard': ClientRegistrationRequestSchema['~standard'] },
  response: { '~standard': ClientRegistrationResponseSchema['~standard'] },
})

export const postOauthRevokeHandler = defineHandler({
  form: { '~standard': type({ 'token?': 'string', 'client_id?': 'string' })['~standard'] },
})

export const postOauthTokenHandler = defineHandler({
  form: {
    '~standard': type({
      'grant_type?': 'string',
      'code?': 'string',
      'redirect_uri?': 'string',
      'client_id?': 'string',
      'code_verifier?': 'string',
      'refresh_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': TokenResponseSchema['~standard'] },
})

export const getWellKnownOauthAuthorizationServerHandler = defineHandler({
  response: { '~standard': AuthorizationServerMetadataSchema['~standard'] },
})

export const postOpikAuthOauthHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: { '~standard': ValidatedTokenSchema['~standard'] },
})

export const postV1InternalAgentInsightsEnrollmentHandler = defineHandler({
  json: { '~standard': RequestSchema['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})

export const postV1InternalAnalyticsQueriesProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  json: { '~standard': AnalyticsQueryRequestSchema['~standard'] },
  response: { '~standard': AnalyticsQueryResponseSchema['~standard'] },
})

export const postV1InternalAnalyticsQueriesHandler = defineHandler({
  json: { '~standard': ScopedAnalyticsQueryRequestSchema['~standard'] },
  response: { '~standard': AnalyticsQueryResponseSchema['~standard'] },
})

export const postV1InternalDashboardSavedQueriesHandler = defineHandler({
  json: { '~standard': DashboardSavedQuerySchema['~standard'] },
  response: { '~standard': DashboardSavedQuerySchema['~standard'] },
})

export const getV1InternalDashboardSavedQueriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DashboardSavedQuerySchema['~standard'] },
})

export const postV1InternalTopicsProjectsProjectIdResetHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      workspace_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
})

export const postV1InternalTopicsResetHandler = defineHandler({
  query: {
    '~standard': type({
      workspace_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
})

export const postV1InternalTopicsProjectsProjectIdRunHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      workspace_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'night?': 'string',
      'ignore_backfill?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postV1InternalTopicsProjectsProjectIdNightHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      workspace_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'night?': 'string',
    })['~standard'],
  },
})

export const postV1InternalUsageProjectsHandler = defineHandler({
  json: { '~standard': UsageProjectsRequestSchema['~standard'] },
  response: { '~standard': UsageProjectsResponseSchema['~standard'] },
})

export const getV1InternalUsageBiDatasetsHandler = defineHandler({
  response: { '~standard': BiInformationResponseSchema['~standard'] },
})

export const getV1InternalUsageBiExperimentsHandler = defineHandler({
  response: { '~standard': BiInformationResponseSchema['~standard'] },
})

export const getV1InternalUsageBiSpansHandler = defineHandler({
  response: { '~standard': BiInformationResponseSchema['~standard'] },
})

export const getV1InternalUsageWorkspaceSpanCountsBreakdownHandler = defineHandler({
  response: { '~standard': UsageByWorkspaceProjectUserResponseSchema['~standard'] },
})

export const getV1InternalUsageWorkspaceSpanCountsHandler = defineHandler({
  response: { '~standard': SpansCountResponseSchema['~standard'] },
})

export const getV1InternalUsageBiTracesHandler = defineHandler({
  response: { '~standard': BiInformationResponseSchema['~standard'] },
})

export const getV1InternalUsageWorkspaceTraceCountsHandler = defineHandler({
  response: { '~standard': TraceCountResponseSchema['~standard'] },
})

export const postV1PrivateAgentConfigsBlueprintsHandler = defineHandler({
  json: { '~standard': AgentConfigCreateWriteSchema['~standard'] },
})

export const patchV1PrivateAgentConfigsBlueprintsHandler = defineHandler({
  json: { '~standard': AgentConfigCreateWriteSchema['~standard'] },
})

export const postV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ project_id: 'string.uuid', mask_id: 'string.uuid' })['~standard'],
    },
  },
)

export const postV1PrivateAgentConfigsBlueprintsEnvironmentsHandler = defineHandler({
  json: { '~standard': AgentConfigEnvUpdateSchema['~standard'] },
})

export const getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler =
  defineHandler({
    param: { '~standard': type({ env_name: 'string', project_id: 'string.uuid' })['~standard'] },
    query: { '~standard': type({ 'mask_id?': 'string.uuid' })['~standard'] },
    response: { '~standard': AgentBlueprintPublicSchema['~standard'] },
  })

export const putV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler =
  defineHandler({
    param: { '~standard': type({ env_name: 'string', project_id: 'string.uuid' })['~standard'] },
    json: { '~standard': AgentConfigEnvSetByNameSchema['~standard'] },
  })

export const deleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler =
  defineHandler({
    param: { '~standard': type({ env_name: 'string', project_id: 'string.uuid' })['~standard'] },
  })

export const getV1PrivateAgentConfigsBlueprintsBlueprintIdHandler = defineHandler({
  param: { '~standard': type({ blueprint_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'mask_id?': 'string.uuid' })['~standard'] },
  response: { '~standard': AgentBlueprintPublicSchema['~standard'] },
})

export const getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', project_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'mask_id?': 'string.uuid' })['~standard'] },
  response: { '~standard': AgentBlueprintPublicSchema['~standard'] },
})

export const getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': BlueprintPageHistorySchema['~standard'] },
})

export const getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasHandler = defineHandler({
  param: { '~standard': type({ blueprint_id: 'string.uuid' })['~standard'] },
  response: { '~standard': AgentBlueprintPublicSchema['~standard'] },
})

export const getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'mask_id?': 'string.uuid' })['~standard'] },
  response: { '~standard': AgentBlueprintPublicSchema['~standard'] },
})

export const postV1PrivateAgentConfigsBlueprintsRemoveKeysHandler = defineHandler({
  json: { '~standard': AgentConfigRemoveValuesSchema['~standard'] },
})

export const getV1PrivateAgentInsightsJobsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  response: { '~standard': AgentInsightsJobSchema['~standard'] },
})

export const postV1PrivateAgentInsightsJobsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  response: { '~standard': AgentInsightsJobSchema['~standard'] },
})

export const patchV1PrivateAgentInsightsJobsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  json: { '~standard': AgentInsightsJobUpdateSchema['~standard'] },
  response: { '~standard': AgentInsightsJobSchema['~standard'] },
})

export const postV1PrivateAgentInsightsJobsProjectIdTriggerHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
})

export const putV1PrivateAgentInsightsJobsProjectIdGuidanceHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  json: { '~standard': AgentInsightsGuidanceUpdateSchema['~standard'] },
  response: { '~standard': AgentInsightsJobSchema['~standard'] },
})

export const getV1PrivateAgentInsightsIssuesHandler = defineHandler({
  query: {
    '~standard': type({
      project_id: 'string.uuid',
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'status?': "'open' | 'resolved' | 'closed'",
      'severity?': "'critical' | 'high' | 'medium' | 'low'",
      'sorting?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': AgentInsightsIssuePageSchema['~standard'] },
})

export const postV1PrivateAgentInsightsIssuesHandler = defineHandler({
  json: { '~standard': AgentInsightsReportSchema['~standard'] },
})

export const getV1PrivateAgentInsightsIssuesIssueIdHandler = defineHandler({
  param: { '~standard': type({ issue_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      project_id: 'string.uuid',
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': AgentInsightsIssueWithDetailsSchema['~standard'] },
})

export const patchV1PrivateAgentInsightsIssuesIssueIdHandler = defineHandler({
  param: { '~standard': type({ issue_id: 'string.uuid' })['~standard'] },
  json: { '~standard': AgentInsightsIssueUpdateSchema['~standard'] },
})

export const getV1PrivateAlertsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': AlertPagePublicSchema['~standard'] },
})

export const postV1PrivateAlertsHandler = defineHandler({
  json: { '~standard': AlertWriteSchema['~standard'] },
})

export const postV1PrivateAlertsDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const getV1PrivateAlertsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': AlertPublicSchema['~standard'] },
})

export const putV1PrivateAlertsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': AlertWriteSchema['~standard'] },
})

export const getV1PrivateAlertsWebhooksExamplesHandler = defineHandler({
  query: { '~standard': type({ 'alert_type?': "'general' | 'slack' | 'pagerduty'" })['~standard'] },
  response: { '~standard': WebhookExamplesSchema['~standard'] },
})

export const postV1PrivateAlertsWebhooksTestsHandler = defineHandler({
  json: { '~standard': AlertWriteSchema['~standard'] },
  response: { '~standard': WebhookTestResultSchema['~standard'] },
})

export const postV1PrivateAnalyticsQueriesHandler = defineHandler({
  json: { '~standard': ScopedAnalyticsQueryRequestSchema['~standard'] },
  response: { '~standard': AnalyticsQueryResponseSchema['~standard'] },
})

export const postV1PrivateAnnotationQueuesIdItemsAddHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': AnnotationQueueItemIdsSchema['~standard'] },
})

export const getV1PrivateAnnotationQueuesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe(
        'Filter annotation queues by name (partial match, case insensitive)',
      ),
      'filters?': 'string',
      'sorting?': 'string',
    })['~standard'],
  },
  response: { '~standard': AnnotationQueuePagePublicSchema['~standard'] },
})

export const postV1PrivateAnnotationQueuesHandler = defineHandler({
  json: { '~standard': AnnotationQueueWriteSchema['~standard'] },
})

export const postV1PrivateAnnotationQueuesBatchHandler = defineHandler({
  json: { '~standard': AnnotationQueueBatchWriteSchema['~standard'] },
})

export const postV1PrivateAnnotationQueuesDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const getV1PrivateAnnotationQueuesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': AnnotationQueuePublicSchema['~standard'] },
})

export const patchV1PrivateAnnotationQueuesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': AnnotationQueueUpdateSchema['~standard'] },
})

export const getV1PrivateAnnotationQueuesQueueIdLocksHandler = defineHandler({
  param: { '~standard': type({ queueId: 'string.uuid' })['~standard'] },
  response: { '~standard': LocksResponseSchema['~standard'] },
})

export const putV1PrivateAnnotationQueuesQueueIdItemsItemIdLockHandler = defineHandler({
  param: { '~standard': type({ queueId: 'string.uuid', itemId: 'string.uuid' })['~standard'] },
  response: { '~standard': LockResponseSchema['~standard'] },
})

export const postV1PrivateAnnotationQueuesIdItemsDeleteHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': AnnotationQueueItemIdsSchema['~standard'] },
})

export const postV1PrivateAnnotationQueuesIdItemsSearchHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': AnnotationQueueItemIdsPublicSchema['~standard'] },
  response: { '~standard': AnnotationQueueItemsPublicSchema['~standard'] },
})

export const putV1PrivateAssertionResultsHandler = defineHandler({
  json: { '~standard': AssertionResultBatchSchema['~standard'] },
})

export const getV1PrivateAttachmentListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      project_id: 'string.uuid',
      entity_type: "'trace' | 'span'",
      entity_id: 'string.uuid',
      path: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': AttachmentPageSchema['~standard'] },
})

export const postV1PrivateAttachmentUploadCompleteHandler = defineHandler({
  json: { '~standard': CompleteMultipartUploadRequestSchema['~standard'] },
})

export const postV1PrivateAttachmentDeleteHandler = defineHandler({
  json: { '~standard': CompleteMultipartUploadRequestSchema['~standard'] },
})

export const getV1PrivateAttachmentDownloadHandler = defineHandler({
  query: {
    '~standard': type({
      'workspace_name?': 'string',
      container_id: 'string.uuid',
      entity_type: "'trace' | 'span'",
      entity_id: 'string.uuid',
      file_name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      mime_type: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
})

export const postV1PrivateAttachmentUploadStartHandler = defineHandler({
  json: { '~standard': StartMultipartUploadRequestSchema['~standard'] },
  response: { '~standard': StartMultipartUploadResponseSchema['~standard'] },
})

export const putV1PrivateAttachmentUploadHandler = defineHandler({
  query: {
    '~standard': type({
      file_name: 'string',
      'project_name?': type('string')
        .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
        .describe('If null, the default project is used'),
      'mime_type?': 'string',
      entity_type: "'trace' | 'span'",
      entity_id: 'string.uuid',
    })['~standard'],
  },
})

export const postV1PrivateAuthHandler = defineHandler({
  json: { '~standard': AuthDetailsHolderSchema['~standard'] },
})

export const getV1PrivateAuthWorkspaceHandler = defineHandler({
  response: { '~standard': WorkspaceNameHolderSchema['~standard'] },
})

export const getV1PrivateAutomationsEvaluatorsHandler = defineHandler({
  query: {
    '~standard': type({
      'project_id?': 'string.uuid',
      'id?': type('string').describe(
        'Filter automation rules with rule ID containing this value (partial match, like %id%)',
      ),
      'name?': type('string').describe(
        'Filter automation rule evaluators by name (partial match, case insensitive)',
      ),
      'filters?': 'string',
      'sorting?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': AutomationRuleEvaluatorPagePublicSchema['~standard'] },
})

export const postV1PrivateAutomationsEvaluatorsHandler = defineHandler({
  json: { '~standard': AutomationRuleEvaluatorWriteSchema['~standard'] },
})

export const postV1PrivateAutomationsEvaluatorsDeleteHandler = defineHandler({
  query: { '~standard': type({ 'project_id?': 'string.uuid' })['~standard'] },
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const getV1PrivateAutomationsEvaluatorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'project_id?': 'string.uuid' })['~standard'] },
  response: { '~standard': AutomationRuleEvaluatorPublicSchema['~standard'] },
})

export const patchV1PrivateAutomationsEvaluatorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': AutomationRuleEvaluatorUpdateSchema['~standard'] },
})

export const getV1PrivateAutomationsEvaluatorsIdLogsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'trace_id?': type('string.uuid').describe('Only the logs about this trace'),
    })['~standard'],
  },
  response: { '~standard': LogPageSchema['~standard'] },
})

export const getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesHandler = defineHandler({
  param: { '~standard': type({ trace_id: 'string.uuid' })['~standard'] },
  response: { '~standard': OnlineScoringStatusListSchema['~standard'] },
})

export const postV1PrivateChatCompletionsHandler = defineHandler({
  json: { '~standard': ChatCompletionRequestSchema['~standard'] },
  response: { '~standard': ChatCompletionResponseSchema['~standard'] },
})

export const getV1PrivateDashboardsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe(
        'Filter dashboards by name (partial match, case insensitive)',
      ),
      'project_id?': 'string.uuid',
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': DashboardPagePublicSchema['~standard'] },
})

export const postV1PrivateDashboardsHandler = defineHandler({
  json: { '~standard': DashboardWriteSchema['~standard'] },
  response: { '~standard': DashboardPublicSchema['~standard'] },
})

export const getV1PrivateDashboardsDashboardIdHandler = defineHandler({
  param: { '~standard': type({ dashboardId: 'string.uuid' })['~standard'] },
  response: { '~standard': DashboardPublicSchema['~standard'] },
})

export const deleteV1PrivateDashboardsDashboardIdHandler = defineHandler({
  param: { '~standard': type({ dashboardId: 'string.uuid' })['~standard'] },
})

export const patchV1PrivateDashboardsDashboardIdHandler = defineHandler({
  param: { '~standard': type({ dashboardId: 'string.uuid' })['~standard'] },
  json: { '~standard': DashboardUpdatePublicSchema['~standard'] },
  response: { '~standard': DashboardPublicSchema['~standard'] },
})

export const postV1PrivateDashboardsDeleteBatchHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const postV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryHandler = defineHandler({
  param: { '~standard': type({ dashboardId: 'string.uuid', widgetId: 'string' })['~standard'] },
  json: { '~standard': DashboardWidgetQueryRequestSchema['~standard'] },
  response: { '~standard': AnalyticsQueryResponseSchema['~standard'] },
})

export const postV1PrivateDatasetsIdItemsChangesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'override?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DatasetItemChangesPublicSchema['~standard'] },
  response: { '~standard': DatasetVersionPublicSchema['~standard'] },
})

export const patchV1PrivateDatasetsItemsBatchHandler = defineHandler({
  json: { '~standard': DatasetItemBatchUpdateSchema['~standard'] },
})

export const getV1PrivateDatasetsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'with_experiments_only?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'with_optimizations_only?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'prompt_id?': 'string.uuid',
      'project_id?': 'string.uuid',
      'name?': type('string').describe('Filter datasets by name (partial match, case insensitive)'),
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatasetPagePublicSchema['~standard'] },
})

export const postV1PrivateDatasetsHandler = defineHandler({
  json: { '~standard': DatasetWriteSchema['~standard'] },
})

export const putV1PrivateDatasetsItemsHandler = defineHandler({
  json: { '~standard': DatasetItemBatchWriteSchema['~standard'] },
})

export const postV1PrivateDatasetsItemsFromCsvHandler = defineHandler({
  form: { '~standard': type({ file: type({}), dataset_id: 'string.uuid' })['~standard'] },
})

export const postV1PrivateDatasetsItemsFromJsonHandler = defineHandler({
  form: {
    '~standard': type({ file: type({}), dataset_id: 'string.uuid', format: "'json' | 'jsonl'" })[
      '~standard'
    ],
  },
})

export const postV1PrivateDatasetsDatasetIdItemsFromSpansHandler = defineHandler({
  param: { '~standard': type({ dataset_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateDatasetItemsFromSpansRequestSchema['~standard'] },
})

export const postV1PrivateDatasetsDatasetIdItemsFromTracesHandler = defineHandler({
  param: { '~standard': type({ dataset_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateDatasetItemsFromTracesRequestSchema['~standard'] },
})

export const getV1PrivateDatasetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DatasetPublicSchema['~standard'] },
})

export const putV1PrivateDatasetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DatasetUpdateSchema['~standard'] },
})

export const deleteV1PrivateDatasetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const postV1PrivateDatasetsDeleteHandler = defineHandler({
  json: { '~standard': DatasetIdentifierSchema['~standard'] },
})

export const postV1PrivateDatasetsItemsDeleteHandler = defineHandler({
  json: { '~standard': DatasetItemsDeleteSchema['~standard'] },
})

export const postV1PrivateDatasetsDeleteBatchHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const getV1PrivateDatasetsExportJobsJobIdDownloadHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string.uuid' })['~standard'] },
})

export const postV1PrivateDatasetsIdExpansionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DatasetExpansionWriteSchema['~standard'] },
  response: { '~standard': DatasetExpansionResponseSchema['~standard'] },
})

export const getV1PrivateDatasetsIdItemsExperimentsItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
        .describe(
          'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
        ),
      'experiment_ids?': type('string').describe(
        'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
      ),
      'dataset_versions?': type('string').describe(
        "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
      ),
      'filters?': 'string',
      'sorting?': 'string',
      'search?': 'string',
      'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Truncate image included in either input, output or metadata'),
    })['~standard'],
  },
  response: { '~standard': DatasetItemPageCompareSchema['~standard'] },
})

export const postV1PrivateDatasetsRetrieveHandler = defineHandler({
  json: { '~standard': DatasetIdentifierPublicSchema['~standard'] },
  response: { '~standard': DatasetPublicSchema['~standard'] },
})

export const getV1PrivateDatasetsIdItemsExperimentsItemsStatsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ experiment_ids: 'string', 'filters?': 'string' })['~standard'] },
  response: { '~standard': ProjectStatsPublicSchema['~standard'] },
})

export const getV1PrivateDatasetsExportJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string.uuid' })['~standard'] },
  response: { '~standard': DatasetExportJobPublicSchema['~standard'] },
})

export const getV1PrivateDatasetsExportJobsHandler = defineHandler({
  response: { '~standard': type(DatasetExportJobPublicSchema).array()['~standard'] },
})

export const getV1PrivateDatasetsItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string.uuid' })['~standard'] },
  response: { '~standard': DatasetItemPublicSchema['~standard'] },
})

export const patchV1PrivateDatasetsItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string.uuid' })['~standard'] },
  json: { '~standard': DatasetItemWriteSchema['~standard'] },
})

export const getV1PrivateDatasetsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'version?': type('string').describe('Version hash or tag to fetch specific dataset version'),
      'filters?': 'string',
      'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Truncate image included in either input, output or metadata'),
    })['~standard'],
  },
  response: { '~standard': DatasetItemPagePublicSchema['~standard'] },
})

export const getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'experiment_ids?': 'string' })['~standard'] },
  response: { '~standard': PageColumnsSchema['~standard'] },
})

export const putV1PrivateDatasetsExportJobsJobIdMarkViewedHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string.uuid' })['~standard'] },
})

export const postV1PrivateDatasetsIdExportHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DatasetExportJobPublicSchema['~standard'] },
})

export const postV1PrivateDatasetsItemsExperimentsItemsStreamHandler = defineHandler({
  json: { '~standard': DatasetExperimentItemStreamRequestSchema['~standard'] },
})

export const postV1PrivateDatasetsItemsStreamHandler = defineHandler({
  json: { '~standard': DatasetItemStreamRequestSchema['~standard'] },
})

export const getV1PrivateDatasetsIdVersionsDiffHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DatasetVersionDiffSchema['~standard'] },
})

export const postV1PrivateDatasetsIdVersionsHashVersionHashTagsHandler = defineHandler({
  param: { '~standard': type({ versionHash: 'string', id: 'string.uuid' })['~standard'] },
  json: { '~standard': DatasetVersionTagSchema['~standard'] },
})

export const deleteV1PrivateDatasetsIdVersionsVersionHashTagsTagHandler = defineHandler({
  param: {
    '~standard': type({ versionHash: 'string', tag: 'string', id: 'string.uuid' })['~standard'],
  },
})

export const getV1PrivateDatasetsIdVersionsHashVersionHashHandler = defineHandler({
  param: { '~standard': type({ versionHash: 'string', id: 'string.uuid' })['~standard'] },
  response: { '~standard': DatasetVersionPublicSchema['~standard'] },
})

export const patchV1PrivateDatasetsIdVersionsHashVersionHashHandler = defineHandler({
  param: { '~standard': type({ versionHash: 'string', id: 'string.uuid' })['~standard'] },
  json: { '~standard': DatasetVersionUpdatePublicSchema['~standard'] },
  response: { '~standard': DatasetVersionPublicSchema['~standard'] },
})

export const getV1PrivateDatasetsIdVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': DatasetVersionPagePublicSchema['~standard'] },
})

export const postV1PrivateDatasetsIdVersionsRestoreHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DatasetVersionRestorePublicSchema['~standard'] },
  response: { '~standard': DatasetVersionPublicSchema['~standard'] },
})

export const postV1PrivateDatasetsIdVersionsRetrieveHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DatasetVersionRetrieveRequestPublicSchema['~standard'] },
  response: { '~standard': DatasetVersionPublicSchema['~standard'] },
})

export const getV1PrivateEnvironmentsHandler = defineHandler({
  response: { '~standard': EnvironmentPagePublicSchema['~standard'] },
})

export const postV1PrivateEnvironmentsHandler = defineHandler({
  json: { '~standard': EnvironmentWriteSchema['~standard'] },
})

export const postV1PrivateEnvironmentsDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const getV1PrivateEnvironmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': EnvironmentPublicSchema['~standard'] },
})

export const patchV1PrivateEnvironmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': EnvironmentUpdateSchema['~standard'] },
})

export const patchV1PrivateExperimentsBatchHandler = defineHandler({
  json: { '~standard': ExperimentBatchUpdateSchema['~standard'] },
})

export const putV1PrivateExperimentsCancelHandler = defineHandler({
  json: { '~standard': IdsHolderSchema['~standard'] },
})

export const getV1PrivateExperimentsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'datasetId?': 'string.uuid',
      'optimization_id?': 'string.uuid',
      'types?': 'string',
      'name?': type('string').describe(
        'Filter experiments by name (partial match, case insensitive)',
      ),
      'dataset_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prompt_id?': 'string.uuid',
      'project_id?': 'string.uuid',
      'project_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sorting?': 'string',
      'filters?': 'string',
      'experiment_ids?': type('string').describe('Filter experiments by a list of experiment IDs'),
      'force_sorting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
        ),
    })['~standard'],
  },
  response: { '~standard': ExperimentPagePublicSchema['~standard'] },
})

export const postV1PrivateExperimentsHandler = defineHandler({
  json: { '~standard': ExperimentWriteSchema['~standard'] },
})

export const postV1PrivateExperimentsItemsHandler = defineHandler({
  json: { '~standard': ExperimentItemsBatchSchema['~standard'] },
})

export const postV1PrivateExperimentsItemsDeleteHandler = defineHandler({
  json: { '~standard': ExperimentItemsDeleteSchema['~standard'] },
})

export const postV1PrivateExperimentsDeleteHandler = defineHandler({
  json: { '~standard': DeleteIdsHolderSchema['~standard'] },
})

export const postV1PrivateExperimentsExecuteHandler = defineHandler({
  json: { '~standard': ExperimentExecutionRequestSchema['~standard'] },
  response: { '~standard': ExperimentExecutionResponseSchema['~standard'] },
})

export const putV1PrivateExperimentsItemsBulkHandler = defineHandler({
  json: { '~standard': ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema['~standard'] },
})

export const getV1PrivateExperimentsFeedbackScoresNamesHandler = defineHandler({
  query: {
    '~standard': type({ 'experiment_ids?': 'string', 'project_id?': 'string.uuid' })['~standard'],
  },
  response: { '~standard': FeedbackScoreNamesPublicSchema['~standard'] },
})

export const getV1PrivateExperimentsGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'groups?': 'string',
      'types?': 'string',
      'name?': type('string').describe(
        'Filter experiments by name (partial match, case insensitive)',
      ),
      'project_id?': 'string.uuid',
      'project_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExperimentGroupResponseSchema['~standard'] },
})

export const getV1PrivateExperimentsGroupsAggregationsHandler = defineHandler({
  query: {
    '~standard': type({
      'groups?': 'string',
      'types?': 'string',
      'name?': type('string').describe(
        'Filter experiments by name (partial match, case insensitive)',
      ),
      'project_id?': 'string.uuid',
      'project_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Filter experiments by deleted projects'),
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExperimentGroupAggregationsResponseSchema['~standard'] },
})

export const postV1PrivateExperimentsFinishHandler = defineHandler({
  json: { '~standard': DeleteIdsHolderSchema['~standard'] },
})

export const getV1PrivateExperimentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ExperimentPublicSchema['~standard'] },
})

export const patchV1PrivateExperimentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ExperimentUpdateSchema['~standard'] },
})

export const getV1PrivateExperimentsItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ExperimentItemPublicSchema['~standard'] },
})

export const postV1PrivateExperimentsItemsStreamHandler = defineHandler({
  json: { '~standard': ExperimentItemStreamRequestSchema['~standard'] },
})

export const postV1PrivateExperimentsStreamHandler = defineHandler({
  json: { '~standard': ExperimentStreamRequestPublicSchema['~standard'] },
})

export const getV1PrivateFeedbackDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe(
        'Filter feedback definitions by name (partial match, case insensitive)',
      ),
      'type?': "'numerical' | 'categorical' | 'boolean'",
    })['~standard'],
  },
  response: { '~standard': FeedbackDefinitionPagePublicSchema['~standard'] },
})

export const postV1PrivateFeedbackDefinitionsHandler = defineHandler({
  json: { '~standard': FeedbackCreateSchema['~standard'] },
})

export const getV1PrivateFeedbackDefinitionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': FeedbackPublicSchema['~standard'] },
})

export const putV1PrivateFeedbackDefinitionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': FeedbackUpdateSchema['~standard'] },
})

export const deleteV1PrivateFeedbackDefinitionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const postV1PrivateFeedbackDefinitionsDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const postV1PrivateGuardrailsModelsIdRunsRunIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', runId: 'string.uuid' })['~standard'] },
})

export const getV1PrivateGuardrailsModelsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe('Filter models by name (partial match, case insensitive)'),
      'usable_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only the models with a serving run, the ones a rule can use'),
      'latest_run_status?': type(
        "'queued' | 'running' | 'completed' | 'failed' | 'cancelled'",
      ).describe("Filter models by their latest run's status"),
      'sorting?': 'string',
    })['~standard'],
  },
  response: { '~standard': GuardrailModelPageSchema['~standard'] },
})

export const postV1PrivateGuardrailsModelsHandler = defineHandler({
  form: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('A note for people on what the model is for; the classifier never sees it'),
      config: type({
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The shape of this config, which the server sets'),
        prompt: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
          ),
      }).describe(
        'A new config, replacing the current one whole; it applies from the next check, with no retrain',
      ),
      file: type({}).describe(
        'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
      ),
    })['~standard'],
  },
})

export const getV1PrivateGuardrailsModelsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': GuardrailModelSchema['~standard'] },
})

export const deleteV1PrivateGuardrailsModelsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchV1PrivateGuardrailsModelsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': GuardrailModelUpdateSchema['~standard'] },
})

export const getV1PrivateGuardrailsModelsIdRunsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': GuardrailTrainingRunPageSchema['~standard'] },
})

export const postV1PrivateGuardrailsModelsIdRunsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  form: {
    '~standard': type({
      file: type({}).describe(
        'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
      ),
    })['~standard'],
  },
})

export const getV1PrivateGuardrailsModelsIdRunsRunIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', runId: 'string.uuid' })['~standard'] },
  response: { '~standard': GuardrailTrainingRunSchema['~standard'] },
})

export const getV1PrivateGuardrailsPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe('Filter policies by name (partial match, case insensitive)'),
      'names?': type('string').describe(
        'Filter policies by exact names, ignoring case, as a JSON array of names',
      ),
      'execution_scope?': type("'on_request' | 'global'").describe(
        'Filter policies by execution scope',
      ),
      'sorting?': 'string',
    })['~standard'],
  },
  response: { '~standard': GuardrailPolicyPagePublicSchema['~standard'] },
})

export const postV1PrivateGuardrailsPoliciesHandler = defineHandler({
  json: { '~standard': GuardrailPolicyWriteSchema['~standard'] },
})

export const getV1PrivateGuardrailsPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': GuardrailPolicyPublicSchema['~standard'] },
})

export const putV1PrivateGuardrailsPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': GuardrailPolicyWriteSchema['~standard'] },
})

export const deleteV1PrivateGuardrailsPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const postV1PrivateGuardrailsHandler = defineHandler({
  json: { '~standard': GuardrailBatchWriteSchema['~standard'] },
})

export const postV1PrivateGuardrailsValidationsHandler = defineHandler({
  json: { '~standard': GuardrailsValidationRequestSchema['~standard'] },
  response: { '~standard': GuardrailsValidationResponseSchema['~standard'] },
})

export const getV1PrivateInsightsViewsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe(
        'Filter insights views by name (partial match, case insensitive)',
      ),
      'project_id?': 'string.uuid',
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': DashboardPagePublicSchema['~standard'] },
})

export const postV1PrivateInsightsViewsHandler = defineHandler({
  json: { '~standard': DashboardWriteSchema['~standard'] },
  response: { '~standard': DashboardPublicSchema['~standard'] },
})

export const getV1PrivateInsightsViewsInsightsViewIdHandler = defineHandler({
  param: { '~standard': type({ insightsViewId: 'string.uuid' })['~standard'] },
  response: { '~standard': DashboardPublicSchema['~standard'] },
})

export const deleteV1PrivateInsightsViewsInsightsViewIdHandler = defineHandler({
  param: { '~standard': type({ insightsViewId: 'string.uuid' })['~standard'] },
})

export const patchV1PrivateInsightsViewsInsightsViewIdHandler = defineHandler({
  param: { '~standard': type({ insightsViewId: 'string.uuid' })['~standard'] },
  json: { '~standard': DashboardUpdatePublicSchema['~standard'] },
  response: { '~standard': DashboardPublicSchema['~standard'] },
})

export const postV1PrivateInsightsViewsDeleteBatchHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const postV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryHandler = defineHandler({
  param: { '~standard': type({ insightsViewId: 'string.uuid', widgetId: 'string' })['~standard'] },
  json: { '~standard': DashboardWidgetQueryRequestSchema['~standard'] },
  response: { '~standard': AnalyticsQueryResponseSchema['~standard'] },
})

export const getV1PrivateLlmModelsHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getV1PrivateLlmModelsProfilesHandler = defineHandler({
  response: { '~standard': type({ '[string]': ModelParamsSchema })['~standard'] },
})

export const postV1PrivateLlmProviderKeyDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const getV1PrivateLlmProviderKeyHandler = defineHandler({
  response: { '~standard': ProviderApiKeyPagePublicSchema['~standard'] },
})

export const postV1PrivateLlmProviderKeyHandler = defineHandler({
  json: { '~standard': ProviderApiKeyWriteSchema['~standard'] },
})

export const getV1PrivateLlmProviderKeyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ProviderApiKeyPublicSchema['~standard'] },
})

export const patchV1PrivateLlmProviderKeyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ProviderApiKeyUpdateSchema['~standard'] },
})

export const getV1PrivateLlmProviderKeyOpenrouterRegionHandler = defineHandler({
  response: { '~standard': OpenRouterRegionResponseSchema['~standard'] },
})

export const postV1PrivateLlmProviderKeyAuthConfigTestHandler = defineHandler({
  json: { '~standard': ProviderAuthCheckSchema['~standard'] },
  response: { '~standard': ResultSchema['~standard'] },
})

export const getV1PrivateLocalRunnersJobsJobIdLogsHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': type(LocalRunnerLogEntrySchema).array()['~standard'] },
})

export const postV1PrivateLocalRunnersJobsJobIdLogsHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string.uuid' })['~standard'] },
  json: { '~standard': type(LocalRunnerLogEntrySchema).array()['~standard'] },
})

export const postV1PrivateLocalRunnersJobsJobIdCancelHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string.uuid' })['~standard'] },
})

export const postV1PrivateLocalRunnersRunnerIdBridgeCommandsHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
  json: { '~standard': BridgeCommandSubmitRequestSchema['~standard'] },
  response: { '~standard': BridgeCommandSubmitResponseSchema['~standard'] },
})

export const postV1PrivateLocalRunnersJobsHandler = defineHandler({
  json: { '~standard': CreateLocalRunnerJobRequestSchema['~standard'] },
})

export const getV1PrivateLocalRunnersRunnerIdHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
  response: { '~standard': LocalRunnerSchema['~standard'] },
})

export const deleteV1PrivateLocalRunnersRunnerIdHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
})

export const getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid', commandId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BridgeCommandSchema['~standard'] },
})

export const getV1PrivateLocalRunnersJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string.uuid' })['~standard'] },
  response: { '~standard': LocalRunnerJobSchema['~standard'] },
})

export const postV1PrivateLocalRunnersRunnerIdHeartbeatsHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
  json: { '~standard': LocalRunnerHeartbeatRequestSchema['~standard'] },
  response: { '~standard': LocalRunnerHeartbeatResponseSchema['~standard'] },
})

export const getV1PrivateLocalRunnersRunnerIdJobsHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'project_id?': 'string.uuid',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': LocalRunnerJobPageSchema['~standard'] },
})

export const getV1PrivateLocalRunnersHandler = defineHandler({
  query: {
    '~standard': type({
      project_id: 'string.uuid',
      'status?': "'pairing' | 'connected' | 'disconnected'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': LocalRunnerPageSchema['~standard'] },
})

export const postV1PrivateLocalRunnersRunnerIdBridgeCommandsNextHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
  json: { '~standard': BridgeCommandNextRequestSchema['~standard'] },
  response: { '~standard': BridgeCommandBatchResponseSchema['~standard'] },
})

export const postV1PrivateLocalRunnersRunnerIdJobsNextHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
  response: { '~standard': type(LocalRunnerJobSchema).or('null')['~standard'] },
})

export const patchV1PrivateLocalRunnersRunnerIdChecklistHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const putV1PrivateLocalRunnersRunnerIdAgentsHandler = defineHandler({
  param: { '~standard': type({ runnerId: 'string.uuid' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const postV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsHandler = defineHandler(
  {
    param: {
      '~standard': type({ runnerId: 'string.uuid', commandId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': BridgeCommandResultRequestSchema['~standard'] },
  },
)

export const postV1PrivateLocalRunnersJobsJobIdResultsHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string.uuid' })['~standard'] },
  json: { '~standard': LocalRunnerJobResultRequestSchema['~standard'] },
})

export const postV1PrivateManualEvaluationSpansHandler = defineHandler({
  json: { '~standard': ManualEvaluationRequestSchema['~standard'] },
  response: { '~standard': ManualEvaluationResponseSchema['~standard'] },
})

export const postV1PrivateManualEvaluationThreadsHandler = defineHandler({
  json: { '~standard': ManualEvaluationRequestSchema['~standard'] },
  response: { '~standard': ManualEvaluationResponseSchema['~standard'] },
})

export const postV1PrivateManualEvaluationTracesHandler = defineHandler({
  json: { '~standard': ManualEvaluationRequestSchema['~standard'] },
  response: { '~standard': ManualEvaluationResponseSchema['~standard'] },
})

export const postV1PrivateOllamaModelsHandler = defineHandler({
  json: { '~standard': OllamaInstanceBaseUrlRequestSchema['~standard'] },
  response: { '~standard': type(OllamaModelSchema).array()['~standard'] },
})

export const postV1PrivateOllamaTestConnectionHandler = defineHandler({
  json: { '~standard': OllamaInstanceBaseUrlRequestSchema['~standard'] },
  response: { '~standard': OllamaConnectionTestResponseSchema['~standard'] },
})

export const getV1PrivateOllieStateHandler = defineHandler({})

export const putV1PrivateOllieStateHandler = defineHandler({
  header: {
    '~standard': type({
      'content-length?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const deleteV1PrivateOllieStateHandler = defineHandler({})

export const postV1PrivateOtelV1TracesHandler = defineHandler({})

export const getV1PrivateOptimizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'dataset_id?': 'string.uuid',
      'name?': type('string').describe(
        'Filter optimizations by name (partial match, case insensitive)',
      ),
      'dataset_name?': type('string').describe(
        'Filter optimizations by dataset name (partial match)',
      ),
      'dataset_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'project_id?': 'string.uuid',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': OptimizationPagePublicSchema['~standard'] },
})

export const putV1PrivateOptimizationsHandler = defineHandler({
  json: { '~standard': OptimizationWriteSchema['~standard'] },
})

export const postV1PrivateOptimizationsHandler = defineHandler({
  json: { '~standard': OptimizationWriteSchema['~standard'] },
})

export const postV1PrivateOptimizationsDeleteHandler = defineHandler({
  json: { '~standard': DeleteIdsHolderSchema['~standard'] },
})

export const getV1PrivateOptimizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OptimizationPublicSchema['~standard'] },
})

export const putV1PrivateOptimizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': OptimizationUpdateSchema['~standard'] },
})

export const getV1PrivateOptimizationsStudioIdLogsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OptimizationStudioLogSchema['~standard'] },
})

export const postV1PrivatePairingSessionsSessionIdActivateHandler = defineHandler({
  param: { '~standard': type({ sessionId: 'string.uuid' })['~standard'] },
  json: { '~standard': ActivateRequestSchema['~standard'] },
})

export const postV1PrivatePairingSessionsHandler = defineHandler({
  json: { '~standard': CreateSessionRequestSchema['~standard'] },
  response: { '~standard': CreateSessionResponseSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdAlertsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': AlertPagePublicSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdDashboardsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe(
        'Filter dashboards by name (partial match, case insensitive)',
      ),
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': DashboardPagePublicSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdDatasetsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'with_experiments_only?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'with_optimizations_only?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'name?': type('string').describe('Filter datasets by name (partial match, case insensitive)'),
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatasetPagePublicSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdExperimentsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'datasetId?': 'string.uuid',
      'optimization_id?': 'string.uuid',
      'types?': 'string',
      'name?': type('string').describe(
        'Filter experiments by name (partial match, case insensitive)',
      ),
      'dataset_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sorting?': 'string',
      'filters?': 'string',
      'experiment_ids?': type('string').describe('Filter experiments by a list of experiment IDs'),
      'force_sorting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
        ),
    })['~standard'],
  },
  response: { '~standard': ExperimentPagePublicSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdOptimizationsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'dataset_id?': 'string.uuid',
      'dataset_name?': 'string',
      'name?': type('string').describe(
        'Filter optimizations by name (partial match, case insensitive)',
      ),
      'dataset_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': OptimizationPagePublicSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdPromptsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe('Filter prompts by name (partial match, case insensitive)'),
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': PromptPagePublicSchema['~standard'] },
})

export const getV1PrivateProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe('Filter projects by name (partial match, case insensitive)'),
      'sorting?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectPagePublicSchema['~standard'] },
})

export const postV1PrivateProjectsHandler = defineHandler({
  json: { '~standard': ProjectWriteSchema['~standard'] },
})

export const getV1PrivateProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ProjectPublicSchema['~standard'] },
})

export const deleteV1PrivateProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchV1PrivateProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ProjectUpdateSchema['~standard'] },
})

export const postV1PrivateProjectsDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const getV1PrivateProjectsFeedbackScoresNamesHandler = defineHandler({
  query: { '~standard': type({ 'project_ids?': 'string' })['~standard'] },
  response: { '~standard': FeedbackScoreNamesSchema['~standard'] },
})

export const getV1PrivateProjectsIdTokenUsageNamesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': TokenUsageNamesSchema['~standard'] },
})

export const postV1PrivateProjectsIdKpiCardsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': KpiCardRequestSchema['~standard'] },
  response: { '~standard': KpiCardResponseSchema['~standard'] },
})

export const postV1PrivateProjectsIdMetricsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ProjectMetricRequestPublicSchema['~standard'] },
  response: { '~standard': ProjectMetricResponsePublicSchema['~standard'] },
})

export const getV1PrivateProjectsStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe('Filter projects by name (partial match, case insensitive)'),
      'filters?': 'string',
      'from_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
      ),
      'to_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
      ),
      'sorting?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectStatsSummarySchema['~standard'] },
})

export const postV1PrivateProjectsRetrieveHandler = defineHandler({
  json: { '~standard': ProjectRetrieveDetailedSchema['~standard'] },
  response: { '~standard': ProjectDetailedSchema['~standard'] },
})

export const getV1PrivatePromptsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'name?': type('string').describe('Filter prompts by name (partial match, case insensitive)'),
      'project_id?': 'string.uuid',
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': PromptPagePublicSchema['~standard'] },
})

export const postV1PrivatePromptsHandler = defineHandler({
  json: { '~standard': PromptWriteSchema['~standard'] },
})

export const postV1PrivatePromptsVersionsHandler = defineHandler({
  json: { '~standard': CreatePromptVersionDetailSchema['~standard'] },
  response: { '~standard': PromptVersionDetailSchema['~standard'] },
})

export const patchV1PrivatePromptsVersionsHandler = defineHandler({
  json: { '~standard': PromptVersionBatchUpdateSchema['~standard'] },
})

export const getV1PrivatePromptsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'mask_id?': 'string.uuid',
      'environment?': type('string')
        .and(/^[A-Za-z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
    })['~standard'],
  },
  response: { '~standard': PromptDetailSchema['~standard'] },
})

export const putV1PrivatePromptsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': PromptUpdatableSchema['~standard'] },
})

export const deleteV1PrivatePromptsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const postV1PrivatePromptsDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const getV1PrivatePromptsByCommitCommitHandler = defineHandler({
  param: { '~standard': type({ commit: type('string').and(/^[a-zA-Z0-9]{8}$/) })['~standard'] },
  response: { '~standard': PromptDetailSchema['~standard'] },
})

export const getV1PrivatePromptsVersionsVersionIdHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string.uuid' })['~standard'] },
  response: { '~standard': PromptVersionDetailSchema['~standard'] },
})

export const getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberHandler = defineHandler({
  param: {
    '~standard': type({
      promptId: 'string.uuid',
      versionNumber: type('string')
        .and(/v\d+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
    })['~standard'],
  },
  response: { '~standard': PromptVersionDetailSchema['~standard'] },
})

export const getV1PrivatePromptsIdVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'search?': 'string',
      'sorting?': 'string',
      'filters?': 'string',
    })['~standard'],
  },
  response: { '~standard': PromptVersionPagePublicSchema['~standard'] },
})

export const postV1PrivatePromptsRetrieveByCommitsHandler = defineHandler({
  json: { '~standard': PromptVersionCommitsRequestPublicSchema['~standard'] },
  response: { '~standard': type(PromptVersionLinkPublicSchema).array()['~standard'] },
})

export const postV1PrivatePromptsPromptIdVersionsVersionIdRestoreHandler = defineHandler({
  param: { '~standard': type({ promptId: 'string.uuid', versionId: 'string.uuid' })['~standard'] },
  response: { '~standard': PromptVersionDetailSchema['~standard'] },
})

export const postV1PrivatePromptsVersionsRetrieveHandler = defineHandler({
  json: { '~standard': PromptVersionRetrieveDetailSchema['~standard'] },
  response: { '~standard': PromptVersionDetailSchema['~standard'] },
})

export const postV1PrivatePromptsVersionsRetrieveByIdsHandler = defineHandler({
  json: { '~standard': PromptVersionIdsRequestDetailSchema['~standard'] },
  response: { '~standard': type(PromptVersionDetailSchema).array()['~standard'] },
})

export const patchV1PrivatePromptsVersionsVersionIdEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string.uuid' })['~standard'] },
  json: { '~standard': PromptVersionEnvironmentUpdateSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdActivitiesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': RecentActivityPagePublicSchema['~standard'] },
})

export const getV1PrivateReportFailuresHandler = defineHandler({
  query: {
    '~standard': type({
      type: "'agent_insights'",
      project_id: 'string.uuid',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': ReportFailurePageSchema['~standard'] },
})

export const postV1PrivateReportFailuresHandler = defineHandler({
  json: { '~standard': ReportFailureSchema['~standard'] },
})

export const postV1PrivateProjectsProjectIdReportsReportIdCompleteHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', reportId: 'string.uuid' })['~standard'] },
  json: { '~standard': ReportCompleteRequestSchema['~standard'] },
})

export const postV1PrivateProjectsProjectIdReportsGenerateHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  response: { '~standard': GenerateReportResponseSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdReportsPreferencesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  response: { '~standard': ReportPreferenceSchema['~standard'] },
})

export const putV1PrivateProjectsProjectIdReportsPreferencesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  json: { '~standard': ReportPreferenceSchema['~standard'] },
  response: { '~standard': ReportPreferenceSchema['~standard'] },
})

export const getV1PrivateProjectsProjectIdReportsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': OllieReportPageSchema['~standard'] },
})

export const getV1PrivateRetentionRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'include_inactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': RetentionRulePagePublicSchema['~standard'] },
})

export const postV1PrivateRetentionRulesHandler = defineHandler({
  json: { '~standard': RetentionRuleWriteSchema['~standard'] },
  response: { '~standard': RetentionRulePublicSchema['~standard'] },
})

export const getV1PrivateRetentionRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string.uuid' })['~standard'] },
  response: { '~standard': RetentionRulePublicSchema['~standard'] },
})

export const deleteV1PrivateRetentionRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string.uuid' })['~standard'] },
})

export const getV1PrivateTogglesHandler = defineHandler({
  response: { '~standard': ServiceTogglesConfigSchema['~standard'] },
})

export const postV1PrivateSpansIdCommentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': CommentSchema['~standard'] },
})

export const putV1PrivateSpansIdFeedbackScoresHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': FeedbackScoreSchema['~standard'] },
})

export const postV1PrivateSpansBatchHandler = defineHandler({
  json: { '~standard': SpanBatchWriteSchema['~standard'] },
})

export const patchV1PrivateSpansBatchHandler = defineHandler({
  json: { '~standard': SpanBatchUpdateSchema['~standard'] },
})

export const getV1PrivateSpansHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'project_name?': 'string',
      'project_id?': 'string.uuid',
      'trace_id?': 'string.uuid',
      'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
      'filters?': 'string',
      'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Truncate input, output and metadata to slim payloads'),
      'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        ),
      'sorting?': 'string',
      'exclude?': 'string',
      'search?': type('string').describe('Full-text search across span fields'),
      'from_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Filter spans created from this time (ISO-8601 format).'),
      'to_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
    })['~standard'],
  },
  response: { '~standard': SpanPagePublicSchema['~standard'] },
})

export const postV1PrivateSpansHandler = defineHandler({
  json: { '~standard': SpanWriteSchema['~standard'] },
})

export const getV1PrivateSpansIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
        ),
    })['~standard'],
  },
  response: { '~standard': SpanPublicSchema['~standard'] },
})

export const deleteV1PrivateSpansIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1PrivateSpansIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': SpanUpdateSchema['~standard'] },
})

export const postV1PrivateSpansCommentsDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const postV1PrivateSpansIdFeedbackScoresDeleteHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DeleteFeedbackScoreSchema['~standard'] },
})

export const getV1PrivateSpansFeedbackScoresNamesHandler = defineHandler({
  query: {
    '~standard': type({
      'project_id?': 'string.uuid',
      'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
    })['~standard'],
  },
  response: { '~standard': FeedbackScoreNamesPublicSchema['~standard'] },
})

export const getV1PrivateSpansSpanIdCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string.uuid', spanId: 'string.uuid' })['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const getV1PrivateSpansStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'project_id?': 'string.uuid',
      'project_name?': 'string',
      'trace_id?': 'string.uuid',
      'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
      'filters?': 'string',
      'search?': type('string').describe('Full-text search across span fields'),
      'from_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Filter spans created from this time (ISO-8601 format).'),
      'to_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectStatsPublicSchema['~standard'] },
})

export const putV1PrivateSpansFeedbackScoresHandler = defineHandler({
  json: { '~standard': FeedbackScoreBatchSchema['~standard'] },
})

export const postV1PrivateSpansSearchHandler = defineHandler({
  json: { '~standard': SpanSearchStreamRequestPublicSchema['~standard'] },
})

export const getV1PrivateSpansExistsHandler = defineHandler({
  query: {
    '~standard': type({
      'project_id?': 'string.uuid',
      'project_name?': 'string',
      'source?': type('string').describe(
        "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
      ),
    })['~standard'],
  },
  response: { '~standard': ExistenceResponseSchema['~standard'] },
})

export const patchV1PrivateSpansCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string.uuid' })['~standard'] },
  json: { '~standard': CommentSchema['~standard'] },
})

export const getV1PrivateTopicsHandler = defineHandler({
  query: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  response: { '~standard': ProjectTopicsSchema['~standard'] },
})

export const postV1PrivateTracesThreadsIdCommentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': CommentSchema['~standard'] },
})

export const postV1PrivateTracesIdCommentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': CommentSchema['~standard'] },
})

export const putV1PrivateTracesIdFeedbackScoresHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': FeedbackScoreSchema['~standard'] },
})

export const postV1PrivateTracesBatchHandler = defineHandler({
  json: { '~standard': TraceBatchWriteSchema['~standard'] },
})

export const patchV1PrivateTracesBatchHandler = defineHandler({
  json: { '~standard': TraceBatchUpdateSchema['~standard'] },
})

export const patchV1PrivateTracesThreadsBatchHandler = defineHandler({
  json: { '~standard': TraceThreadBatchUpdateSchema['~standard'] },
})

export const putV1PrivateTracesThreadsCloseHandler = defineHandler({
  json: { '~standard': TraceThreadBatchIdentifierSchema['~standard'] },
})

export const getV1PrivateTracesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'project_name?': 'string',
      'project_id?': 'string.uuid',
      'filters?': 'string',
      'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Truncate input, output and metadata to slim payloads'),
      'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        ),
      'sorting?': 'string',
      'exclude?': 'string',
      'search?': type('string').describe('Full-text search across trace fields'),
      'from_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Filter traces created from this time (ISO-8601 format).'),
      'to_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
      'annotation_queue_id?': type('string.uuid').describe(
        'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
      ),
    })['~standard'],
  },
  response: { '~standard': TracePagePublicSchema['~standard'] },
})

export const postV1PrivateTracesHandler = defineHandler({
  json: { '~standard': TraceWriteSchema['~standard'] },
})

export const getV1PrivateTracesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
        ),
    })['~standard'],
  },
  response: { '~standard': TracePublicSchema['~standard'] },
})

export const deleteV1PrivateTracesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchV1PrivateTracesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': TraceUpdateSchema['~standard'] },
})

export const postV1PrivateTracesThreadsCommentsDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const postV1PrivateTracesThreadsFeedbackScoresDeleteHandler = defineHandler({
  json: { '~standard': DeleteThreadFeedbackScoresSchema['~standard'] },
})

export const postV1PrivateTracesCommentsDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteSchema['~standard'] },
})

export const postV1PrivateTracesIdFeedbackScoresDeleteHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DeleteFeedbackScoreSchema['~standard'] },
})

export const postV1PrivateTracesThreadsDeleteHandler = defineHandler({
  json: { '~standard': DeleteTraceThreadsSchema['~standard'] },
})

export const postV1PrivateTracesDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteByProjectSchema['~standard'] },
})

export const getV1PrivateTracesFeedbackScoresNamesHandler = defineHandler({
  query: { '~standard': type({ 'project_id?': 'string.uuid' })['~standard'] },
  response: { '~standard': FeedbackScoreNamesPublicSchema['~standard'] },
})

export const getV1PrivateTracesThreadsFeedbackScoresNamesHandler = defineHandler({
  query: { '~standard': type({ 'project_id?': 'string.uuid' })['~standard'] },
  response: { '~standard': FeedbackScoreNamesPublicSchema['~standard'] },
})

export const getV1PrivateTracesStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'project_id?': 'string.uuid',
      'project_name?': 'string',
      'filters?': 'string',
      'search?': type('string').describe('Full-text search across trace fields'),
      'from_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Filter traces created from this time (ISO-8601 format).'),
      'to_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
      'annotation_queue_id?': type('string.uuid').describe(
        'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectStatsPublicSchema['~standard'] },
})

export const getV1PrivateTracesThreadsThreadIdCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string.uuid', threadId: 'string.uuid' })['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const getV1PrivateTracesThreadsStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'project_id?': 'string.uuid',
      'project_name?': 'string',
      'filters?': 'string',
      'search?': type('string').describe('Full-text search across thread fields'),
      'from_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Filter trace threads created from this time (ISO-8601 format).'),
      'to_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectStatsPublicSchema['~standard'] },
})

export const getV1PrivateTracesTraceIdCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string.uuid', traceId: 'string.uuid' })['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const postV1PrivateTracesThreadsRetrieveHandler = defineHandler({
  json: { '~standard': TraceThreadIdentifierSchema['~standard'] },
  response: { '~standard': TraceThreadSchema['~standard'] },
})

export const getV1PrivateTracesThreadsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'project_name?': 'string',
      'project_id?': 'string.uuid',
      'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Truncate input, output and metadata to slim payloads'),
      'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        ),
      'filters?': 'string',
      'sorting?': 'string',
      'exclude?': type('string').describe(
        'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
      ),
      'search?': type('string').describe('Full-text search across thread fields'),
      'from_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Filter trace threads created from this time (ISO-8601 format).'),
      'to_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
      'annotation_queue_id?': type('string.uuid').describe(
        'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
      ),
    })['~standard'],
  },
  response: { '~standard': TraceThreadPageSchema['~standard'] },
})

export const putV1PrivateTracesThreadsOpenHandler = defineHandler({
  json: { '~standard': TraceThreadIdentifierSchema['~standard'] },
})

export const putV1PrivateTracesThreadsFeedbackScoresHandler = defineHandler({
  json: { '~standard': FeedbackScoreBatchThreadSchema['~standard'] },
})

export const putV1PrivateTracesFeedbackScoresHandler = defineHandler({
  json: { '~standard': FeedbackScoreBatchSchema['~standard'] },
})

export const postV1PrivateTracesThreadsSearchHandler = defineHandler({
  json: { '~standard': TraceThreadSearchStreamRequestSchema['~standard'] },
})

export const postV1PrivateTracesSearchHandler = defineHandler({
  json: { '~standard': TraceSearchStreamRequestPublicSchema['~standard'] },
})

export const getV1PrivateTracesExistsHandler = defineHandler({
  query: {
    '~standard': type({
      'project_id?': 'string.uuid',
      'project_name?': 'string',
      'source?': type('string').describe(
        "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
      ),
      'thread_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
        ),
    })['~standard'],
  },
  response: { '~standard': ExistenceResponseSchema['~standard'] },
})

export const patchV1PrivateTracesThreadsThreadModelIdHandler = defineHandler({
  param: { '~standard': type({ threadModelId: 'string.uuid' })['~standard'] },
  json: { '~standard': TraceThreadUpdateSchema['~standard'] },
})

export const patchV1PrivateTracesThreadsCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string.uuid' })['~standard'] },
  json: { '~standard': CommentSchema['~standard'] },
})

export const patchV1PrivateTracesCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string.uuid' })['~standard'] },
  json: { '~standard': CommentSchema['~standard'] },
})

export const postV1PrivateViewsHandler = defineHandler({
  json: { '~standard': ViewCreateSchema['~standard'] },
  response: { '~standard': ViewSchema['~standard'] },
})

export const getV1PrivateViewsIdVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': ViewVersionPageSchema['~standard'] },
})

export const postV1PrivateViewsIdVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ViewVersionCreateSchema['~standard'] },
  response: { '~standard': ViewVersionSchema['~standard'] },
})

export const getV1PrivateViewsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ViewSchema['~standard'] },
})

export const deleteV1PrivateViewsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchV1PrivateViewsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ViewUpdateSchema['~standard'] },
  response: { '~standard': ViewSchema['~standard'] },
})

export const getV1PrivateViewsIdVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string.uuid',
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': ViewVersionSchema['~standard'] },
})

export const deleteV1PrivateViewsIdVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string.uuid',
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
})

export const putV1PrivateViewsIdCurrentHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ViewCurrentVersionSchema['~standard'] },
  response: { '~standard': ViewSchema['~standard'] },
})

export const getV1PrivateWelcomeWizardHandler = defineHandler({
  response: { '~standard': WelcomeWizardTrackingSchema['~standard'] },
})

export const postV1PrivateWelcomeWizardHandler = defineHandler({
  json: { '~standard': WelcomeWizardSubmissionSchema['~standard'] },
})

export const getV1PrivateWorkspacePermissionsHandler = defineHandler({
  response: { '~standard': WorkspaceUserPermissionsSchema['~standard'] },
})

export const postV1PrivateWorkspacesCostsSummariesHandler = defineHandler({
  json: { '~standard': WorkspaceMetricsSummaryRequestSchema['~standard'] },
  response: { '~standard': ResultSchema['~standard'] },
})

export const getV1PrivateWorkspacesConfigurationsHandler = defineHandler({
  response: { '~standard': WorkspaceConfigurationSchema['~standard'] },
})

export const putV1PrivateWorkspacesConfigurationsHandler = defineHandler({
  json: { '~standard': WorkspaceConfigurationSchema['~standard'] },
  response: { '~standard': WorkspaceConfigurationSchema['~standard'] },
})

export const deleteV1PrivateWorkspacesConfigurationsHandler = defineHandler({})

export const postV1PrivateWorkspacesCostsHandler = defineHandler({
  json: { '~standard': WorkspaceMetricsSummaryRequestSchema['~standard'] },
  response: { '~standard': WorkspaceMetricResponseSchema['~standard'] },
})

export const postV1PrivateWorkspacesMetricsHandler = defineHandler({
  json: { '~standard': WorkspaceMetricsSummaryRequestSchema['~standard'] },
  response: { '~standard': WorkspaceMetricResponseSchema['~standard'] },
})

export const postV1PrivateWorkspacesMetricsSpansHandler = defineHandler({
  json: { '~standard': WorkspaceSpanMetricRequestSchema['~standard'] },
  response: { '~standard': WorkspaceMetricResponseSchema['~standard'] },
})

export const postV1PrivateWorkspacesTokenUsageNamesHandler = defineHandler({
  json: { '~standard': WorkspaceTokenUsageNamesRequestSchema['~standard'] },
  response: { '~standard': TokenUsageNamesSchema['~standard'] },
})

export const postV1PrivateWorkspacesMetricsSummariesHandler = defineHandler({
  json: { '~standard': WorkspaceMetricsSummaryRequestSchema['~standard'] },
  response: { '~standard': WorkspaceMetricsSummaryResponseSchema['~standard'] },
})

export const getV1SessionRedirectDatasetsHandler = defineHandler({
  query: {
    '~standard': type({ dataset_id: 'string.uuid', 'workspace_name?': 'string', path: 'string' })[
      '~standard'
    ],
  },
})

export const getV1SessionRedirectExperimentsHandler = defineHandler({
  query: {
    '~standard': type({
      dataset_id: 'string.uuid',
      experiment_id: 'string.uuid',
      'workspace_name?': 'string',
      path: 'string',
    })['~standard'],
  },
})

export const getV1SessionRedirectOptimizationsHandler = defineHandler({
  query: {
    '~standard': type({
      dataset_id: 'string.uuid',
      optimization_id: 'string.uuid',
      'workspace_name?': 'string',
      path: 'string',
    })['~standard'],
  },
})

export const getV1SessionRedirectProjectsHandler = defineHandler({
  query: {
    '~standard': type({ trace_id: 'string.uuid', 'workspace_name?': 'string', path: 'string' })[
      '~standard'
    ],
  },
})

export const getIsAlivePingHandler = defineHandler({})

export const getIsAliveVerHandler = defineHandler({})
