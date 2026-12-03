import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ConsentResponseSchema = Schema.Struct({
  redirect_to: Schema.optionalKey(Schema.String),
})

export type ConsentResponse = Schema.Schema.Type<typeof ConsentResponseSchema>

export const ConsentRequestSchema = Schema.Struct({
  client_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  redirect_uri: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  code_challenge: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  code_challenge_method: Schema.String.check(
    Schema.isPattern(/S256/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  resource: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  state: Schema.optionalKey(Schema.String),
  workspace_id: Schema.optionalKey(Schema.String),
  workspace_name: Schema.optionalKey(Schema.String),
  csrf: Schema.optionalKey(Schema.String),
})

export type ConsentRequest = Schema.Schema.Type<typeof ConsentRequestSchema>

export const WorkspaceInfoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  is_default: Schema.optionalKey(Schema.Boolean),
})

export type WorkspaceInfo = Schema.Schema.Type<typeof WorkspaceInfoSchema>

export const AuthorizeContextSchema = Schema.Struct({
  client_name: Schema.optionalKey(Schema.String),
  client_logo_uri: Schema.optionalKey(Schema.String),
  workspaces: Schema.optionalKey(Schema.Array(WorkspaceInfoSchema)),
  csrf_token: Schema.optionalKey(Schema.String),
})

export type AuthorizeContext = Schema.Schema.Type<typeof AuthorizeContextSchema>

export const AuthorizationServerMetadataSchema = Schema.Struct({
  issuer: Schema.optionalKey(Schema.String),
  authorization_endpoint: Schema.optionalKey(Schema.String),
  token_endpoint: Schema.optionalKey(Schema.String),
  revocation_endpoint: Schema.optionalKey(Schema.String),
  registration_endpoint: Schema.optionalKey(Schema.String),
  response_types_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  grant_types_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  code_challenge_methods_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  token_endpoint_auth_methods_supported: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AuthorizationServerMetadata = Schema.Schema.Type<
  typeof AuthorizationServerMetadataSchema
>

export const ClientRegistrationResponseSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_id_issued_at: Schema.optionalKey(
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
  client_name: Schema.optionalKey(Schema.String),
  logo_uri: Schema.optionalKey(Schema.String),
  software_id: Schema.optionalKey(Schema.String),
  software_version: Schema.optionalKey(Schema.String),
  client_uri: Schema.optionalKey(Schema.String),
  redirect_uris: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  token_endpoint_auth_method: Schema.optionalKey(Schema.String),
  grant_types: Schema.optionalKey(Schema.Array(Schema.String)),
  response_types: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ClientRegistrationResponse = Schema.Schema.Type<typeof ClientRegistrationResponseSchema>

export const ClientRegistrationRequestSchema = Schema.Struct({
  client_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  redirect_uris: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ),
  ).check(Schema.isMinLength(0), Schema.isMaxLength(10), Schema.isUnique()),
  logo_uri: Schema.optionalKey(Schema.String),
  software_id: Schema.optionalKey(Schema.String),
  software_version: Schema.optionalKey(Schema.String),
  client_uri: Schema.optionalKey(Schema.String),
})

export type ClientRegistrationRequest = Schema.Schema.Type<typeof ClientRegistrationRequestSchema>

export const TokenResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(Schema.String),
  refresh_token: Schema.optionalKey(Schema.String),
  token_type: Schema.optionalKey(Schema.String),
  expires_in: Schema.optionalKey(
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
  workspace_id: Schema.optionalKey(Schema.String),
  workspace_name: Schema.optionalKey(Schema.String),
})

export type TokenResponse = Schema.Schema.Type<typeof TokenResponseSchema>

export const OAuthErrorSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  error_description: Schema.optionalKey(Schema.String),
})

export type OAuthError = Schema.Schema.Type<typeof OAuthErrorSchema>

export const ValidatedTokenSchema = Schema.Struct({
  user_name: Schema.optionalKey(Schema.String),
  workspace_id: Schema.optionalKey(Schema.String),
  workspace_name: Schema.optionalKey(Schema.String),
  resource: Schema.optionalKey(Schema.String),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ValidatedToken = Schema.Schema.Type<typeof ValidatedTokenSchema>

export const ResponseSchema = Schema.Struct({
  enrolled: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cleared: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  unknown_project_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Ids that match no project' }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'Ids that match no project' }),
  ),
  already_run_project_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Ids whose automatic run already happened, so enrolling has no effect',
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description: 'Ids whose automatic run already happened, so enrolling has no effect',
      }),
  ),
  reset_project_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description:
          'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
      }),
  ),
})

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const RequestSchema = Schema.Struct({
  enrolled: Schema.Boolean.annotate({
    description: 'True enrols the given projects, false clears their enrolment',
  }),
  project_ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(500),
  ),
})

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const JsonNodeSchema = Schema.Struct({})

export type JsonNode = Schema.Schema.Type<typeof JsonNodeSchema>

export const AnalyticsQueryResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(JsonNodeSchema)),
})

export type AnalyticsQueryResponse = Schema.Schema.Type<typeof AnalyticsQueryResponseSchema>

export const ErrorMessageSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.String),
})

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const AnalyticsQueryRequestSchema = Schema.Struct({
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
  }),
})

export type AnalyticsQueryRequest = Schema.Schema.Type<typeof AnalyticsQueryRequestSchema>

export const ScopedAnalyticsQueryRequestSchema = Schema.Struct({
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({
    description:
      'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
  }),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Restrict query to this project. Omit to query the whole workspace.',
    }),
  ),
})

export type ScopedAnalyticsQueryRequest = Schema.Schema.Type<
  typeof ScopedAnalyticsQueryRequestSchema
>

export const DashboardSavedQuerySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project the query is bounded to. Omit for every project in the workspace.',
    }),
  ),
  sql: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DashboardSavedQuery = Schema.Schema.Type<typeof DashboardSavedQuerySchema>

export const WorkspaceProjectNameSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
})

export type WorkspaceProjectName = Schema.Schema.Type<typeof WorkspaceProjectNameSchema>

export const UsageProjectsResponseSchema = Schema.Struct({
  projects: Schema.optionalKey(Schema.Array(WorkspaceProjectNameSchema)),
})

export type UsageProjectsResponse = Schema.Schema.Type<typeof UsageProjectsResponseSchema>

export const UsageProjectsRequestSchema = Schema.Struct({
  workspace_ids: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique()),
  project_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
      Schema.isUnique(),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
})

export type UsageProjectsRequest = Schema.Schema.Type<typeof UsageProjectsRequestSchema>

export const BiInformationSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(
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

export type BiInformation = Schema.Schema.Type<typeof BiInformationSchema>

export const BiInformationResponseSchema = Schema.Struct({
  bi_information: Schema.optionalKey(Schema.Array(BiInformationSchema)),
})

export type BiInformationResponse = Schema.Schema.Type<typeof BiInformationResponseSchema>

export const WorkspaceProjectUserCountSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(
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

export type WorkspaceProjectUserCount = Schema.Schema.Type<typeof WorkspaceProjectUserCountSchema>

export const UsageByWorkspaceProjectUserResponseSchema = Schema.Struct({
  breakdown: Schema.optionalKey(Schema.Array(WorkspaceProjectUserCountSchema)),
})

export type UsageByWorkspaceProjectUserResponse = Schema.Schema.Type<
  typeof UsageByWorkspaceProjectUserResponseSchema
>

export const WorkspaceSpansCountSchema = Schema.Struct({
  workspace: Schema.optionalKey(Schema.String),
  span_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type WorkspaceSpansCount = Schema.Schema.Type<typeof WorkspaceSpansCountSchema>

export const SpansCountResponseSchema = Schema.Struct({
  workspaces_spans_count: Schema.optionalKey(Schema.Array(WorkspaceSpansCountSchema)),
})

export type SpansCountResponse = Schema.Schema.Type<typeof SpansCountResponseSchema>

export const WorkspaceTraceCountSchema = Schema.Struct({
  workspace: Schema.optionalKey(Schema.String),
  trace_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type WorkspaceTraceCount = Schema.Schema.Type<typeof WorkspaceTraceCountSchema>

export const TraceCountResponseSchema = Schema.Struct({
  workspaces_traces_count: Schema.optionalKey(Schema.Array(WorkspaceTraceCountSchema)),
})

export type TraceCountResponse = Schema.Schema.Type<typeof TraceCountResponseSchema>

export const ErrorMessageWriteSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ErrorMessageWrite = Schema.Schema.Type<typeof ErrorMessageWriteSchema>

export const AgentConfigValueWriteSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  value: Schema.optionalKey(Schema.String),
  type: Schema.Literals(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
  description: Schema.optionalKey(Schema.String),
})

export type AgentConfigValueWrite = Schema.Schema.Type<typeof AgentConfigValueWriteSchema>

export const AgentBlueprintWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.Literals(['blueprint', 'mask']),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  values: Schema.Array(AgentConfigValueWriteSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(250),
  ),
})

export type AgentBlueprintWrite = Schema.Schema.Type<typeof AgentBlueprintWriteSchema>

export const AgentConfigCreateWriteSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Either project_id or project_name must be provided',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'Project name. Either project_id or project_name must be provided' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Agent config ID. Generated automatically if not provided',
    }),
  ),
  blueprint: AgentBlueprintWriteSchema,
})

export type AgentConfigCreateWrite = Schema.Schema.Type<typeof AgentConfigCreateWriteSchema>

export const AgentConfigEnvSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  env_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  blueprint_id: Schema.String.check(Schema.isUUID()),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  ended_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type AgentConfigEnv = Schema.Schema.Type<typeof AgentConfigEnvSchema>

export const AgentConfigEnvUpdateSchema = Schema.Struct({
  project_id: Schema.String.check(Schema.isUUID()),
  envs: Schema.Array(AgentConfigEnvSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
})

export type AgentConfigEnvUpdate = Schema.Schema.Type<typeof AgentConfigEnvUpdateSchema>

export const AgentConfigValuePublicSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  value: Schema.optionalKey(Schema.String),
  type: Schema.Literals(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
  description: Schema.optionalKey(Schema.String),
})

export type AgentConfigValuePublic = Schema.Schema.Type<typeof AgentConfigValuePublicSchema>

export const AgentBlueprintPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals(['blueprint', 'mask']),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  envs: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  values: Schema.Array(AgentConfigValuePublicSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(250),
  ),
})

export type AgentBlueprintPublic = Schema.Schema.Type<typeof AgentBlueprintPublicSchema>

export const ErrorMessagePublicSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.String),
})

export type ErrorMessagePublic = Schema.Schema.Type<typeof ErrorMessagePublicSchema>

export const AgentConfigValueHistorySchema = Schema.Struct({
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  value: Schema.optionalKey(Schema.String),
  type: Schema.Literals(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
  description: Schema.optionalKey(Schema.String),
})

export type AgentConfigValueHistory = Schema.Schema.Type<typeof AgentConfigValueHistorySchema>

export const AgentBlueprintHistorySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals(['blueprint', 'mask']),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  envs: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  values: Schema.Array(AgentConfigValueHistorySchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(250),
  ),
})

export type AgentBlueprintHistory = Schema.Schema.Type<typeof AgentBlueprintHistorySchema>

export const BlueprintPageHistorySchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(AgentBlueprintHistorySchema)),
})

export type BlueprintPageHistory = Schema.Schema.Type<typeof BlueprintPageHistorySchema>

export const ErrorMessageHistorySchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ErrorMessageHistory = Schema.Schema.Type<typeof ErrorMessageHistorySchema>

export const AgentConfigRemoveValuesSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Either project_id or project_name must be provided',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'Project name. Either project_id or project_name must be provided' }),
  ),
  keys: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(0), Schema.isMaxLength(250), Schema.isUnique()),
})

export type AgentConfigRemoveValues = Schema.Schema.Type<typeof AgentConfigRemoveValuesSchema>

export const AgentConfigEnvSetByNameSchema = Schema.Struct({ blueprint_name: Schema.String })

export type AgentConfigEnvSetByName = Schema.Schema.Type<typeof AgentConfigEnvSetByNameSchema>

export const AgentInsightsJobSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  status: Schema.optionalKey(Schema.Literals(['enabled', 'disabled']).annotate({ readOnly: true })),
  auto_first_run_enrolled: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  auto_first_run_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_scan_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_failure_reason: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_failure_detail: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  guidance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Project guidance sent to every run; null when none',
      readOnly: true,
    }),
  ),
  guidance_updated_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Who last saved the guidance', readOnly: true }),
  ),
  guidance_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the guidance was last saved', readOnly: true }),
  ),
  guidance_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Bumped each time the guidance text changes; 0 = never saved',
      readOnly: true,
    }),
  ),
  results_guidance_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Guidance version the current results were produced with; null = no run since guidance existed',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AgentInsightsJob = Schema.Schema.Type<typeof AgentInsightsJobSchema>

export const AgentInsightsJobUpdateSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'New status for the job',
  }),
})

export type AgentInsightsJobUpdate = Schema.Schema.Type<typeof AgentInsightsJobUpdateSchema>

export const AgentInsightsGuidanceUpdateSchema = Schema.Struct({
  guidance: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 5000, {
      expected: 'a string of at most 5000 characters',
    }),
  ).annotate({
    description: 'Project guidance for Agent Insights runs. Empty or whitespace-only clears it',
  }),
})

export type AgentInsightsGuidanceUpdate = Schema.Schema.Type<
  typeof AgentInsightsGuidanceUpdateSchema
>

export const AgentInsightsIssueSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  cause: Schema.optionalKey(Schema.String),
  suggested_fix: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['open', 'resolved', 'closed'])),
  severity: Schema.optionalKey(Schema.Literals(['critical', 'high', 'medium', 'low'])),
  traces_query: Schema.optionalKey(Schema.String),
  total_occurrences: Schema.optionalKey(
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
      .annotate({ description: 'SUM(count) over the requested window' }),
  ),
  latest_count: Schema.optionalKey(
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
          "Occurrences on the latest report day in the window only. The issue's description/cause narrate that most recent run, so this is the count consistent with them; totalOccurrences instead sums every day in the window.",
      }),
  ),
  total: Schema.optionalKey(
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
      .annotate({ description: 'SUM(total_count) over the requested window' }),
  ),
  users_impacted: Schema.optionalKey(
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
      .annotate({ description: 'SUM(users_impacted) over the requested window' }),
  ),
  total_users: Schema.optionalKey(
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
      .annotate({ description: 'SUM(total_users) over the requested window' }),
  ),
  first_seen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'MIN(report_day) in the requested window' }),
  ),
  last_seen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'MAX(report_day) in the requested window' }),
  ),
  days_reported: Schema.optionalKey(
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
      .annotate({ description: 'COUNT(DISTINCT report_day) in the requested window' }),
  ),
  close_note: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The team's reason for closing the issue as not useful; set only while status is closed",
    }),
  ),
  status_changed_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Who last changed the status' }),
  ),
  status_changed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the status was last changed' }),
  ),
  created_by: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated_by: Schema.optionalKey(Schema.String),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AgentInsightsIssue = Schema.Schema.Type<typeof AgentInsightsIssueSchema>

export const AgentInsightsIssuePageSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(AgentInsightsIssueSchema)),
})

export type AgentInsightsIssuePage = Schema.Schema.Type<typeof AgentInsightsIssuePageSchema>

export const AgentInsightsIssueDetailSchema = Schema.Struct({
  report_day: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  count: Schema.optionalKey(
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
  total_count: Schema.optionalKey(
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
  users_impacted: Schema.optionalKey(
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
  total_users: Schema.optionalKey(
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
  metadata: Schema.optionalKey(JsonNodeSchema),
}).annotate({
  description: 'Per-day breakdown within the requested window, ordered by report_day ascending',
})

export type AgentInsightsIssueDetail = Schema.Schema.Type<typeof AgentInsightsIssueDetailSchema>

export const AgentInsightsIssueWithDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  cause: Schema.optionalKey(Schema.String),
  suggested_fix: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['open', 'resolved', 'closed'])),
  severity: Schema.optionalKey(Schema.Literals(['critical', 'high', 'medium', 'low'])),
  traces_query: Schema.optionalKey(Schema.String),
  close_note: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The team's reason for closing the issue as not useful; set only while status is closed",
    }),
  ),
  status_changed_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Who last changed the status' }),
  ),
  status_changed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the status was last changed' }),
  ),
  created_by: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated_by: Schema.optionalKey(Schema.String),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  details: Schema.optionalKey(
    Schema.Array(AgentInsightsIssueDetailSchema).annotate({
      description: 'Per-day breakdown within the requested window, ordered by report_day ascending',
    }),
  ),
})

export type AgentInsightsIssueWithDetails = Schema.Schema.Type<
  typeof AgentInsightsIssueWithDetailsSchema
>

export const ReportedIssueSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  cause: Schema.optionalKey(Schema.String),
  suggested_fix: Schema.optionalKey(Schema.String),
  traces_query: Schema.optionalKey(Schema.String),
  severity: Schema.Literals(['critical', 'high', 'medium', 'low']),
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
    ),
  total_count: Schema.Union([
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
  users_impacted: Schema.Union([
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
  total_users: Schema.Union([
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
  metadata: Schema.optionalKey(JsonNodeSchema),
})

export type ReportedIssue = Schema.Schema.Type<typeof ReportedIssueSchema>

export const AgentInsightsReportSchema = Schema.Struct({
  project_id: Schema.String.check(Schema.isUUID()),
  report_day: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  issues: Schema.Array(ReportedIssueSchema),
})

export type AgentInsightsReport = Schema.Schema.Type<typeof AgentInsightsReportSchema>

export const AgentInsightsIssueUpdateSchema = Schema.Struct({
  project_id: Schema.String.check(Schema.isUUID()),
  status: Schema.Literals(['open', 'resolved', 'closed']),
  close_note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
    }),
  ),
})

export type AgentInsightsIssueUpdate = Schema.Schema.Type<typeof AgentInsightsIssueUpdateSchema>

export const WebhookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  secret_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const AlertTriggerConfigSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  alert_trigger_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  type: Schema.Literals([
    'scope:project',
    'threshold:feedback_score',
    'threshold:cost',
    'threshold:latency',
    'threshold:errors',
    'filter:guardrail_type',
  ]),
  config_value: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  group_index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AlertTriggerConfig = Schema.Schema.Type<typeof AlertTriggerConfigSchema>

export const AlertTriggerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  alert_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  event_type: Schema.Literals([
    'trace:errors',
    'trace:feedback_score',
    'trace_thread:feedback_score',
    'prompt:created',
    'prompt:committed',
    'trace:guardrails_triggered',
    'prompt:deleted',
    'experiment:finished',
    'trace:cost',
    'trace:latency',
  ]),
  trigger_configs: Schema.optionalKey(Schema.Array(AlertTriggerConfigSchema)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AlertTrigger = Schema.Schema.Type<typeof AlertTriggerSchema>

export const AlertSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  alert_type: Schema.optionalKey(Schema.Literals(['general', 'slack', 'pagerduty'])),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  custom_fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      }),
    ).annotate({
      description:
        "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
    }),
  ),
  webhook: WebhookSchema,
  triggers: Schema.optionalKey(Schema.Array(AlertTriggerSchema)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
    }),
  ),
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AlertTriggerConfigWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.Literals([
    'scope:project',
    'threshold:feedback_score',
    'threshold:cost',
    'threshold:latency',
    'threshold:errors',
    'filter:guardrail_type',
  ]),
  config_value: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  group_index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
    }),
  ),
})

export type AlertTriggerConfigWrite = Schema.Schema.Type<typeof AlertTriggerConfigWriteSchema>

export const AlertTriggerWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  event_type: Schema.Literals([
    'trace:errors',
    'trace:feedback_score',
    'trace_thread:feedback_score',
    'prompt:created',
    'prompt:committed',
    'trace:guardrails_triggered',
    'prompt:deleted',
    'experiment:finished',
    'trace:cost',
    'trace:latency',
  ]),
  trigger_configs: Schema.optionalKey(Schema.Array(AlertTriggerConfigWriteSchema)),
})

export type AlertTriggerWrite = Schema.Schema.Type<typeof AlertTriggerWriteSchema>

export const WebhookWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  secret_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type WebhookWrite = Schema.Schema.Type<typeof WebhookWriteSchema>

export const AlertWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  alert_type: Schema.optionalKey(Schema.Literals(['general', 'slack', 'pagerduty'])),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  custom_fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      }),
    ).annotate({
      description:
        "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
    }),
  ),
  webhook: WebhookWriteSchema,
  triggers: Schema.optionalKey(Schema.Array(AlertTriggerWriteSchema)),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
    }),
  ),
})

export type AlertWrite = Schema.Schema.Type<typeof AlertWriteSchema>

export const BatchDeleteSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
    Schema.isUnique(),
  ),
})

export type BatchDelete = Schema.Schema.Type<typeof BatchDeleteSchema>

export const WebhookPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  secret_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type WebhookPublic = Schema.Schema.Type<typeof WebhookPublicSchema>

export const AlertTriggerConfigPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  alert_trigger_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  type: Schema.Literals([
    'scope:project',
    'threshold:feedback_score',
    'threshold:cost',
    'threshold:latency',
    'threshold:errors',
    'filter:guardrail_type',
  ]),
  config_value: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  group_index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AlertTriggerConfigPublic = Schema.Schema.Type<typeof AlertTriggerConfigPublicSchema>

export const AlertTriggerPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  alert_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  event_type: Schema.Literals([
    'trace:errors',
    'trace:feedback_score',
    'trace_thread:feedback_score',
    'prompt:created',
    'prompt:committed',
    'trace:guardrails_triggered',
    'prompt:deleted',
    'experiment:finished',
    'trace:cost',
    'trace:latency',
  ]),
  trigger_configs: Schema.optionalKey(Schema.Array(AlertTriggerConfigPublicSchema)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AlertTriggerPublic = Schema.Schema.Type<typeof AlertTriggerPublicSchema>

export const AlertPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  alert_type: Schema.optionalKey(Schema.Literals(['general', 'slack', 'pagerduty'])),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  custom_fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      }),
    ).annotate({
      description:
        "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
    }),
  ),
  webhook: WebhookPublicSchema,
  triggers: Schema.optionalKey(Schema.Array(AlertTriggerPublicSchema)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
    }),
  ),
})

export type AlertPublic = Schema.Schema.Type<typeof AlertPublicSchema>

export const AlertPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(AlertPublicSchema)),
  sortable_by: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AlertPagePublic = Schema.Schema.Type<typeof AlertPagePublicSchema>

export const WebhookExamplesSchema = Schema.Struct({
  response_examples: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
})

export type WebhookExamples = Schema.Schema.Type<typeof WebhookExamplesSchema>

export const WebhookTestResultSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literals(['success', 'failure'])),
  status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  request_body: Schema.optionalKey(Schema.String),
  error_message: Schema.optionalKey(Schema.String),
})

export type WebhookTestResult = Schema.Schema.Type<typeof WebhookTestResultSchema>

export const AnnotationQueueItemIdsSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
    Schema.isUnique(),
  ),
})

export type AnnotationQueueItemIds = Schema.Schema.Type<typeof AnnotationQueueItemIdsSchema>

export const AutomationFilterSchema = Schema.Struct({
  field: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
  }),
  operator: Schema.Literals([
    'contains',
    'not_contains',
    'starts_with',
    'ends_with',
    '=',
    '!=',
    '>',
    '>=',
    '<',
    '<=',
    'is_empty',
    'is_not_empty',
    'in',
    'not_in',
  ]),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
})

export type AutomationFilter = Schema.Schema.Type<typeof AutomationFilterSchema>

export const AnnotationQueueAutomationSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  filter_groups: Schema.optionalKey(
    Schema.Array(
      Schema.Array(AutomationFilterSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(50))
        .annotate({
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(5))
      .annotate({
        description:
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      }),
  ),
  max_items_in_queue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clear_max_items_in_queue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, removes the item ceiling so automation adds without bound',
    }),
  ),
})

export type AnnotationQueueAutomation = Schema.Schema.Type<typeof AnnotationQueueAutomationSchema>

export const AnnotationQueueAnnotatorViewSchema = Schema.Struct({
  html: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 200000, {
        expected: 'a string of at most 200000 characters',
      }),
    ).annotate({
      description:
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    }),
  ),
  kit_version: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ description: 'Version of the view kit the html was written for' }),
  ),
  summary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'What annotators see in the view, in one or two sentences' }),
  ),
})

export type AnnotationQueueAnnotatorView = Schema.Schema.Type<
  typeof AnnotationQueueAnnotatorViewSchema
>

export const AnnotationQueueReviewerSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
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
}).annotate({ readOnly: true })

export type AnnotationQueueReviewer = Schema.Schema.Type<typeof AnnotationQueueReviewerSchema>

export const FeedbackScoreAverageSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  value: Schema.Number,
})

export type FeedbackScoreAverage = Schema.Schema.Type<typeof FeedbackScoreAverageSchema>

export const AnnotationQueueSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_id: Schema.String.check(Schema.isUUID()),
  project_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(Schema.String),
  scope: Schema.Literals(['trace', 'thread']),
  comments_enabled: Schema.optionalKey(Schema.Boolean),
  feedback_definition_names: Schema.optionalKey(Schema.Array(Schema.String)),
  annotators_per_item: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  lock_timeout_seconds: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
  automation: Schema.optionalKey(AnnotationQueueAutomationSchema),
  annotator_view: Schema.optionalKey(AnnotationQueueAnnotatorViewSchema),
  reviewers: Schema.optionalKey(
    Schema.Array(AnnotationQueueReviewerSchema).annotate({ readOnly: true }),
  ),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAverageSchema).annotate({ readOnly: true }),
  ),
  items_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ description: 'List of annotation queues to create' })

export type AnnotationQueue = Schema.Schema.Type<typeof AnnotationQueueSchema>

export const AnnotationQueueAnnotatorViewWriteSchema = Schema.Struct({
  html: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 200000, {
        expected: 'a string of at most 200000 characters',
      }),
    ).annotate({
      description:
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    }),
  ),
  kit_version: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ description: 'Version of the view kit the html was written for' }),
  ),
  summary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'What annotators see in the view, in one or two sentences' }),
  ),
})

export type AnnotationQueueAnnotatorViewWrite = Schema.Schema.Type<
  typeof AnnotationQueueAnnotatorViewWriteSchema
>

export const AutomationFilterWriteSchema = Schema.Struct({
  field: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
  }),
  operator: Schema.Literals([
    'contains',
    'not_contains',
    'starts_with',
    'ends_with',
    '=',
    '!=',
    '>',
    '>=',
    '<',
    '<=',
    'is_empty',
    'is_not_empty',
    'in',
    'not_in',
  ]),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
})

export type AutomationFilterWrite = Schema.Schema.Type<typeof AutomationFilterWriteSchema>

export const AnnotationQueueAutomationWriteSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  filter_groups: Schema.optionalKey(
    Schema.Array(
      Schema.Array(AutomationFilterWriteSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(50))
        .annotate({
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(5))
      .annotate({
        description:
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      }),
  ),
  max_items_in_queue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  clear_max_items_in_queue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, removes the item ceiling so automation adds without bound',
    }),
  ),
})

export type AnnotationQueueAutomationWrite = Schema.Schema.Type<
  typeof AnnotationQueueAutomationWriteSchema
>

export const AnnotationQueueWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_id: Schema.String.check(Schema.isUUID()),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(Schema.String),
  scope: Schema.Literals(['trace', 'thread']),
  comments_enabled: Schema.optionalKey(Schema.Boolean),
  feedback_definition_names: Schema.optionalKey(Schema.Array(Schema.String)),
  annotators_per_item: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  lock_timeout_seconds: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
  automation: Schema.optionalKey(AnnotationQueueAutomationWriteSchema),
  annotator_view: Schema.optionalKey(AnnotationQueueAnnotatorViewWriteSchema),
}).annotate({ description: 'List of annotation queues to create' })

export type AnnotationQueueWrite = Schema.Schema.Type<typeof AnnotationQueueWriteSchema>

export const AnnotationQueueBatchSchema = Schema.Struct({
  annotation_queues: Schema.Array(AnnotationQueueSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
    .annotate({ description: 'List of annotation queues to create' }),
}).annotate({ description: 'Batch of annotation queues to create' })

export type AnnotationQueueBatch = Schema.Schema.Type<typeof AnnotationQueueBatchSchema>

export const AnnotationQueueBatchWriteSchema = Schema.Struct({
  annotation_queues: Schema.Array(AnnotationQueueWriteSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
    .annotate({ description: 'List of annotation queues to create' }),
}).annotate({ description: 'Batch of annotation queues to create' })

export type AnnotationQueueBatchWrite = Schema.Schema.Type<typeof AnnotationQueueBatchWriteSchema>

export const AnnotationQueueAnnotatorViewPublicSchema = Schema.Struct({
  html: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 200000, {
        expected: 'a string of at most 200000 characters',
      }),
    ).annotate({
      description:
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    }),
  ),
  kit_version: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ description: 'Version of the view kit the html was written for' }),
  ),
  summary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'What annotators see in the view, in one or two sentences' }),
  ),
})

export type AnnotationQueueAnnotatorViewPublic = Schema.Schema.Type<
  typeof AnnotationQueueAnnotatorViewPublicSchema
>

export const AutomationFilterPublicSchema = Schema.Struct({
  field: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
  }),
  operator: Schema.Literals([
    'contains',
    'not_contains',
    'starts_with',
    'ends_with',
    '=',
    '!=',
    '>',
    '>=',
    '<',
    '<=',
    'is_empty',
    'is_not_empty',
    'in',
    'not_in',
  ]),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
})

export type AutomationFilterPublic = Schema.Schema.Type<typeof AutomationFilterPublicSchema>

export const AnnotationQueueAutomationPublicSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  filter_groups: Schema.optionalKey(
    Schema.Array(
      Schema.Array(AutomationFilterPublicSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(50))
        .annotate({
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(5))
      .annotate({
        description:
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      }),
  ),
  max_items_in_queue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type AnnotationQueueAutomationPublic = Schema.Schema.Type<
  typeof AnnotationQueueAutomationPublicSchema
>

export const AnnotationQueueReviewerPublicSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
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
}).annotate({ readOnly: true })

export type AnnotationQueueReviewerPublic = Schema.Schema.Type<
  typeof AnnotationQueueReviewerPublicSchema
>

export const FeedbackScoreAveragePublicSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  value: Schema.Number,
}).annotate({ readOnly: true })

export type FeedbackScoreAveragePublic = Schema.Schema.Type<typeof FeedbackScoreAveragePublicSchema>

export const AnnotationQueuePublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_id: Schema.String.check(Schema.isUUID()),
  project_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(Schema.String),
  scope: Schema.Literals(['trace', 'thread']),
  comments_enabled: Schema.optionalKey(Schema.Boolean),
  feedback_definition_names: Schema.optionalKey(Schema.Array(Schema.String)),
  annotators_per_item: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  lock_timeout_seconds: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
  automation: Schema.optionalKey(AnnotationQueueAutomationPublicSchema),
  annotator_view: Schema.optionalKey(AnnotationQueueAnnotatorViewPublicSchema),
  reviewers: Schema.optionalKey(
    Schema.Array(AnnotationQueueReviewerPublicSchema).annotate({ readOnly: true }),
  ),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAveragePublicSchema).annotate({ readOnly: true }),
  ),
  items_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AnnotationQueuePublic = Schema.Schema.Type<typeof AnnotationQueuePublicSchema>

export const AnnotationQueuePagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(AnnotationQueuePublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AnnotationQueuePagePublic = Schema.Schema.Type<typeof AnnotationQueuePagePublicSchema>

export const ItemLockInfoSchema = Schema.Struct({
  active_locks: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  locked_by: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ItemLockInfo = Schema.Schema.Type<typeof ItemLockInfoSchema>

export const LocksResponseSchema = Schema.Struct({
  locks: Schema.optionalKey(Schema.Record(Schema.String, ItemLockInfoSchema)),
})

export type LocksResponse = Schema.Schema.Type<typeof LocksResponseSchema>

export const LockResponseSchema = Schema.Struct({
  acquired: Schema.optionalKey(Schema.Boolean),
  item_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  locked_by: Schema.optionalKey(Schema.String),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type LockResponse = Schema.Schema.Type<typeof LockResponseSchema>

export const AnnotationQueueItemPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  source: Schema.optionalKey(Schema.Literals(['manual', 'automated'])),
})

export type AnnotationQueueItemPublic = Schema.Schema.Type<typeof AnnotationQueueItemPublicSchema>

export const AnnotationQueueItemsPublicSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(AnnotationQueueItemPublicSchema)),
})

export type AnnotationQueueItemsPublic = Schema.Schema.Type<typeof AnnotationQueueItemsPublicSchema>

export const AnnotationQueueItemIdsPublicSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
    Schema.isUnique(),
  ),
})

export type AnnotationQueueItemIdsPublic = Schema.Schema.Type<
  typeof AnnotationQueueItemIdsPublicSchema
>

export const AnnotationQueueUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  description: Schema.optionalKey(Schema.String),
  instructions: Schema.optionalKey(Schema.String),
  comments_enabled: Schema.optionalKey(Schema.Boolean),
  feedback_definition_names: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  annotators_per_item: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  lock_timeout_seconds: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
  automation: Schema.optionalKey(AnnotationQueueAutomationSchema),
  annotator_view: Schema.optionalKey(AnnotationQueueAnnotatorViewSchema),
})

export type AnnotationQueueUpdate = Schema.Schema.Type<typeof AnnotationQueueUpdateSchema>

export const AssertionResultBatchItemSchema = Schema.Struct({
  entity_id: Schema.String.check(Schema.isUUID()),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  status: Schema.Literals(['passed', 'failed']),
  reason: Schema.optionalKey(Schema.String),
  source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
})

export type AssertionResultBatchItem = Schema.Schema.Type<typeof AssertionResultBatchItemSchema>

export const AssertionResultBatchSchema = Schema.Struct({
  entity_type: Schema.Literals(['TRACE', 'SPAN', 'THREAD']),
  assertion_results: Schema.Array(AssertionResultBatchItemSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
  ),
})

export type AssertionResultBatch = Schema.Schema.Type<typeof AssertionResultBatchSchema>

export const AttachmentSchema = Schema.Struct({
  link: Schema.optionalKey(Schema.String),
  file_name: Schema.String,
  file_size: Schema.Union([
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
  mime_type: Schema.String,
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const AttachmentPageSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(AttachmentSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AttachmentPage = Schema.Schema.Type<typeof AttachmentPageSchema>

export const MultipartUploadPartSchema = Schema.Struct({
  e_tag: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  part_number: Schema.Number.check(Schema.isInt32()),
})

export type MultipartUploadPart = Schema.Schema.Type<typeof MultipartUploadPartSchema>

export const CompleteMultipartUploadRequestSchema = Schema.Struct({
  file_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  entity_type: Schema.Literals(['trace', 'span']),
  entity_id: Schema.String.check(Schema.isUUID()),
  container_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  file_size: Schema.Union([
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
  mime_type: Schema.optionalKey(Schema.String),
  upload_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  uploaded_file_parts: Schema.Array(MultipartUploadPartSchema).check(Schema.isMinLength(1)),
})

export type CompleteMultipartUploadRequest = Schema.Schema.Type<
  typeof CompleteMultipartUploadRequestSchema
>

export const DeleteAttachmentsRequestSchema = Schema.Struct({
  file_names: Schema.Array(Schema.String).check(Schema.isUnique()),
  entity_type: Schema.Literals(['trace', 'span']),
  entity_id: Schema.String.check(Schema.isUUID()),
  container_id: Schema.String.check(Schema.isUUID()),
})

export type DeleteAttachmentsRequest = Schema.Schema.Type<typeof DeleteAttachmentsRequestSchema>

export const StartMultipartUploadResponseSchema = Schema.Struct({
  upload_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  pre_sign_urls: Schema.Array(Schema.String),
})

export type StartMultipartUploadResponse = Schema.Schema.Type<
  typeof StartMultipartUploadResponseSchema
>

export const StartMultipartUploadRequestSchema = Schema.Struct({
  file_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  num_of_file_parts: Schema.Number.check(Schema.isInt32()),
  mime_type: Schema.optionalKey(Schema.String),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  entity_type: Schema.Literals(['trace', 'span']),
  entity_id: Schema.String.check(Schema.isUUID()),
  container_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  path: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type StartMultipartUploadRequest = Schema.Schema.Type<
  typeof StartMultipartUploadRequestSchema
>

export const AuthDetailsHolderSchema = Schema.Struct({})

export type AuthDetailsHolder = Schema.Schema.Type<typeof AuthDetailsHolderSchema>

export const WorkspaceNameHolderSchema = Schema.Struct({
  workspace_name: Schema.optionalKey(Schema.String),
})

export type WorkspaceNameHolder = Schema.Schema.Type<typeof WorkspaceNameHolderSchema>

export const AudioUrlSchema = Schema.Struct({ url: Schema.String })

export type AudioUrl = Schema.Schema.Type<typeof AudioUrlSchema>

export const ProjectReferenceSchema = Schema.Struct({
  project_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Project ID' }),
  project_name: Schema.String.annotate({ description: 'Project name' }),
}).annotate({ description: 'Project reference with ID and name', readOnly: true })

export type ProjectReference = Schema.Schema.Type<typeof ProjectReferenceSchema>

export const AutomationRuleEvaluatorSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Primary project ID (legacy field for backwards compatibility)',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary project name (legacy field for backwards compatibility)',
      readOnly: true,
    }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(ProjectReferenceSchema)
      .check(Schema.isUnique())
      .annotate({
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      }),
  ),
  project_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Project IDs for write operations (used when creating/updating rules)',
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description: 'Project IDs for write operations (used when creating/updating rules)',
      }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  sampling_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  trigger_scope: Schema.optionalKey(
    Schema.Literals(['production', 'experiment', 'both']).annotate({
      description:
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals([
    'llm_as_judge',
    'user_defined_metric_python',
    'trace_thread_llm_as_judge',
    'trace_thread_user_defined_metric_python',
    'span_llm_as_judge',
    'span_user_defined_metric_python',
  ]),
  action: Schema.Literals(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluator = Schema.Schema.Type<typeof AutomationRuleEvaluatorSchema>

export const TraceFilterSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TraceFilter = Schema.Schema.Type<typeof TraceFilterSchema>

export const LlmAsJudgeModelParametersSchema = Schema.Struct({
  name: Schema.String,
  temperature: Schema.optionalKey(Schema.Number),
  seed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  custom_parameters: Schema.optionalKey(JsonNodeSchema),
  api: Schema.optionalKey(Schema.Literal('decisions')),
})

export type LlmAsJudgeModelParameters = Schema.Schema.Type<typeof LlmAsJudgeModelParametersSchema>

export const ImageUrlSchema = Schema.Struct({
  url: Schema.String,
  detail: Schema.optionalKey(Schema.String),
})

export type ImageUrl = Schema.Schema.Type<typeof ImageUrlSchema>

export const VideoUrlSchema = Schema.Struct({ url: Schema.String })

export type VideoUrl = Schema.Schema.Type<typeof VideoUrlSchema>

export const LlmAsJudgeMessageContentSchema = Schema.Struct({
  type: Schema.String,
  text: Schema.optionalKey(Schema.String),
  image_url: Schema.optionalKey(ImageUrlSchema),
  video_url: Schema.optionalKey(VideoUrlSchema),
  audio_url: Schema.optionalKey(AudioUrlSchema),
})

export type LlmAsJudgeMessageContent = Schema.Schema.Type<typeof LlmAsJudgeMessageContentSchema>

export const LlmAsJudgeMessageSchema = Schema.Struct({
  role: Schema.Literals(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
  content: Schema.optionalKey(Schema.String),
  content_array: Schema.optionalKey(Schema.Array(LlmAsJudgeMessageContentSchema)),
  string_content: Schema.optionalKey(Schema.Boolean),
  structured_content: Schema.optionalKey(Schema.Boolean),
})

export type LlmAsJudgeMessage = Schema.Schema.Type<typeof LlmAsJudgeMessageSchema>

export const LlmAsJudgeOutputSchemaSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literals(['BOOLEAN', 'INTEGER', 'DOUBLE']),
  description: Schema.String,
})

export type LlmAsJudgeOutputSchema = Schema.Schema.Type<typeof LlmAsJudgeOutputSchemaSchema>

export const LlmAsJudgeCodeSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersSchema,
  messages: Schema.Array(LlmAsJudgeMessageSchema),
  variables: Schema.Record(Schema.String, Schema.String),
  schema: Schema.Array(LlmAsJudgeOutputSchemaSchema),
  max_cost_usd: Schema.optionalKey(Schema.Number),
})

export type LlmAsJudgeCode = Schema.Schema.Type<typeof LlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorLlmAsJudgeSchema = (() => {
  const M0 = AutomationRuleEvaluatorSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceFilterSchema)),
    code: Schema.optionalKey(LlmAsJudgeCodeSchema),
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

export type AutomationRuleEvaluatorLlmAsJudge = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorLlmAsJudgeSchema
>

export const SpanFilterSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type SpanFilter = Schema.Schema.Type<typeof SpanFilterSchema>

export const SpanLlmAsJudgeCodeSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersSchema,
  messages: Schema.Array(LlmAsJudgeMessageSchema),
  variables: Schema.Record(Schema.String, Schema.String),
  schema: Schema.Array(LlmAsJudgeOutputSchemaSchema),
})

export type SpanLlmAsJudgeCode = Schema.Schema.Type<typeof SpanLlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgeSchema = (() => {
  const M0 = AutomationRuleEvaluatorSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(SpanFilterSchema)),
    code: Schema.optionalKey(SpanLlmAsJudgeCodeSchema),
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

export type AutomationRuleEvaluatorSpanLlmAsJudge = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeSchema
>

export const SpanUserDefinedMetricPythonCodeSchema = Schema.Struct({
  metric: Schema.String,
  arguments: Schema.Record(Schema.String, Schema.String),
})

export type SpanUserDefinedMetricPythonCode = Schema.Schema.Type<
  typeof SpanUserDefinedMetricPythonCodeSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema = (() => {
  const M0 = AutomationRuleEvaluatorSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(SpanFilterSchema)),
    code: Schema.optionalKey(SpanUserDefinedMetricPythonCodeSchema),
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

export type AutomationRuleEvaluatorSpanUserDefinedMetricPython = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema
>

export const TraceThreadFilterSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TraceThreadFilter = Schema.Schema.Type<typeof TraceThreadFilterSchema>

export const TraceThreadLlmAsJudgeCodeSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersSchema,
  messages: Schema.Array(LlmAsJudgeMessageSchema),
  schema: Schema.Array(LlmAsJudgeOutputSchemaSchema),
  max_cost_usd: Schema.optionalKey(Schema.Number),
})

export type TraceThreadLlmAsJudgeCode = Schema.Schema.Type<typeof TraceThreadLlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema = (() => {
  const M0 = AutomationRuleEvaluatorSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceThreadFilterSchema)),
    code: Schema.optionalKey(TraceThreadLlmAsJudgeCodeSchema),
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

export type AutomationRuleEvaluatorTraceThreadLlmAsJudge = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema
>

export const TraceThreadUserDefinedMetricPythonCodeSchema = Schema.Struct({ metric: Schema.String })

export type TraceThreadUserDefinedMetricPythonCode = Schema.Schema.Type<
  typeof TraceThreadUserDefinedMetricPythonCodeSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema = (() => {
  const M0 = AutomationRuleEvaluatorSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceThreadFilterSchema)),
    code: Schema.optionalKey(TraceThreadUserDefinedMetricPythonCodeSchema),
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

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema
>

export const UserDefinedMetricPythonCodeSchema = Schema.Struct({
  metric: Schema.String,
  arguments: Schema.Record(Schema.String, Schema.String),
})

export type UserDefinedMetricPythonCode = Schema.Schema.Type<
  typeof UserDefinedMetricPythonCodeSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonSchema = (() => {
  const M0 = AutomationRuleEvaluatorSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceFilterSchema)),
    code: Schema.optionalKey(UserDefinedMetricPythonCodeSchema),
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

export type AutomationRuleEvaluatorUserDefinedMetricPython = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonSchema
>

export const AudioUrlWriteSchema = Schema.Struct({ url: Schema.String })

export type AudioUrlWrite = Schema.Schema.Type<typeof AudioUrlWriteSchema>

export const AutomationRuleEvaluatorWriteSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Primary project ID (legacy field for backwards compatibility)',
    }),
  ),
  project_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Project IDs for write operations (used when creating/updating rules)',
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description: 'Project IDs for write operations (used when creating/updating rules)',
      }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  sampling_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  trigger_scope: Schema.optionalKey(
    Schema.Literals(['production', 'experiment', 'both']).annotate({
      description:
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
    }),
  ),
  type: Schema.Literals([
    'llm_as_judge',
    'user_defined_metric_python',
    'trace_thread_llm_as_judge',
    'trace_thread_user_defined_metric_python',
    'span_llm_as_judge',
    'span_user_defined_metric_python',
  ]),
  action: Schema.Literals(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorWrite = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorWriteSchema
>

export const TraceFilterWriteSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TraceFilterWrite = Schema.Schema.Type<typeof TraceFilterWriteSchema>

export const JsonNodeWriteSchema = Schema.Struct({})

export type JsonNodeWrite = Schema.Schema.Type<typeof JsonNodeWriteSchema>

export const LlmAsJudgeModelParametersWriteSchema = Schema.Struct({
  name: Schema.String,
  temperature: Schema.optionalKey(Schema.Number),
  seed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  custom_parameters: Schema.optionalKey(JsonNodeWriteSchema),
  api: Schema.optionalKey(Schema.Literal('decisions')),
})

export type LlmAsJudgeModelParametersWrite = Schema.Schema.Type<
  typeof LlmAsJudgeModelParametersWriteSchema
>

export const ImageUrlWriteSchema = Schema.Struct({
  url: Schema.String,
  detail: Schema.optionalKey(Schema.String),
})

export type ImageUrlWrite = Schema.Schema.Type<typeof ImageUrlWriteSchema>

export const VideoUrlWriteSchema = Schema.Struct({ url: Schema.String })

export type VideoUrlWrite = Schema.Schema.Type<typeof VideoUrlWriteSchema>

export const LlmAsJudgeMessageContentWriteSchema = Schema.Struct({
  type: Schema.String,
  text: Schema.optionalKey(Schema.String),
  image_url: Schema.optionalKey(ImageUrlWriteSchema),
  video_url: Schema.optionalKey(VideoUrlWriteSchema),
  audio_url: Schema.optionalKey(AudioUrlWriteSchema),
})

export type LlmAsJudgeMessageContentWrite = Schema.Schema.Type<
  typeof LlmAsJudgeMessageContentWriteSchema
>

export const LlmAsJudgeMessageWriteSchema = Schema.Struct({
  role: Schema.Literals(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
  content: Schema.optionalKey(Schema.String),
  content_array: Schema.optionalKey(Schema.Array(LlmAsJudgeMessageContentWriteSchema)),
  string_content: Schema.optionalKey(Schema.Boolean),
  structured_content: Schema.optionalKey(Schema.Boolean),
})

export type LlmAsJudgeMessageWrite = Schema.Schema.Type<typeof LlmAsJudgeMessageWriteSchema>

export const LlmAsJudgeOutputSchemaWriteSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literals(['BOOLEAN', 'INTEGER', 'DOUBLE']),
  description: Schema.String,
})

export type LlmAsJudgeOutputSchemaWrite = Schema.Schema.Type<
  typeof LlmAsJudgeOutputSchemaWriteSchema
>

export const LlmAsJudgeCodeWriteSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: Schema.Array(LlmAsJudgeMessageWriteSchema),
  variables: Schema.Record(Schema.String, Schema.String),
  schema: Schema.Array(LlmAsJudgeOutputSchemaWriteSchema),
  max_cost_usd: Schema.optionalKey(Schema.Number),
})

export type LlmAsJudgeCodeWrite = Schema.Schema.Type<typeof LlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorLlmAsJudgeWriteSchema = (() => {
  const M0 = AutomationRuleEvaluatorWriteSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceFilterWriteSchema)),
    code: Schema.optionalKey(LlmAsJudgeCodeWriteSchema),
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

export type AutomationRuleEvaluatorLlmAsJudgeWrite = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorLlmAsJudgeWriteSchema
>

export const SpanFilterWriteSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type SpanFilterWrite = Schema.Schema.Type<typeof SpanFilterWriteSchema>

export const SpanLlmAsJudgeCodeWriteSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: Schema.Array(LlmAsJudgeMessageWriteSchema),
  variables: Schema.Record(Schema.String, Schema.String),
  schema: Schema.Array(LlmAsJudgeOutputSchemaWriteSchema),
})

export type SpanLlmAsJudgeCodeWrite = Schema.Schema.Type<typeof SpanLlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema = (() => {
  const M0 = AutomationRuleEvaluatorWriteSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(SpanFilterWriteSchema)),
    code: Schema.optionalKey(SpanLlmAsJudgeCodeWriteSchema),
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

export type AutomationRuleEvaluatorSpanLlmAsJudgeWrite = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema
>

export const SpanUserDefinedMetricPythonCodeWriteSchema = Schema.Struct({
  metric: Schema.String,
  arguments: Schema.Record(Schema.String, Schema.String),
})

export type SpanUserDefinedMetricPythonCodeWrite = Schema.Schema.Type<
  typeof SpanUserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema = (() => {
  const M0 = AutomationRuleEvaluatorWriteSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(SpanFilterWriteSchema)),
    code: Schema.optionalKey(SpanUserDefinedMetricPythonCodeWriteSchema),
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

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonWrite = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema
>

export const TraceThreadFilterWriteSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TraceThreadFilterWrite = Schema.Schema.Type<typeof TraceThreadFilterWriteSchema>

export const TraceThreadLlmAsJudgeCodeWriteSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: Schema.Array(LlmAsJudgeMessageWriteSchema),
  schema: Schema.Array(LlmAsJudgeOutputSchemaWriteSchema),
  max_cost_usd: Schema.optionalKey(Schema.Number),
})

export type TraceThreadLlmAsJudgeCodeWrite = Schema.Schema.Type<
  typeof TraceThreadLlmAsJudgeCodeWriteSchema
>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema = (() => {
  const M0 = AutomationRuleEvaluatorWriteSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceThreadFilterWriteSchema)),
    code: Schema.optionalKey(TraceThreadLlmAsJudgeCodeWriteSchema),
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

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgeWrite = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema
>

export const TraceThreadUserDefinedMetricPythonCodeWriteSchema = Schema.Struct({
  metric: Schema.String,
})

export type TraceThreadUserDefinedMetricPythonCodeWrite = Schema.Schema.Type<
  typeof TraceThreadUserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema = (() => {
  const M0 = AutomationRuleEvaluatorWriteSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceThreadFilterWriteSchema)),
    code: Schema.optionalKey(TraceThreadUserDefinedMetricPythonCodeWriteSchema),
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

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWrite = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema
>

export const UserDefinedMetricPythonCodeWriteSchema = Schema.Struct({
  metric: Schema.String,
  arguments: Schema.Record(Schema.String, Schema.String),
})

export type UserDefinedMetricPythonCodeWrite = Schema.Schema.Type<
  typeof UserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema = (() => {
  const M0 = AutomationRuleEvaluatorWriteSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceFilterWriteSchema)),
    code: Schema.optionalKey(UserDefinedMetricPythonCodeWriteSchema),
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

export type AutomationRuleEvaluatorUserDefinedMetricPythonWrite = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema
>

export const AudioUrlPublicSchema = Schema.Struct({ url: Schema.String })

export type AudioUrlPublic = Schema.Schema.Type<typeof AudioUrlPublicSchema>

export const ProjectReferencePublicSchema = Schema.Struct({
  project_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Project ID' }),
  project_name: Schema.String.annotate({ description: 'Project name' }),
}).annotate({ description: 'Project reference with ID and name', readOnly: true })

export type ProjectReferencePublic = Schema.Schema.Type<typeof ProjectReferencePublicSchema>

export const AutomationRuleEvaluatorPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Primary project ID (legacy field for backwards compatibility)',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary project name (legacy field for backwards compatibility)',
      readOnly: true,
    }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(ProjectReferencePublicSchema)
      .check(Schema.isUnique())
      .annotate({
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  sampling_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  trigger_scope: Schema.optionalKey(
    Schema.Literals(['production', 'experiment', 'both']).annotate({
      description:
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals([
    'llm_as_judge',
    'user_defined_metric_python',
    'trace_thread_llm_as_judge',
    'trace_thread_user_defined_metric_python',
    'span_llm_as_judge',
    'span_user_defined_metric_python',
  ]),
  action: Schema.Literals(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorPublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorPublicSchema
>

export const TraceFilterPublicSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TraceFilterPublic = Schema.Schema.Type<typeof TraceFilterPublicSchema>

export const JsonNodePublicSchema = Schema.Struct({})

export type JsonNodePublic = Schema.Schema.Type<typeof JsonNodePublicSchema>

export const LlmAsJudgeModelParametersPublicSchema = Schema.Struct({
  name: Schema.String,
  temperature: Schema.optionalKey(Schema.Number),
  seed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  custom_parameters: Schema.optionalKey(JsonNodePublicSchema),
  api: Schema.optionalKey(Schema.Literal('decisions')),
})

export type LlmAsJudgeModelParametersPublic = Schema.Schema.Type<
  typeof LlmAsJudgeModelParametersPublicSchema
>

export const ImageUrlPublicSchema = Schema.Struct({
  url: Schema.String,
  detail: Schema.optionalKey(Schema.String),
})

export type ImageUrlPublic = Schema.Schema.Type<typeof ImageUrlPublicSchema>

export const VideoUrlPublicSchema = Schema.Struct({ url: Schema.String })

export type VideoUrlPublic = Schema.Schema.Type<typeof VideoUrlPublicSchema>

export const LlmAsJudgeMessageContentPublicSchema = Schema.Struct({
  type: Schema.String,
  text: Schema.optionalKey(Schema.String),
  image_url: Schema.optionalKey(ImageUrlPublicSchema),
  video_url: Schema.optionalKey(VideoUrlPublicSchema),
  audio_url: Schema.optionalKey(AudioUrlPublicSchema),
})

export type LlmAsJudgeMessageContentPublic = Schema.Schema.Type<
  typeof LlmAsJudgeMessageContentPublicSchema
>

export const LlmAsJudgeMessagePublicSchema = Schema.Struct({
  role: Schema.Literals(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
  content: Schema.optionalKey(Schema.String),
  content_array: Schema.optionalKey(Schema.Array(LlmAsJudgeMessageContentPublicSchema)),
  string_content: Schema.optionalKey(Schema.Boolean),
  structured_content: Schema.optionalKey(Schema.Boolean),
})

export type LlmAsJudgeMessagePublic = Schema.Schema.Type<typeof LlmAsJudgeMessagePublicSchema>

export const LlmAsJudgeOutputSchemaPublicSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literals(['BOOLEAN', 'INTEGER', 'DOUBLE']),
  description: Schema.String,
})

export type LlmAsJudgeOutputSchemaPublic = Schema.Schema.Type<
  typeof LlmAsJudgeOutputSchemaPublicSchema
>

export const LlmAsJudgeCodePublicSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: Schema.Array(LlmAsJudgeMessagePublicSchema),
  variables: Schema.Record(Schema.String, Schema.String),
  schema: Schema.Array(LlmAsJudgeOutputSchemaPublicSchema),
  max_cost_usd: Schema.optionalKey(Schema.Number),
})

export type LlmAsJudgeCodePublic = Schema.Schema.Type<typeof LlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorLlmAsJudgePublicSchema = (() => {
  const M0 = AutomationRuleEvaluatorPublicSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceFilterPublicSchema)),
    code: Schema.optionalKey(LlmAsJudgeCodePublicSchema),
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

export type AutomationRuleEvaluatorLlmAsJudgePublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorLlmAsJudgePublicSchema
>

export const AutomationRuleEvaluatorObjectObjectPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Primary project ID (legacy field for backwards compatibility)',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary project name (legacy field for backwards compatibility)',
      readOnly: true,
    }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(ProjectReferencePublicSchema)
      .check(Schema.isUnique())
      .annotate({
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  sampling_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  trigger_scope: Schema.optionalKey(
    Schema.Literals(['production', 'experiment', 'both']).annotate({
      description:
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals([
    'llm_as_judge',
    'user_defined_metric_python',
    'trace_thread_llm_as_judge',
    'trace_thread_user_defined_metric_python',
    'span_llm_as_judge',
    'span_user_defined_metric_python',
  ]),
  action: Schema.Literals(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorObjectObjectPublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorObjectObjectPublicSchema
>

export const AutomationRuleEvaluatorPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(AutomationRuleEvaluatorObjectObjectPublicSchema)),
  sortable_by: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AutomationRuleEvaluatorPagePublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorPagePublicSchema
>

export const SpanFilterPublicSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type SpanFilterPublic = Schema.Schema.Type<typeof SpanFilterPublicSchema>

export const SpanLlmAsJudgeCodePublicSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: Schema.Array(LlmAsJudgeMessagePublicSchema),
  variables: Schema.Record(Schema.String, Schema.String),
  schema: Schema.Array(LlmAsJudgeOutputSchemaPublicSchema),
})

export type SpanLlmAsJudgeCodePublic = Schema.Schema.Type<typeof SpanLlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema = (() => {
  const M0 = AutomationRuleEvaluatorPublicSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(SpanFilterPublicSchema)),
    code: Schema.optionalKey(SpanLlmAsJudgeCodePublicSchema),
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

export type AutomationRuleEvaluatorSpanLlmAsJudgePublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema
>

export const SpanUserDefinedMetricPythonCodePublicSchema = Schema.Struct({
  metric: Schema.String,
  arguments: Schema.Record(Schema.String, Schema.String),
})

export type SpanUserDefinedMetricPythonCodePublic = Schema.Schema.Type<
  typeof SpanUserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema = (() => {
  const M0 = AutomationRuleEvaluatorPublicSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(SpanFilterPublicSchema)),
    code: Schema.optionalKey(SpanUserDefinedMetricPythonCodePublicSchema),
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

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema
>

export const TraceThreadFilterPublicSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TraceThreadFilterPublic = Schema.Schema.Type<typeof TraceThreadFilterPublicSchema>

export const TraceThreadLlmAsJudgeCodePublicSchema = Schema.Struct({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: Schema.Array(LlmAsJudgeMessagePublicSchema),
  schema: Schema.Array(LlmAsJudgeOutputSchemaPublicSchema),
  max_cost_usd: Schema.optionalKey(Schema.Number),
})

export type TraceThreadLlmAsJudgeCodePublic = Schema.Schema.Type<
  typeof TraceThreadLlmAsJudgeCodePublicSchema
>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema = (() => {
  const M0 = AutomationRuleEvaluatorPublicSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceThreadFilterPublicSchema)),
    code: Schema.optionalKey(TraceThreadLlmAsJudgeCodePublicSchema),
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

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgePublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema
>

export const TraceThreadUserDefinedMetricPythonCodePublicSchema = Schema.Struct({
  metric: Schema.String,
})

export type TraceThreadUserDefinedMetricPythonCodePublic = Schema.Schema.Type<
  typeof TraceThreadUserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema = (() => {
  const M0 = AutomationRuleEvaluatorPublicSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceThreadFilterPublicSchema)),
    code: Schema.optionalKey(TraceThreadUserDefinedMetricPythonCodePublicSchema),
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

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema
>

export const UserDefinedMetricPythonCodePublicSchema = Schema.Struct({
  metric: Schema.String,
  arguments: Schema.Record(Schema.String, Schema.String),
})

export type UserDefinedMetricPythonCodePublic = Schema.Schema.Type<
  typeof UserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema = (() => {
  const M0 = AutomationRuleEvaluatorPublicSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceFilterPublicSchema)),
    code: Schema.optionalKey(UserDefinedMetricPythonCodePublicSchema),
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

export type AutomationRuleEvaluatorUserDefinedMetricPythonPublic = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema
>

export const LogItemSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  rule_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  level: Schema.optionalKey(
    Schema.Literals(['INFO', 'WARN', 'ERROR', 'DEBUG', 'TRACE']).annotate({ readOnly: true }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  markers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
      readOnly: true,
    }),
  ),
})

export type LogItem = Schema.Schema.Type<typeof LogItemSchema>

export const LogPageSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(LogItemSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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

export type LogPage = Schema.Schema.Type<typeof LogPageSchema>

export const OnlineScoringStatusSchema = Schema.Struct({
  rule_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  suite_assertion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set for a test suite's assertion judge, whose rule id is not stable",
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['retrying', 'failed', 'skipped']).annotate({ readOnly: true }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
      'not_configured',
      'authentication',
      'not_found',
      'rejected',
      'refused',
      'rate_limited',
      'timeout',
      'unreachable',
      'server_error',
      'no_score',
      'unresolved_arguments',
      'other',
    ]).annotate({ readOnly: true }),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The failed delivery while retrying; 0 otherwise',
      readOnly: true,
    }),
  ),
  max_attempts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Deliveries before giving up while retrying; 0 otherwise',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type OnlineScoringStatus = Schema.Schema.Type<typeof OnlineScoringStatusSchema>

export const OnlineScoringStatusListSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(OnlineScoringStatusSchema)),
})

export type OnlineScoringStatusList = Schema.Schema.Type<typeof OnlineScoringStatusListSchema>

export const AutomationRuleEvaluatorUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  sampling_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  trigger_scope: Schema.optionalKey(Schema.Literals(['production', 'experiment', 'both'])),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Primary project ID (legacy field, maintained for backwards compatibility)',
    }),
  ),
  project_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Multiple project IDs (new field for multi-project support)',
      }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'Multiple project IDs (new field for multi-project support)' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ]),
  ),
  action: Schema.Literals(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorUpdate = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUpdateSchema
>

export const AutomationRuleEvaluatorUpdateLlmAsJudgeSchema = (() => {
  const M0 = AutomationRuleEvaluatorUpdateSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceFilterSchema)),
    code: Schema.optionalKey(LlmAsJudgeCodeSchema),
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

export type AutomationRuleEvaluatorUpdateLlmAsJudge = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUpdateLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema = (() => {
  const M0 = AutomationRuleEvaluatorUpdateSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(SpanFilterSchema)),
    code: Schema.optionalKey(SpanLlmAsJudgeCodeSchema),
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

export type AutomationRuleEvaluatorUpdateSpanLlmAsJudge = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema = (() => {
  const M0 = AutomationRuleEvaluatorUpdateSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(SpanFilterSchema)),
    code: Schema.optionalKey(SpanUserDefinedMetricPythonCodeSchema),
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

export type AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPython = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema
>

export const AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema = (() => {
  const M0 = AutomationRuleEvaluatorUpdateSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceThreadFilterSchema)),
    code: Schema.optionalKey(TraceThreadLlmAsJudgeCodeSchema),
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

export type AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudge = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema = (() => {
  const M0 = AutomationRuleEvaluatorUpdateSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceThreadFilterSchema)),
    code: Schema.optionalKey(TraceThreadUserDefinedMetricPythonCodeSchema),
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

export type AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPython = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema
>

export const AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema = (() => {
  const M0 = AutomationRuleEvaluatorUpdateSchema
  const M1 = Schema.Struct({
    filters: Schema.optionalKey(Schema.Array(TraceFilterSchema)),
    code: Schema.optionalKey(UserDefinedMetricPythonCodeSchema),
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

export type AutomationRuleEvaluatorUpdateUserDefinedMetricPython = Schema.Schema.Type<
  typeof AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema
>

export const FunctionCallSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  arguments: Schema.optionalKey(Schema.String),
})

export type FunctionCall = Schema.Schema.Type<typeof FunctionCallSchema>

export const ToolCallSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.optionalKey(Schema.Literal('function')),
  function: Schema.optionalKey(FunctionCallSchema),
})

export type ToolCall = Schema.Schema.Type<typeof ToolCallSchema>

export const AssistantMessageSchema = Schema.Struct({
  role: Schema.optionalKey(Schema.Literals(['system', 'user', 'assistant', 'tool', 'function'])),
  content: Schema.optionalKey(Schema.String),
  reasoningContent: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  toolCalls: Schema.optionalKey(Schema.Array(ToolCallSchema)),
  refusal: Schema.optionalKey(Schema.String),
  functionCall: Schema.optionalKey(FunctionCallSchema),
})

export type AssistantMessage = Schema.Schema.Type<typeof AssistantMessageSchema>

export const DeltaSchema = Schema.Struct({
  role: Schema.optionalKey(Schema.String),
  content: Schema.optionalKey(Schema.String),
  reasoningContent: Schema.optionalKey(Schema.String),
  toolCalls: Schema.optionalKey(Schema.Array(ToolCallSchema)),
  functionCall: Schema.optionalKey(FunctionCallSchema),
})

export type Delta = Schema.Schema.Type<typeof DeltaSchema>

export const LogProbSchema = Schema.Struct({
  token: Schema.optionalKey(Schema.String),
  logprob: Schema.optionalKey(Schema.Number),
  bytes: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export type LogProb = Schema.Schema.Type<typeof LogProbSchema>

export const LogProbsSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(LogProbSchema)),
})

export type LogProbs = Schema.Schema.Type<typeof LogProbsSchema>

export const ChatCompletionChoiceSchema = Schema.Struct({
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(AssistantMessageSchema),
  delta: Schema.optionalKey(DeltaSchema),
  finishReason: Schema.optionalKey(Schema.String),
  logprobs: Schema.optionalKey(LogProbsSchema),
})

export type ChatCompletionChoice = Schema.Schema.Type<typeof ChatCompletionChoiceSchema>

export const PromptTokensDetailsSchema = Schema.Struct({
  cachedTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cacheWriteTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PromptTokensDetails = Schema.Schema.Type<typeof PromptTokensDetailsSchema>

export const CompletionTokensDetailsSchema = Schema.Struct({
  reasoningTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type CompletionTokensDetails = Schema.Schema.Type<typeof CompletionTokensDetailsSchema>

export const UsageSchema = Schema.Struct({
  totalTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  promptTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  promptTokensDetails: Schema.optionalKey(PromptTokensDetailsSchema),
  completionTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  completionTokensDetails: Schema.optionalKey(CompletionTokensDetailsSchema),
})

export type Usage = Schema.Schema.Type<typeof UsageSchema>

export const ChatCompletionResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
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
  model: Schema.optionalKey(Schema.String),
  choices: Schema.optionalKey(Schema.Array(ChatCompletionChoiceSchema)),
  usage: Schema.optionalKey(UsageSchema),
  systemFingerprint: Schema.optionalKey(Schema.String),
  serviceTier: Schema.optionalKey(Schema.String),
})

export type ChatCompletionResponse = Schema.Schema.Type<typeof ChatCompletionResponseSchema>

export const MessageSchema = Schema.Struct({
  role: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  content: JsonNodeSchema,
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const StreamOptionsSchema = Schema.Struct({
  includeUsage: Schema.optionalKey(Schema.Boolean),
})

export type StreamOptions = Schema.Schema.Type<typeof StreamOptionsSchema>

export const JsonSchemaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  strict: Schema.optionalKey(Schema.Boolean),
  schema: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
})

export type JsonSchema = Schema.Schema.Type<typeof JsonSchemaSchema>

export const ResponseFormatSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literals(['text', 'json_object', 'json_schema'])),
  jsonSchema: Schema.optionalKey(JsonSchemaSchema),
})

export type ResponseFormat = Schema.Schema.Type<typeof ResponseFormatSchema>

export const FunctionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  strict: Schema.optionalKey(Schema.Boolean),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
})

export type Function = Schema.Schema.Type<typeof FunctionSchema>

export const ToolSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('function')),
  function: Schema.optionalKey(FunctionSchema),
})

export type Tool = Schema.Schema.Type<typeof ToolSchema>

export const PromptCacheOptionsSchema = Schema.Struct({
  mode: Schema.optionalKey(Schema.String),
  ttl: Schema.optionalKey(Schema.String),
})

export type PromptCacheOptions = Schema.Schema.Type<typeof PromptCacheOptionsSchema>

export const ChatCompletionRequestSchema = Schema.Struct({
  model: Schema.optionalKey(Schema.String),
  messages: Schema.optionalKey(Schema.Array(MessageSchema)),
  temperature: Schema.optionalKey(Schema.Number),
  topP: Schema.optionalKey(Schema.Number),
  n: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stream: Schema.optionalKey(Schema.Boolean),
  streamOptions: Schema.optionalKey(StreamOptionsSchema),
  stop: Schema.optionalKey(Schema.Array(Schema.String)),
  maxTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  maxCompletionTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  presencePenalty: Schema.optionalKey(Schema.Number),
  frequencyPenalty: Schema.optionalKey(Schema.Number),
  logitBias: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
  user: Schema.optionalKey(Schema.String),
  responseFormat: Schema.optionalKey(ResponseFormatSchema),
  seed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tools: Schema.optionalKey(Schema.Array(ToolSchema)),
  toolChoice: Schema.optionalKey(Schema.Struct({})),
  parallelToolCalls: Schema.optionalKey(Schema.Boolean),
  store: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  reasoningEffort: Schema.optionalKey(Schema.String),
  serviceTier: Schema.optionalKey(Schema.String),
  promptCacheKey: Schema.optionalKey(Schema.String),
  promptCacheOptions: Schema.optionalKey(PromptCacheOptionsSchema),
  logprobs: Schema.optionalKey(Schema.Boolean),
  topLogprobs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  functions: Schema.optionalKey(Schema.Array(FunctionSchema)),
  functionCall: Schema.optionalKey(FunctionCallSchema),
})

export type ChatCompletionRequest = Schema.Schema.Type<typeof ChatCompletionRequestSchema>

export const DashboardPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  workspace_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 120, {
      expected: 'a string of at most 120 characters',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['multi_project', 'experiments'])),
  scope: Schema.optionalKey(
    Schema.Literals(['workspace', 'insights']).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  config: JsonNodePublicSchema,
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type DashboardPublic = Schema.Schema.Type<typeof DashboardPublicSchema>

export const DashboardWriteSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dashboard is created at workspace level.',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 120, {
      expected: 'a string of at most 120 characters',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['multi_project', 'experiments'])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  config: JsonNodeWriteSchema,
})

export type DashboardWrite = Schema.Schema.Type<typeof DashboardWriteSchema>

export const DashboardPagePublicSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(DashboardPublicSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  sortable_by: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type DashboardPagePublic = Schema.Schema.Type<typeof DashboardPagePublicSchema>

export const DashboardWidgetQueryRequestSchema = Schema.Struct({
  interval_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
    }),
  ),
  interval_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
    }),
  ),
  input: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z_][A-Za-z0-9_]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'For a view widget: the name of the view input whose saved query to run.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "For a view widget: the version of the widget's view to read the input from. Omit for the version the saved widget pins.",
    }),
  ),
})

export type DashboardWidgetQueryRequest = Schema.Schema.Type<
  typeof DashboardWidgetQueryRequestSchema
>

export const DashboardUpdatePublicSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals(['multi_project', 'experiments'])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  config: Schema.optionalKey(JsonNodePublicSchema),
})

export type DashboardUpdatePublic = Schema.Schema.Type<typeof DashboardUpdatePublicSchema>

export const EvaluatorItemPublicSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  type: Schema.Literals(['llm_judge', 'code_metric']),
  config: JsonNodePublicSchema,
}).annotate({ description: 'Default evaluators for items in this version', readOnly: true })

export type EvaluatorItemPublic = Schema.Schema.Type<typeof EvaluatorItemPublicSchema>

export const ExecutionPolicyPublicSchema = Schema.Struct({
  runs_per_item: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  pass_threshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ description: 'Default execution policy for items in this version', readOnly: true })

export type ExecutionPolicyPublic = Schema.Schema.Type<typeof ExecutionPolicyPublicSchema>

export const DatasetVersionPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  version_hash: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true }))
      .check(Schema.isUnique())
      .annotate({ readOnly: true }),
  ),
  is_latest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this is the latest version of the dataset',
      readOnly: true,
    }),
  ),
  version_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Sequential version name formatted as 'v1', 'v2', etc.",
      readOnly: true,
    }),
  ),
  items_total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items in this version',
      readOnly: true,
    }),
  ),
  items_added: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of items added since last version',
      readOnly: true,
    }),
  ),
  items_modified: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of items modified since last version',
      readOnly: true,
    }),
  ),
  items_deleted: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of items deleted since last version',
      readOnly: true,
    }),
  ),
  change_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
      readOnly: true,
    }),
  ),
  evaluators: Schema.optionalKey(
    Schema.Array(EvaluatorItemPublicSchema).annotate({
      description: 'Default evaluators for items in this version',
      readOnly: true,
    }),
  ),
  execution_policy: Schema.optionalKey(ExecutionPolicyPublicSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DatasetVersionPublic = Schema.Schema.Type<typeof DatasetVersionPublicSchema>

export const DatasetItemChangesPublicSchema = Schema.Struct({})

export type DatasetItemChangesPublic = Schema.Schema.Type<typeof DatasetItemChangesPublicSchema>

export const DatasetItemFilterSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
  ),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
})

export type DatasetItemFilter = Schema.Schema.Type<typeof DatasetItemFilterSchema>

export const EvaluatorItemSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  type: Schema.Literals(['llm_judge', 'code_metric']),
  config: JsonNodeSchema,
})

export type EvaluatorItem = Schema.Schema.Type<typeof EvaluatorItemSchema>

export const ExecutionPolicySchema = Schema.Struct({
  runs_per_item: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  pass_threshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ readOnly: true })

export type ExecutionPolicy = Schema.Schema.Type<typeof ExecutionPolicySchema>

export const DatasetItemUpdateSchema = Schema.Struct({
  input: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)).annotate({
      description: 'Dataset item input',
    }),
  ),
  expected_output: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)).annotate({
      description: 'Dataset item expected output',
    }),
  ),
  metadata: Schema.optionalKey(JsonNodeSchema),
  data: Schema.optionalKey(JsonNodeSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataset item description' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags' }),
  ),
  tags_to_add: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags to add' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags to add' }),
  ),
  tags_to_remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags to remove' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags to remove' }),
  ),
  evaluators: Schema.optionalKey(
    Schema.Array(EvaluatorItemSchema).annotate({ description: 'Evaluators' }),
  ),
  execution_policy: Schema.optionalKey(ExecutionPolicySchema),
  clear_execution_policy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, clears the item-level execution policy (falls back to dataset-level)',
    }),
  ),
}).annotate({ description: 'Dataset item update request' })

export type DatasetItemUpdate = Schema.Schema.Type<typeof DatasetItemUpdateSchema>

export const DatasetItemBatchUpdateSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
      }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
      .annotate({
        description:
          "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
      }),
  ),
  filters: Schema.optionalKey(Schema.Array(DatasetItemFilterSchema)),
  dataset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: "Dataset ID. Required when using 'filters', optional when using 'ids'.",
    }),
  ),
  update: DatasetItemUpdateSchema,
  merge_tags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, merge tags with existing tags instead of replacing them. Default: false. When using 'filters', this is automatically set to true.",
    }),
  ),
}).annotate({ description: 'Request to batch update multiple dataset items' })

export type DatasetItemBatchUpdate = Schema.Schema.Type<typeof DatasetItemBatchUpdateSchema>

export const DatasetVersionSummarySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the version',
    }),
  ),
  version_hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash of the version content' }),
  ),
  version_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Sequential version name formatted as 'v1', 'v2', etc.",
    }),
  ),
  change_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of changes in this version' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Tags associated with this version' }))
      .check(Schema.isUnique())
      .annotate({ description: 'Tags associated with this version' }),
  ),
}).annotate({ description: 'Summary of the latest dataset version', readOnly: true })

export type DatasetVersionSummary = Schema.Schema.Type<typeof DatasetVersionSummarySchema>

export const DatasetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['dataset', 'evaluation_suite'])),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  experiment_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  dataset_items_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  optimization_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  most_recent_experiment_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_created_experiment_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  most_recent_optimization_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_created_optimization_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['unknown', 'processing', 'completed', 'failed']).annotate({ readOnly: true }),
  ),
  latest_version: Schema.optionalKey(DatasetVersionSummarySchema),
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['dataset', 'evaluation_suite'])),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
})

export type DatasetWrite = Schema.Schema.Type<typeof DatasetWriteSchema>

export const AssertionResultSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String),
  passed: Schema.optionalKey(Schema.Boolean),
  reason: Schema.optionalKey(Schema.String),
}).annotate({ readOnly: true })

export type AssertionResult = Schema.Schema.Type<typeof AssertionResultSchema>

export const CommentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const JsonListStringSchema = Schema.Union([
  Schema.Struct({}),
  Schema.Array(Schema.Struct({})),
  Schema.String,
])

export type JsonListString = Schema.Schema.Type<typeof JsonListStringSchema>

export const ValueEntrySchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number),
  reason: Schema.optionalKey(Schema.String),
  category_name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.Literals(['ui', 'sdk', 'online_scoring'])),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  span_type: Schema.optionalKey(Schema.String),
  span_id: Schema.optionalKey(Schema.String),
  source_queue_id: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.String),
}).annotate({ readOnly: true })

export type ValueEntry = Schema.Schema.Type<typeof ValueEntrySchema>

export const FeedbackScoreSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  category_name: Schema.optionalKey(Schema.String),
  value: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-1000000000),
    Schema.isLessThanOrEqualTo(1000000000),
  ),
  reason: Schema.optionalKey(Schema.String),
  source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  value_by_author: Schema.optionalKey(
    Schema.Record(Schema.String, ValueEntrySchema).annotate({ readOnly: true }),
  ),
})

export type FeedbackScore = Schema.Schema.Type<typeof FeedbackScoreSchema>

export const ExperimentItemSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  experiment_id: Schema.String.check(Schema.isUUID()),
  dataset_item_id: Schema.String.check(Schema.isUUID()),
  trace_id: Schema.String.check(Schema.isUUID()),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  input: Schema.optionalKey(JsonListStringSchema),
  output: Schema.optionalKey(JsonListStringSchema),
  trace_metadata: Schema.optionalKey(JsonListStringSchema),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreSchema).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.Array(CommentSchema).annotate({ readOnly: true })),
  total_estimated_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  duration: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  usage: Schema.optionalKey(
    Schema.Record(
      Schema.String,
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
        .annotate({ readOnly: true }),
    ).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  trace_visibility_mode: Schema.optionalKey(
    Schema.Literals(['default', 'hidden']).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  execution_policy: Schema.optionalKey(ExecutionPolicySchema),
  assertion_results: Schema.optionalKey(
    Schema.Array(AssertionResultSchema).annotate({ readOnly: true }),
  ),
  status: Schema.optionalKey(Schema.Literals(['passed', 'failed']).annotate({ readOnly: true })),
  dataset_item_data: Schema.optionalKey(JsonNodeSchema),
})

export type ExperimentItem = Schema.Schema.Type<typeof ExperimentItemSchema>

export const ExperimentRunSummarySchema = Schema.Struct({
  passed_runs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total_runs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  status: Schema.optionalKey(Schema.Literals(['passed', 'failed'])),
}).annotate({ readOnly: true })

export type ExperimentRunSummary = Schema.Schema.Type<typeof ExperimentRunSummarySchema>

export const DatasetItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
    }),
  ),
  dataset_item_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      readOnly: true,
    }),
  ),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  source: Schema.Literals(['manual', 'trace', 'span', 'sdk']),
  data: JsonNodeSchema,
  description: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  evaluators: Schema.optionalKey(Schema.Array(EvaluatorItemSchema)),
  execution_policy: Schema.optionalKey(ExecutionPolicySchema),
  experiment_items: Schema.optionalKey(
    Schema.Array(ExperimentItemSchema).annotate({ readOnly: true }),
  ),
  run_summaries_by_experiment: Schema.optionalKey(
    Schema.Record(Schema.String, ExperimentRunSummarySchema).annotate({ readOnly: true }),
  ),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DatasetItem = Schema.Schema.Type<typeof DatasetItemSchema>

export const DatasetItemBatchSchema = Schema.Struct({
  dataset_name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)).annotate({
      description: 'If null, dataset_id must be provided',
    }),
  ),
  dataset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If null, dataset_name must be provided',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
    }),
  ),
  items: Schema.Array(DatasetItemSchema).check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
  batch_group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
    }),
  ),
  copy_from_dataset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
    }),
  ),
  copy_from_version_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
    }),
  ),
})

export type DatasetItemBatch = Schema.Schema.Type<typeof DatasetItemBatchSchema>

export const EvaluatorItemWriteSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  type: Schema.Literals(['llm_judge', 'code_metric']),
  config: JsonNodeWriteSchema,
})

export type EvaluatorItemWrite = Schema.Schema.Type<typeof EvaluatorItemWriteSchema>

export const ExecutionPolicyWriteSchema = Schema.Struct({
  runs_per_item: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  pass_threshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
})

export type ExecutionPolicyWrite = Schema.Schema.Type<typeof ExecutionPolicyWriteSchema>

export const DatasetItemWriteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
    }),
  ),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  source: Schema.Literals(['manual', 'trace', 'span', 'sdk']),
  data: JsonNodeSchema,
  description: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  evaluators: Schema.optionalKey(Schema.Array(EvaluatorItemWriteSchema)),
  execution_policy: Schema.optionalKey(ExecutionPolicyWriteSchema),
})

export type DatasetItemWrite = Schema.Schema.Type<typeof DatasetItemWriteSchema>

export const DatasetItemBatchWriteSchema = Schema.Struct({
  dataset_name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)).annotate({
      description: 'If null, dataset_id must be provided',
    }),
  ),
  dataset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If null, dataset_name must be provided',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
    }),
  ),
  items: Schema.Array(DatasetItemWriteSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
  ),
  batch_group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
    }),
  ),
  copy_from_dataset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
    }),
  ),
  copy_from_version_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
    }),
  ),
})

export type DatasetItemBatchWrite = Schema.Schema.Type<typeof DatasetItemBatchWriteSchema>

export const SpanEnrichmentOptionsSchema = Schema.Struct({
  includeTags: Schema.optionalKey(Schema.Boolean),
  includeFeedbackScores: Schema.optionalKey(Schema.Boolean),
  includeComments: Schema.optionalKey(Schema.Boolean),
  includeUsage: Schema.optionalKey(Schema.Boolean),
  includeMetadata: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Options for enriching span data' })

export type SpanEnrichmentOptions = Schema.Schema.Type<typeof SpanEnrichmentOptionsSchema>

export const CreateDatasetItemsFromSpansRequestSchema = Schema.Struct({
  span_ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Set of span IDs to add to the dataset',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'Set of span IDs to add to the dataset' }),
  enrichment_options: SpanEnrichmentOptionsSchema,
  evaluators: Schema.optionalKey(
    Schema.Array(EvaluatorItemSchema).annotate({
      description: 'Optional evaluators to apply to the created items',
    }),
  ),
  execution_policy: Schema.optionalKey(ExecutionPolicySchema),
  field_mappings: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      }),
    ).annotate({
      description:
        "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
    }),
  ),
})

export type CreateDatasetItemsFromSpansRequest = Schema.Schema.Type<
  typeof CreateDatasetItemsFromSpansRequestSchema
>

export const TraceEnrichmentOptionsSchema = Schema.Struct({
  includeSpans: Schema.optionalKey(Schema.Boolean),
  includeTags: Schema.optionalKey(Schema.Boolean),
  includeFeedbackScores: Schema.optionalKey(Schema.Boolean),
  includeComments: Schema.optionalKey(Schema.Boolean),
  includeUsage: Schema.optionalKey(Schema.Boolean),
  includeMetadata: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Options for enriching trace data' })

export type TraceEnrichmentOptions = Schema.Schema.Type<typeof TraceEnrichmentOptionsSchema>

export const CreateDatasetItemsFromTracesRequestSchema = Schema.Struct({
  trace_ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Set of trace IDs to add to the dataset',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'Set of trace IDs to add to the dataset' }),
  enrichment_options: TraceEnrichmentOptionsSchema,
  evaluators: Schema.optionalKey(
    Schema.Array(EvaluatorItemSchema).annotate({
      description: 'Optional evaluators to apply to the created items',
    }),
  ),
  execution_policy: Schema.optionalKey(ExecutionPolicySchema),
  field_mappings: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      }),
    ).annotate({
      description:
        "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
    }),
  ),
})

export type CreateDatasetItemsFromTracesRequest = Schema.Schema.Type<
  typeof CreateDatasetItemsFromTracesRequestSchema
>

export const DatasetIdentifierSchema = Schema.Struct({
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_name: Schema.optionalKey(Schema.String),
})

export type DatasetIdentifier = Schema.Schema.Type<typeof DatasetIdentifierSchema>

export const DatasetItemsDeleteSchema = Schema.Struct({
  item_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
      }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
      .annotate({
        description:
          "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
      }),
  ),
  dataset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Dataset ID to scope the deletion. Required when using 'filters'. Mutually exclusive with 'item_ids'.",
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(DatasetItemFilterSchema).annotate({
      description:
        "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
    }),
  ),
  batch_group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional batch group ID to group multiple delete operations into a single dataset version. If null, mutates the latest version instead of creating a new one.',
    }),
  ),
}).annotate({ description: 'Request to delete multiple dataset items' })

export type DatasetItemsDelete = Schema.Schema.Type<typeof DatasetItemsDeleteSchema>

export const DatasetExpansionResponseSchema = Schema.Struct({
  generated_samples: Schema.optionalKey(
    Schema.Array(DatasetItemSchema).annotate({
      description: 'List of generated synthetic dataset items',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Model used for generation',
      jsonSchemaExamples: ['gpt-4'],
    }),
  ),
  total_generated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of samples generated',
      jsonSchemaExamples: [10],
    }),
  ),
  generation_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Generation timestamp', readOnly: true }),
  ),
})

export type DatasetExpansionResponse = Schema.Schema.Type<typeof DatasetExpansionResponseSchema>

export const DatasetExpansionSchema = Schema.Struct({
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The model to use for synthetic data generation',
    jsonSchemaExamples: ['gpt-4'],
  }),
  sample_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(200),
    ).annotate({
      description: 'Number of synthetic samples to generate',
      jsonSchemaExamples: [10],
    }),
  ),
  preserve_fields: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Fields to preserve patterns from original data',
        jsonSchemaExamples: ['["input","expected_output"]'],
      }),
    ).annotate({
      description: 'Fields to preserve patterns from original data',
      jsonSchemaExamples: [['input', 'expected_output']],
    }),
  ),
  variation_instructions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional instructions for data variation',
      jsonSchemaExamples: ['Create variations that test edge cases'],
    }),
  ),
  custom_prompt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom prompt to use for generation instead of auto-generated one',
    }),
  ),
  max_completion_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(100)).annotate({
      description:
        'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
    }),
  ),
})

export type DatasetExpansion = Schema.Schema.Type<typeof DatasetExpansionSchema>

export const DatasetExpansionWriteSchema = Schema.Struct({
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The model to use for synthetic data generation',
    jsonSchemaExamples: ['gpt-4'],
  }),
  sample_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(200),
    ).annotate({
      description: 'Number of synthetic samples to generate',
      jsonSchemaExamples: [10],
    }),
  ),
  preserve_fields: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Fields to preserve patterns from original data',
        jsonSchemaExamples: ['["input","expected_output"]'],
      }),
    ).annotate({
      description: 'Fields to preserve patterns from original data',
      jsonSchemaExamples: [['input', 'expected_output']],
    }),
  ),
  variation_instructions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional instructions for data variation',
      jsonSchemaExamples: ['Create variations that test edge cases'],
    }),
  ),
  custom_prompt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom prompt to use for generation instead of auto-generated one',
    }),
  ),
  max_completion_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(100)).annotate({
      description:
        'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
    }),
  ),
})

export type DatasetExpansionWrite = Schema.Schema.Type<typeof DatasetExpansionWriteSchema>

export const AssertionResultCompareSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String),
  passed: Schema.optionalKey(Schema.Boolean),
  reason: Schema.optionalKey(Schema.String),
}).annotate({ readOnly: true })

export type AssertionResultCompare = Schema.Schema.Type<typeof AssertionResultCompareSchema>

export const ColumnCompareSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  types: Schema.optionalKey(
    Schema.Array(Schema.Literals(['string', 'number', 'object', 'boolean', 'array', 'null'])).check(
      Schema.isUnique(),
    ),
  ),
  filter_field_prefix: Schema.optionalKey(Schema.String),
  filterField: Schema.optionalKey(
    Schema.String.annotate({ description: 'The field to use for filtering', readOnly: true }),
  ),
})

export type ColumnCompare = Schema.Schema.Type<typeof ColumnCompareSchema>

export const CommentCompareSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ readOnly: true })

export type CommentCompare = Schema.Schema.Type<typeof CommentCompareSchema>

export const JsonNodeCompareSchema = Schema.Struct({})

export type JsonNodeCompare = Schema.Schema.Type<typeof JsonNodeCompareSchema>

export const EvaluatorItemCompareSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  type: Schema.Literals(['llm_judge', 'code_metric']),
  config: JsonNodeCompareSchema,
})

export type EvaluatorItemCompare = Schema.Schema.Type<typeof EvaluatorItemCompareSchema>

export const ExecutionPolicyCompareSchema = Schema.Struct({
  runs_per_item: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  pass_threshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ readOnly: true })

export type ExecutionPolicyCompare = Schema.Schema.Type<typeof ExecutionPolicyCompareSchema>

export const JsonListStringCompareSchema = Schema.Union([
  Schema.Struct({}),
  Schema.Array(Schema.Struct({})),
  Schema.String,
]).annotate({ readOnly: true })

export type JsonListStringCompare = Schema.Schema.Type<typeof JsonListStringCompareSchema>

export const ValueEntryCompareSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number),
  reason: Schema.optionalKey(Schema.String),
  category_name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.Literals(['ui', 'sdk', 'online_scoring'])),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  span_type: Schema.optionalKey(Schema.String),
  span_id: Schema.optionalKey(Schema.String),
  source_queue_id: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.String),
}).annotate({ readOnly: true })

export type ValueEntryCompare = Schema.Schema.Type<typeof ValueEntryCompareSchema>

export const FeedbackScoreCompareSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  category_name: Schema.optionalKey(Schema.String),
  value: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-1000000000),
    Schema.isLessThanOrEqualTo(1000000000),
  ),
  reason: Schema.optionalKey(Schema.String),
  source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  value_by_author: Schema.optionalKey(
    Schema.Record(Schema.String, ValueEntryCompareSchema).annotate({ readOnly: true }),
  ),
}).annotate({ readOnly: true })

export type FeedbackScoreCompare = Schema.Schema.Type<typeof FeedbackScoreCompareSchema>

export const ExperimentItemCompareSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  experiment_id: Schema.String.check(Schema.isUUID()),
  dataset_item_id: Schema.String.check(Schema.isUUID()),
  trace_id: Schema.String.check(Schema.isUUID()),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  input: Schema.optionalKey(JsonListStringCompareSchema),
  output: Schema.optionalKey(JsonListStringCompareSchema),
  trace_metadata: Schema.optionalKey(JsonListStringCompareSchema),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreCompareSchema).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.Array(CommentCompareSchema).annotate({ readOnly: true })),
  total_estimated_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  duration: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  usage: Schema.optionalKey(
    Schema.Record(
      Schema.String,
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
        .annotate({ readOnly: true }),
    ).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  trace_visibility_mode: Schema.optionalKey(
    Schema.Literals(['default', 'hidden']).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  execution_policy: Schema.optionalKey(ExecutionPolicyCompareSchema),
  assertion_results: Schema.optionalKey(
    Schema.Array(AssertionResultCompareSchema).annotate({ readOnly: true }),
  ),
  status: Schema.optionalKey(Schema.Literals(['passed', 'failed']).annotate({ readOnly: true })),
  dataset_item_data: Schema.optionalKey(JsonNodeSchema),
}).annotate({ readOnly: true })

export type ExperimentItemCompare = Schema.Schema.Type<typeof ExperimentItemCompareSchema>

export const ExperimentRunSummaryCompareSchema = Schema.Struct({
  passed_runs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total_runs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  status: Schema.optionalKey(Schema.Literals(['passed', 'failed'])),
}).annotate({ readOnly: true })

export type ExperimentRunSummaryCompare = Schema.Schema.Type<
  typeof ExperimentRunSummaryCompareSchema
>

export const DatasetItemCompareSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
    }),
  ),
  dataset_item_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      readOnly: true,
    }),
  ),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  source: Schema.Literals(['manual', 'trace', 'span', 'sdk']),
  data: JsonNodeSchema,
  description: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  evaluators: Schema.optionalKey(Schema.Array(EvaluatorItemCompareSchema)),
  execution_policy: Schema.optionalKey(ExecutionPolicyCompareSchema),
  experiment_items: Schema.optionalKey(
    Schema.Array(ExperimentItemCompareSchema).annotate({ readOnly: true }),
  ),
  run_summaries_by_experiment: Schema.optionalKey(
    Schema.Record(Schema.String, ExperimentRunSummaryCompareSchema).annotate({ readOnly: true }),
  ),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DatasetItemCompare = Schema.Schema.Type<typeof DatasetItemCompareSchema>

export const DatasetItemPageCompareSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(DatasetItemCompareSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  columns: Schema.optionalKey(Schema.Array(ColumnCompareSchema).check(Schema.isUnique())),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type DatasetItemPageCompare = Schema.Schema.Type<typeof DatasetItemPageCompareSchema>

export const DatasetVersionSummaryPublicSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the version',
    }),
  ),
  version_hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash of the version content' }),
  ),
  version_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Sequential version name formatted as 'v1', 'v2', etc.",
    }),
  ),
  change_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of changes in this version' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Tags associated with this version' }))
      .check(Schema.isUnique())
      .annotate({ description: 'Tags associated with this version' }),
  ),
}).annotate({ description: 'Summary of the latest dataset version', readOnly: true })

export type DatasetVersionSummaryPublic = Schema.Schema.Type<
  typeof DatasetVersionSummaryPublicSchema
>

export const DatasetPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['dataset', 'evaluation_suite'])),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  experiment_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  dataset_items_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  optimization_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  most_recent_experiment_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_created_experiment_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  most_recent_optimization_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_created_optimization_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['unknown', 'processing', 'completed', 'failed']).annotate({ readOnly: true }),
  ),
  latest_version: Schema.optionalKey(DatasetVersionSummaryPublicSchema),
})

export type DatasetPublic = Schema.Schema.Type<typeof DatasetPublicSchema>

export const DatasetPagePublicSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(DatasetPublicSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type DatasetPagePublic = Schema.Schema.Type<typeof DatasetPagePublicSchema>

export const DatasetIdentifierPublicSchema = Schema.Struct({
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_name: Schema.optionalKey(Schema.String),
})

export type DatasetIdentifierPublic = Schema.Schema.Type<typeof DatasetIdentifierPublicSchema>

export const ProjectStatItemObjectPublicSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['COUNT', 'PERCENTAGE', 'AVG'])),
})

export type ProjectStatItemObjectPublic = Schema.Schema.Type<
  typeof ProjectStatItemObjectPublicSchema
>

export const AvgValueStatPublicSchema = (() => {
  const M0 = ProjectStatItemObjectPublicSchema
  const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Number) })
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

export type AvgValueStatPublic = Schema.Schema.Type<typeof AvgValueStatPublicSchema>

export const CountValueStatPublicSchema = (() => {
  const M0 = ProjectStatItemObjectPublicSchema
  const M1 = Schema.Struct({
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
        ),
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

export type CountValueStatPublic = Schema.Schema.Type<typeof CountValueStatPublicSchema>

export const PercentageValuesPublicSchema = Schema.Struct({
  p50: Schema.optionalKey(Schema.Number),
  p90: Schema.optionalKey(Schema.Number),
  p99: Schema.optionalKey(Schema.Number),
})

export type PercentageValuesPublic = Schema.Schema.Type<typeof PercentageValuesPublicSchema>

export const PercentageValueStatPublicSchema = (() => {
  const M0 = ProjectStatItemObjectPublicSchema
  const M1 = Schema.Struct({ value: Schema.optionalKey(PercentageValuesPublicSchema) })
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

export type PercentageValueStatPublic = Schema.Schema.Type<typeof PercentageValueStatPublicSchema>

export const ProjectStatsPublicSchema = Schema.Struct({
  stats: Schema.optionalKey(Schema.Array(ProjectStatItemObjectPublicSchema)),
})

export type ProjectStatsPublic = Schema.Schema.Type<typeof ProjectStatsPublicSchema>

export const DatasetExportJobPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  dataset_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED']).annotate({ readOnly: true }),
  ),
  file_path: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  error_message: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  viewed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DatasetExportJobPublic = Schema.Schema.Type<typeof DatasetExportJobPublicSchema>

export const ExperimentItemPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  experiment_id: Schema.String.check(Schema.isUUID()),
  dataset_item_id: Schema.String.check(Schema.isUUID()),
  trace_id: Schema.String.check(Schema.isUUID()),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  trace_visibility_mode: Schema.optionalKey(
    Schema.Literals(['default', 'hidden']).annotate({ readOnly: true }),
  ),
})

export type ExperimentItemPublic = Schema.Schema.Type<typeof ExperimentItemPublicSchema>

export const ExperimentRunSummaryPublicSchema = Schema.Struct({
  passed_runs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total_runs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  status: Schema.optionalKey(Schema.Literals(['passed', 'failed'])),
}).annotate({ readOnly: true })

export type ExperimentRunSummaryPublic = Schema.Schema.Type<typeof ExperimentRunSummaryPublicSchema>

export const DatasetItemPublicSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
    }),
  ),
  dataset_item_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      readOnly: true,
    }),
  ),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  source: Schema.Literals(['manual', 'trace', 'span', 'sdk']),
  data: JsonNodeSchema,
  description: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  evaluators: Schema.optionalKey(Schema.Array(EvaluatorItemPublicSchema)),
  execution_policy: Schema.optionalKey(ExecutionPolicyPublicSchema),
  experiment_items: Schema.optionalKey(
    Schema.Array(ExperimentItemPublicSchema).annotate({ readOnly: true }),
  ),
  run_summaries_by_experiment: Schema.optionalKey(
    Schema.Record(Schema.String, ExperimentRunSummaryPublicSchema).annotate({ readOnly: true }),
  ),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DatasetItemPublic = Schema.Schema.Type<typeof DatasetItemPublicSchema>

export const ColumnPublicSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  types: Schema.optionalKey(
    Schema.Array(Schema.Literals(['string', 'number', 'object', 'boolean', 'array', 'null'])).check(
      Schema.isUnique(),
    ),
  ),
  filter_field_prefix: Schema.optionalKey(Schema.String),
  filterField: Schema.optionalKey(
    Schema.String.annotate({ description: 'The field to use for filtering', readOnly: true }),
  ),
})

export type ColumnPublic = Schema.Schema.Type<typeof ColumnPublicSchema>

export const DatasetItemPagePublicSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(DatasetItemPublicSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  columns: Schema.optionalKey(Schema.Array(ColumnPublicSchema).check(Schema.isUnique())),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type DatasetItemPagePublic = Schema.Schema.Type<typeof DatasetItemPagePublicSchema>

export const ColumnSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  types: Schema.optionalKey(
    Schema.Array(Schema.Literals(['string', 'number', 'object', 'boolean', 'array', 'null'])).check(
      Schema.isUnique(),
    ),
  ),
  filter_field_prefix: Schema.optionalKey(Schema.String),
  filterField: Schema.optionalKey(
    Schema.String.annotate({ description: 'The field to use for filtering', readOnly: true }),
  ),
})

export type Column = Schema.Schema.Type<typeof ColumnSchema>

export const PageColumnsSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(ColumnSchema)),
})

export type PageColumns = Schema.Schema.Type<typeof PageColumnsSchema>

export const ChunkedOutputJsonNodeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Struct({ typeName: Schema.optionalKey(Schema.String) })),
  closed: Schema.optionalKey(Schema.Boolean),
})

export type ChunkedOutputJsonNode = Schema.Schema.Type<typeof ChunkedOutputJsonNodeSchema>

export const DatasetExperimentItemStreamRequestSchema = Schema.Struct({
  dataset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Dataset ID. Set this or dataset_name',
    }),
  ),
  dataset_name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)).annotate({
      description: 'Dataset name. Set this or dataset_id',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)).annotate({
      description: 'Project of the dataset, used with dataset_name',
    }),
  ),
  dataset_versions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
      }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique())
      .annotate({
        description:
          "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
      }),
  ),
  filters: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSON array of dataset item filters, evaluated against the newest version of each item that the experiments reference',
    }),
  ),
  limit: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2000)))
    .annotate({ description: 'Maximum number of experiment items to return' }),
  last_retrieved_experiment_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional hint: experiment_id of the last experiment item received. Used only if that item was deleted, to resume from the start of its experiment instead of from the start of the stream. Requires last_retrieved_id',
    }),
  ),
  last_retrieved_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'id of the last experiment item received',
    }),
  ),
  truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Truncate image included in either input, output or metadata',
  }),
})

export type DatasetExperimentItemStreamRequest = Schema.Schema.Type<
  typeof DatasetExperimentItemStreamRequestSchema
>

export const DatasetItemStreamRequestSchema = Schema.Struct({
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  last_retrieved_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  steam_limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2000),
    ),
  ),
  dataset_version: Schema.optionalKey(Schema.String),
  project_name: Schema.optionalKey(Schema.String),
  filters: Schema.optionalKey(Schema.String),
})

export type DatasetItemStreamRequest = Schema.Schema.Type<typeof DatasetItemStreamRequestSchema>

export const DatasetUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type DatasetUpdate = Schema.Schema.Type<typeof DatasetUpdateSchema>

export const DatasetVersionDiffStatsSchema = Schema.Struct({
  itemsAdded: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  itemsModified: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  itemsDeleted: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  itemsUnchanged: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type DatasetVersionDiffStats = Schema.Schema.Type<typeof DatasetVersionDiffStatsSchema>

export const DatasetVersionDiffSchema = Schema.Struct({
  from_version: Schema.optionalKey(Schema.String),
  to_version: Schema.optionalKey(Schema.String),
  statistics: Schema.optionalKey(DatasetVersionDiffStatsSchema),
})

export type DatasetVersionDiff = Schema.Schema.Type<typeof DatasetVersionDiffSchema>

export const DatasetVersionTagSchema = Schema.Struct({
  tag: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type DatasetVersionTag = Schema.Schema.Type<typeof DatasetVersionTagSchema>

export const DatasetVersionPagePublicSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(DatasetVersionPublicSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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

export type DatasetVersionPagePublic = Schema.Schema.Type<typeof DatasetVersionPagePublicSchema>

export const DatasetVersionRestorePublicSchema = Schema.Struct({
  version_ref: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Version hash or tag to restore from' }),
})

export type DatasetVersionRestorePublic = Schema.Schema.Type<
  typeof DatasetVersionRestorePublicSchema
>

export const DatasetVersionRetrieveRequestPublicSchema = Schema.Struct({
  version_name: Schema.String.check(
    Schema.isPattern(/^v\d+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: "Version name in format 'vN' (e.g., 'v1', 'v373')",
    jsonSchemaExamples: ['v1'],
  }),
})

export type DatasetVersionRetrieveRequestPublic = Schema.Schema.Type<
  typeof DatasetVersionRetrieveRequestPublicSchema
>

export const DatasetVersionUpdatePublicSchema = Schema.Struct({
  change_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of changes in this version',
      jsonSchemaExamples: ['Updated baseline version'],
    }),
  ),
  tags_to_add: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description: 'Optional list of tags to add to this version',
        jsonSchemaExamples: ['["production","reviewed"]'],
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(100))
      .annotate({
        description: 'Optional list of tags to add to this version',
        jsonSchemaExamples: [['production', 'reviewed']],
      }),
  ),
})

export type DatasetVersionUpdatePublic = Schema.Schema.Type<typeof DatasetVersionUpdatePublicSchema>

export const EnvironmentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const EnvironmentWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type EnvironmentWrite = Schema.Schema.Type<typeof EnvironmentWriteSchema>

export const EnvironmentPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type EnvironmentPublic = Schema.Schema.Type<typeof EnvironmentPublicSchema>

export const EnvironmentPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(EnvironmentPublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EnvironmentPagePublic = Schema.Schema.Type<typeof EnvironmentPagePublicSchema>

export const EnvironmentUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type EnvironmentUpdate = Schema.Schema.Type<typeof EnvironmentUpdateSchema>

export const ExperimentScoreSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  value: Schema.Number,
})

export type ExperimentScore = Schema.Schema.Type<typeof ExperimentScoreSchema>

export const ExperimentUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  metadata: Schema.optionalKey(JsonNodeSchema),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags' }),
  ),
  tags_to_add: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags to add' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags to add' }),
  ),
  tags_to_remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags to remove' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags to remove' }),
  ),
  type: Schema.optionalKey(Schema.Literals(['regular', 'trial', 'mini-batch', 'mutation'])),
  status: Schema.optionalKey(
    Schema.Literals(['running', 'completed', 'cancelled', 'failed']).annotate({
      description: 'The status of the experiment',
    }),
  ),
  experiment_scores: Schema.optionalKey(Schema.Array(ExperimentScoreSchema)),
})

export type ExperimentUpdate = Schema.Schema.Type<typeof ExperimentUpdateSchema>

export const ExperimentBatchUpdateSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'List of experiment IDs to update (max 1000)',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
    .annotate({ description: 'List of experiment IDs to update (max 1000)' }),
  update: ExperimentUpdateSchema,
  merge_tags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, merge tags with existing tags instead of replacing them. Default: false',
    }),
  ),
}).annotate({ description: 'Request to batch update multiple experiments' })

export type ExperimentBatchUpdate = Schema.Schema.Type<typeof ExperimentBatchUpdateSchema>

export const IdsHolderSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
    Schema.isUnique(),
  ),
})

export type IdsHolder = Schema.Schema.Type<typeof IdsHolderSchema>

export const AssertionScoreAverageSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  value: Schema.Number,
}).annotate({
  description:
    'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
  readOnly: true,
})

export type AssertionScoreAverage = Schema.Schema.Type<typeof AssertionScoreAverageSchema>

export const PercentageValuesSchema = Schema.Struct({
  p50: Schema.optionalKey(Schema.Number),
  p90: Schema.optionalKey(Schema.Number),
  p99: Schema.optionalKey(Schema.Number),
})

export type PercentageValues = Schema.Schema.Type<typeof PercentageValuesSchema>

export const PromptVersionLinkSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  commit: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  version_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'sequential version number in the format v<N>; null for masks',
      readOnly: true,
    }),
  ),
  prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  prompt_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type PromptVersionLink = Schema.Schema.Type<typeof PromptVersionLinkSchema>

export const ExperimentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataset_name: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(JsonListStringSchema),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
  type: Schema.optionalKey(Schema.Literals(['regular', 'trial', 'mini-batch', 'mutation'])),
  evaluation_method: Schema.optionalKey(Schema.Literals(['dataset', 'evaluation_suite'])),
  optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAverageSchema).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.Array(CommentSchema).annotate({ readOnly: true })),
  trace_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  dataset_item_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  duration: Schema.optionalKey(PercentageValuesSchema),
  total_estimated_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  total_estimated_cost_avg: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  usage: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.annotate({ readOnly: true })).annotate({
      readOnly: true,
    }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(Schema.Literals(['running', 'completed', 'cancelled', 'failed'])),
  finished_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the run stopped producing items. Unset while it may still produce more, whatever its status',
      readOnly: true,
    }),
  ),
  experiment_scores: Schema.optionalKey(Schema.Array(ExperimentScoreSchema)),
  prompt_version: Schema.optionalKey(PromptVersionLinkSchema),
  prompt_versions: Schema.optionalKey(Schema.Array(PromptVersionLinkSchema)),
  dataset_version_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
    }),
  ),
  dataset_version_summary: Schema.optionalKey(DatasetVersionSummarySchema),
  pass_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
      readOnly: true,
    }),
  ),
  passed_count: Schema.optionalKey(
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
          'Number of items that passed for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
  ),
  total_count: Schema.optionalKey(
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
          'Total number of items for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
  ),
  assertion_scores: Schema.optionalKey(
    Schema.Array(AssertionScoreAverageSchema).annotate({
      description:
        'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
      readOnly: true,
    }),
  ),
})

export type Experiment = Schema.Schema.Type<typeof ExperimentSchema>

export const ExperimentScoreWriteSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  value: Schema.Number,
})

export type ExperimentScoreWrite = Schema.Schema.Type<typeof ExperimentScoreWriteSchema>

export const JsonListStringWriteSchema = Schema.Union([
  Schema.Struct({}),
  Schema.Array(Schema.Struct({})),
  Schema.String,
])

export type JsonListStringWrite = Schema.Schema.Type<typeof JsonListStringWriteSchema>

export const PromptVersionLinkWriteSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
})

export type PromptVersionLinkWrite = Schema.Schema.Type<typeof PromptVersionLinkWriteSchema>

export const ExperimentWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataset_name: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(JsonListStringWriteSchema),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
  type: Schema.optionalKey(Schema.Literals(['regular', 'trial', 'mini-batch', 'mutation'])),
  evaluation_method: Schema.optionalKey(Schema.Literals(['dataset', 'evaluation_suite'])),
  optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.optionalKey(Schema.Literals(['running', 'completed', 'cancelled', 'failed'])),
  experiment_scores: Schema.optionalKey(Schema.Array(ExperimentScoreWriteSchema)),
  prompt_version: Schema.optionalKey(PromptVersionLinkWriteSchema),
  prompt_versions: Schema.optionalKey(Schema.Array(PromptVersionLinkWriteSchema)),
  dataset_version_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
    }),
  ),
})

export type ExperimentWrite = Schema.Schema.Type<typeof ExperimentWriteSchema>

export const ExperimentItemsBatchSchema = Schema.Struct({
  experiment_items: Schema.Array(ExperimentItemSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
    Schema.isUnique(),
  ),
})

export type ExperimentItemsBatch = Schema.Schema.Type<typeof ExperimentItemsBatchSchema>

export const ExperimentItemsDeleteSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
    Schema.isUnique(),
  ),
})

export type ExperimentItemsDelete = Schema.Schema.Type<typeof ExperimentItemsDeleteSchema>

export const DeleteIdsHolderSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
    Schema.isUnique(),
  ),
})

export type DeleteIdsHolder = Schema.Schema.Type<typeof DeleteIdsHolderSchema>

export const ExperimentInfoSchema = Schema.Struct({
  experiment_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  prompt_index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total_items: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ExperimentInfo = Schema.Schema.Type<typeof ExperimentInfoSchema>

export const ExperimentExecutionResponseSchema = Schema.Struct({
  experiments: Schema.optionalKey(Schema.Array(ExperimentInfoSchema)),
  total_items: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ExperimentExecutionResponse = Schema.Schema.Type<
  typeof ExperimentExecutionResponseSchema
>

export const PromptVariantSchema = Schema.Struct({
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  messages: Schema.Array(MessageSchema).check(Schema.isMinLength(1)),
  configs: Schema.optionalKey(Schema.Record(Schema.String, JsonNodeSchema)),
  prompt_versions: Schema.optionalKey(Schema.Array(PromptVersionLinkSchema)),
  experiment_name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)),
  ),
})

export type PromptVariant = Schema.Schema.Type<typeof PromptVariantSchema>

export const ExperimentExecutionRequestSchema = Schema.Struct({
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  dataset_version_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  prompts: Schema.Array(PromptVariantSchema).check(Schema.isMinLength(1)),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataset_id: Schema.String.check(Schema.isUUID()),
  version_hash: Schema.optionalKey(Schema.String),
  prompt_versions: Schema.optionalKey(Schema.Array(PromptVersionLinkSchema)),
  selected_rule_ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  filters: Schema.optionalKey(Schema.String),
})

export type ExperimentExecutionRequest = Schema.Schema.Type<typeof ExperimentExecutionRequestSchema>

export const AnnotationQueueReferenceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Annotation queue ID' }),
  name: Schema.String.annotate({ description: 'Annotation queue name' }),
}).annotate({ description: 'Annotation queue reference with ID and name', readOnly: true })

export type AnnotationQueueReference = Schema.Schema.Type<typeof AnnotationQueueReferenceSchema>

export const CheckSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  ),
  result: Schema.optionalKey(Schema.Literals(['passed', 'failed'])),
})

export type Check = Schema.Schema.Type<typeof CheckSchema>

export const ErrorInfoSchema = Schema.Struct({
  exception_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  message: Schema.optionalKey(Schema.String),
  traceback: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ErrorInfo = Schema.Schema.Type<typeof ErrorInfoSchema>

export const GuardrailsValidationSchema = Schema.Struct({
  span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  checks: Schema.optionalKey(Schema.Array(CheckSchema)),
}).annotate({ readOnly: true })

export type GuardrailsValidation = Schema.Schema.Type<typeof GuardrailsValidationSchema>

export const ExperimentItemReferenceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Experiment ID' }),
  name: Schema.String.annotate({ description: 'Experiment name' }),
  dataset_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Dataset ID' }),
  dataset_item_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Dataset Item ID',
  }),
}).annotate({
  description: 'Experiment reference with ID, name, dataset ID, and dataset item ID',
  readOnly: true,
})

export type ExperimentItemReference = Schema.Schema.Type<typeof ExperimentItemReferenceSchema>

export const TraceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringSchema),
  output: Schema.optionalKey(JsonListStringSchema),
  metadata: Schema.optionalKey(JsonListStringSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  error_info: Schema.optionalKey(ErrorInfoSchema),
  usage: Schema.optionalKey(
    Schema.Record(
      Schema.String,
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
        .annotate({ readOnly: true }),
    ).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreSchema).annotate({ readOnly: true }),
  ),
  span_feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreSchema).annotate({
      description:
        'Aggregated feedback scores from all spans in this trace, averaged by score name',
      readOnly: true,
    }),
  ),
  comments: Schema.optionalKey(Schema.Array(CommentSchema).annotate({ readOnly: true })),
  guardrails_validations: Schema.optionalKey(
    Schema.Array(GuardrailsValidationSchema).annotate({ readOnly: true }),
  ),
  total_estimated_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  span_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      readOnly: true,
    }),
  ),
  ttft: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to first token in milliseconds' }),
  ),
  thread_id: Schema.optionalKey(Schema.String),
  visibility_mode: Schema.optionalKey(
    Schema.Literals(['default', 'hidden']).annotate({ readOnly: true }),
  ),
  llm_span_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
  ),
  has_tool_spans: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  providers: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'List of unique provider names from all spans in this trace, sorted alphabetically',
        readOnly: true,
      }),
    ).annotate({
      description:
        'List of unique provider names from all spans in this trace, sorted alphabetically',
      readOnly: true,
    }),
  ),
  experiment: Schema.optionalKey(ExperimentItemReferenceSchema),
  annotation_queues: Schema.optionalKey(
    Schema.Array(AnnotationQueueReferenceSchema).annotate({
      description: 'Annotation queues this trace is currently an item of',
      readOnly: true,
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type Trace = Schema.Schema.Type<typeof TraceSchema>

export const SpanSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  parent_span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringSchema),
  output: Schema.optionalKey(JsonListStringSchema),
  metadata: Schema.optionalKey(JsonListStringSchema),
  model: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  usage: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32()))),
  error_info: Schema.optionalKey(ErrorInfoSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreSchema).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.Array(CommentSchema).annotate({ readOnly: true })),
  total_estimated_cost: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  total_estimated_cost_version: Schema.optionalKey(Schema.String),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      readOnly: true,
    }),
  ),
  ttft: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to first token in milliseconds' }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type Span = Schema.Schema.Type<typeof SpanSchema>

export const ExperimentItemBulkRecordSchema = Schema.Struct({
  dataset_item_id: Schema.String.check(Schema.isUUID()),
  evaluate_task_result: Schema.optionalKey(JsonListStringSchema),
  trace: Schema.optionalKey(TraceSchema),
  spans: Schema.optionalKey(
    Schema.Array(SpanSchema).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreSchema).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
})

export type ExperimentItemBulkRecord = Schema.Schema.Type<typeof ExperimentItemBulkRecordSchema>

export const ExperimentItemBulkUploadSchema = Schema.Struct({
  experiment_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  experiment_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
    }),
  ),
  items: Schema.Array(ExperimentItemBulkRecordSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
  ),
})

export type ExperimentItemBulkUpload = Schema.Schema.Type<typeof ExperimentItemBulkUploadSchema>

export const ErrorInfoExperimentItemBulkWriteViewSchema = Schema.Struct({
  exception_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  message: Schema.optionalKey(Schema.String),
  traceback: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ErrorInfoExperimentItemBulkWriteView = Schema.Schema.Type<
  typeof ErrorInfoExperimentItemBulkWriteViewSchema
>

export const JsonListStringExperimentItemBulkWriteViewSchema = Schema.Union([
  Schema.Struct({}),
  Schema.Array(Schema.Struct({})),
  Schema.String,
])

export type JsonListStringExperimentItemBulkWriteView = Schema.Schema.Type<
  typeof JsonListStringExperimentItemBulkWriteViewSchema
>

export const TraceExperimentItemBulkWriteViewSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  name: Schema.optionalKey(Schema.String),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringExperimentItemBulkWriteViewSchema),
  output: Schema.optionalKey(JsonListStringExperimentItemBulkWriteViewSchema),
  metadata: Schema.optionalKey(JsonListStringExperimentItemBulkWriteViewSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  error_info: Schema.optionalKey(ErrorInfoExperimentItemBulkWriteViewSchema),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ttft: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to first token in milliseconds' }),
  ),
  thread_id: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
}).annotate({
  description:
    'Please provide either none, only one of evaluate_task_result or trace, but never both',
})

export type TraceExperimentItemBulkWriteView = Schema.Schema.Type<
  typeof TraceExperimentItemBulkWriteViewSchema
>

export const SpanExperimentItemBulkWriteViewSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  parent_span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringExperimentItemBulkWriteViewSchema),
  output: Schema.optionalKey(JsonListStringExperimentItemBulkWriteViewSchema),
  metadata: Schema.optionalKey(JsonListStringExperimentItemBulkWriteViewSchema),
  model: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  usage: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32()))),
  error_info: Schema.optionalKey(ErrorInfoExperimentItemBulkWriteViewSchema),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  total_estimated_cost: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  total_estimated_cost_version: Schema.optionalKey(Schema.String),
  ttft: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to first token in milliseconds' }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type SpanExperimentItemBulkWriteView = Schema.Schema.Type<
  typeof SpanExperimentItemBulkWriteViewSchema
>

export const ValueEntryExperimentItemBulkWriteViewSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number),
  reason: Schema.optionalKey(Schema.String),
  category_name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.Literals(['ui', 'sdk', 'online_scoring'])),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  span_type: Schema.optionalKey(Schema.String),
  span_id: Schema.optionalKey(Schema.String),
  source_queue_id: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.String),
}).annotate({ readOnly: true })

export type ValueEntryExperimentItemBulkWriteView = Schema.Schema.Type<
  typeof ValueEntryExperimentItemBulkWriteViewSchema
>

export const FeedbackScoreExperimentItemBulkWriteViewSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  category_name: Schema.optionalKey(Schema.String),
  value: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-1000000000),
    Schema.isLessThanOrEqualTo(1000000000),
  ),
  reason: Schema.optionalKey(Schema.String),
  source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  value_by_author: Schema.optionalKey(
    Schema.Record(Schema.String, ValueEntryExperimentItemBulkWriteViewSchema).annotate({
      readOnly: true,
    }),
  ),
})

export type FeedbackScoreExperimentItemBulkWriteView = Schema.Schema.Type<
  typeof FeedbackScoreExperimentItemBulkWriteViewSchema
>

export const ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema = Schema.Struct({
  dataset_item_id: Schema.String.check(Schema.isUUID()),
  evaluate_task_result: Schema.optionalKey(JsonListStringExperimentItemBulkWriteViewSchema),
  trace: Schema.optionalKey(TraceExperimentItemBulkWriteViewSchema),
  spans: Schema.optionalKey(
    Schema.Array(SpanExperimentItemBulkWriteViewSchema).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreExperimentItemBulkWriteViewSchema).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
})

export type ExperimentItemBulkRecordExperimentItemBulkWriteView = Schema.Schema.Type<
  typeof ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema
>

export const ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema = Schema.Struct({
  experiment_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  experiment_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
    }),
  ),
  items: Schema.Array(ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
  ),
})

export type ExperimentItemBulkUploadExperimentItemBulkWriteView = Schema.Schema.Type<
  typeof ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema
>

export const AssertionScoreAveragePublicSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  value: Schema.Number,
}).annotate({
  description:
    'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
  readOnly: true,
})

export type AssertionScoreAveragePublic = Schema.Schema.Type<
  typeof AssertionScoreAveragePublicSchema
>

export const CommentPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ readOnly: true })

export type CommentPublic = Schema.Schema.Type<typeof CommentPublicSchema>

export const JsonListStringPublicSchema = Schema.Union([
  Schema.Struct({}),
  Schema.Array(Schema.Struct({})),
  Schema.String,
])

export type JsonListStringPublic = Schema.Schema.Type<typeof JsonListStringPublicSchema>

export const ExperimentScorePublicSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  value: Schema.Number,
})

export type ExperimentScorePublic = Schema.Schema.Type<typeof ExperimentScorePublicSchema>

export const PromptVersionLinkPublicSchema = Schema.Struct({
  prompt_version_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  commit: Schema.optionalKey(Schema.String),
  prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  prompt_name: Schema.optionalKey(Schema.String),
})

export type PromptVersionLinkPublic = Schema.Schema.Type<typeof PromptVersionLinkPublicSchema>

export const ExperimentPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataset_name: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(JsonListStringPublicSchema),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
  type: Schema.optionalKey(Schema.Literals(['regular', 'trial', 'mini-batch', 'mutation'])),
  evaluation_method: Schema.optionalKey(Schema.Literals(['dataset', 'evaluation_suite'])),
  optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAveragePublicSchema).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.Array(CommentPublicSchema).annotate({ readOnly: true })),
  trace_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  dataset_item_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  duration: Schema.optionalKey(PercentageValuesPublicSchema),
  total_estimated_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  total_estimated_cost_avg: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  usage: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.annotate({ readOnly: true })).annotate({
      readOnly: true,
    }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(Schema.Literals(['running', 'completed', 'cancelled', 'failed'])),
  finished_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the run stopped producing items. Unset while it may still produce more, whatever its status',
      readOnly: true,
    }),
  ),
  experiment_scores: Schema.optionalKey(Schema.Array(ExperimentScorePublicSchema)),
  prompt_version: Schema.optionalKey(PromptVersionLinkPublicSchema),
  prompt_versions: Schema.optionalKey(Schema.Array(PromptVersionLinkPublicSchema)),
  dataset_version_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
    }),
  ),
  dataset_version_summary: Schema.optionalKey(DatasetVersionSummaryPublicSchema),
  pass_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
      readOnly: true,
    }),
  ),
  passed_count: Schema.optionalKey(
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
          'Number of items that passed for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
  ),
  total_count: Schema.optionalKey(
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
          'Total number of items for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
  ),
  assertion_scores: Schema.optionalKey(
    Schema.Array(AssertionScoreAveragePublicSchema).annotate({
      description:
        'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
      readOnly: true,
    }),
  ),
})

export type ExperimentPublic = Schema.Schema.Type<typeof ExperimentPublicSchema>

export const ExperimentPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(ExperimentPublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ExperimentPagePublic = Schema.Schema.Type<typeof ExperimentPagePublicSchema>

export const ScoreNamePublicSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ScoreNamePublic = Schema.Schema.Type<typeof ScoreNamePublicSchema>

export const FeedbackScoreNamesPublicSchema = Schema.Struct({
  scores: Schema.optionalKey(Schema.Array(ScoreNamePublicSchema)),
})

export type FeedbackScoreNamesPublic = Schema.Schema.Type<typeof FeedbackScoreNamesPublicSchema>

export const GroupContentSchema = Schema.Struct({ label: Schema.optionalKey(Schema.String) })

export type GroupContent = Schema.Schema.Type<typeof GroupContentSchema>

export const GroupDetailSchema = Schema.Struct({
  group_sorting: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type GroupDetail = Schema.Schema.Type<typeof GroupDetailSchema>

export const GroupDetailsSchema = Schema.Struct({
  groups_details: Schema.optionalKey(Schema.Array(GroupDetailSchema)),
})

export type GroupDetails = Schema.Schema.Type<typeof GroupDetailsSchema>

export const ExperimentGroupResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Record(Schema.String, GroupContentSchema)),
  details: Schema.optionalKey(GroupDetailsSchema),
})

export type ExperimentGroupResponse = Schema.Schema.Type<typeof ExperimentGroupResponseSchema>

export const AggregationDataSchema = Schema.Struct({
  experiment_count: Schema.optionalKey(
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
  trace_count: Schema.optionalKey(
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
  total_estimated_cost: Schema.optionalKey(Schema.Number),
  total_estimated_cost_avg: Schema.optionalKey(Schema.Number),
  duration: Schema.optionalKey(PercentageValuesSchema),
  feedback_scores: Schema.optionalKey(Schema.Array(FeedbackScoreAverageSchema)),
  experiment_scores: Schema.optionalKey(Schema.Array(FeedbackScoreAverageSchema)),
  pass_rate_avg: Schema.optionalKey(Schema.Number),
  passed_count_sum: Schema.optionalKey(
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
  total_count_sum: Schema.optionalKey(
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

export type AggregationData = Schema.Schema.Type<typeof AggregationDataSchema>

export const GroupContentWithAggregationsSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  aggregations: Schema.optionalKey(AggregationDataSchema),
})

export type GroupContentWithAggregations = Schema.Schema.Type<
  typeof GroupContentWithAggregationsSchema
>

export const ExperimentGroupAggregationsResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Record(Schema.String, GroupContentWithAggregationsSchema)),
})

export type ExperimentGroupAggregationsResponse = Schema.Schema.Type<
  typeof ExperimentGroupAggregationsResponseSchema
>

export const ExperimentItemStreamRequestSchema = Schema.Struct({
  experiment_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2000),
    ),
  ),
  last_retrieved_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Truncate image included in either input, output or metadata',
  }),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type ExperimentItemStreamRequest = Schema.Schema.Type<
  typeof ExperimentItemStreamRequestSchema
>

export const ChunkedOutputJsonNodePublicSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Struct({ typeName: Schema.optionalKey(Schema.String) })),
  closed: Schema.optionalKey(Schema.Boolean),
})

export type ChunkedOutputJsonNodePublic = Schema.Schema.Type<
  typeof ChunkedOutputJsonNodePublicSchema
>

export const ExperimentStreamRequestPublicSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2000),
    ),
  ),
  last_retrieved_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type ExperimentStreamRequestPublic = Schema.Schema.Type<
  typeof ExperimentStreamRequestPublicSchema
>

export const FeedbackSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional description for the feedback definition',
      jsonSchemaExamples: ['This feedback definition is used to rate response quality'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  createdBy: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  lastUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  lastUpdatedBy: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals(['numerical', 'categorical', 'boolean']),
})

export type Feedback = Schema.Schema.Type<typeof FeedbackSchema>

export const BooleanFeedbackDetailSchema = Schema.Struct({
  trueLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Label for true/1 value', jsonSchemaExamples: ['Pass'] }),
  falseLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Label for false/0 value', jsonSchemaExamples: ['Fail'] }),
})

export type BooleanFeedbackDetail = Schema.Schema.Type<typeof BooleanFeedbackDetailSchema>

export const BooleanFeedbackDefinitionSchema = (() => {
  const M0 = FeedbackSchema
  const M1 = Schema.Struct({
    details: Schema.optionalKey(BooleanFeedbackDetailSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    last_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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

export type BooleanFeedbackDefinition = Schema.Schema.Type<typeof BooleanFeedbackDefinitionSchema>

export const CategoricalFeedbackDetailSchema = Schema.Struct({
  categories: Schema.Record(Schema.String, Schema.Number),
})

export type CategoricalFeedbackDetail = Schema.Schema.Type<typeof CategoricalFeedbackDetailSchema>

export const CategoricalFeedbackDefinitionSchema = (() => {
  const M0 = FeedbackSchema
  const M1 = Schema.Struct({
    details: Schema.optionalKey(CategoricalFeedbackDetailSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    last_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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

export type CategoricalFeedbackDefinition = Schema.Schema.Type<
  typeof CategoricalFeedbackDefinitionSchema
>

export const NumericalFeedbackDetailSchema = Schema.Struct({
  max: Schema.Number,
  min: Schema.Number,
})

export type NumericalFeedbackDetail = Schema.Schema.Type<typeof NumericalFeedbackDetailSchema>

export const NumericalFeedbackDefinitionSchema = (() => {
  const M0 = FeedbackSchema
  const M1 = Schema.Struct({
    details: Schema.optionalKey(NumericalFeedbackDetailSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    last_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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

export type NumericalFeedbackDefinition = Schema.Schema.Type<
  typeof NumericalFeedbackDefinitionSchema
>

export const FeedbackCreateSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional description for the feedback definition',
      jsonSchemaExamples: ['This feedback definition is used to rate response quality'],
    }),
  ),
  type: Schema.Literals(['numerical', 'categorical', 'boolean']),
})

export type FeedbackCreate = Schema.Schema.Type<typeof FeedbackCreateSchema>

export const BooleanFeedbackDetailCreateSchema = Schema.Struct({
  trueLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Label for true/1 value', jsonSchemaExamples: ['Pass'] }),
  falseLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Label for false/0 value', jsonSchemaExamples: ['Fail'] }),
})

export type BooleanFeedbackDetailCreate = Schema.Schema.Type<
  typeof BooleanFeedbackDetailCreateSchema
>

export const BooleanFeedbackDefinitionCreateSchema = (() => {
  const M0 = FeedbackCreateSchema
  const M1 = Schema.Struct({ details: Schema.optionalKey(BooleanFeedbackDetailCreateSchema) })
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

export type BooleanFeedbackDefinitionCreate = Schema.Schema.Type<
  typeof BooleanFeedbackDefinitionCreateSchema
>

export const CategoricalFeedbackDetailCreateSchema = Schema.Struct({
  categories: Schema.Record(Schema.String, Schema.Number),
})

export type CategoricalFeedbackDetailCreate = Schema.Schema.Type<
  typeof CategoricalFeedbackDetailCreateSchema
>

export const CategoricalFeedbackDefinitionCreateSchema = (() => {
  const M0 = FeedbackCreateSchema
  const M1 = Schema.Struct({ details: Schema.optionalKey(CategoricalFeedbackDetailCreateSchema) })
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

export type CategoricalFeedbackDefinitionCreate = Schema.Schema.Type<
  typeof CategoricalFeedbackDefinitionCreateSchema
>

export const NumericalFeedbackDetailCreateSchema = Schema.Struct({
  max: Schema.Number,
  min: Schema.Number,
})

export type NumericalFeedbackDetailCreate = Schema.Schema.Type<
  typeof NumericalFeedbackDetailCreateSchema
>

export const NumericalFeedbackDefinitionCreateSchema = (() => {
  const M0 = FeedbackCreateSchema
  const M1 = Schema.Struct({ details: Schema.optionalKey(NumericalFeedbackDetailCreateSchema) })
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

export type NumericalFeedbackDefinitionCreate = Schema.Schema.Type<
  typeof NumericalFeedbackDefinitionCreateSchema
>

export const FeedbackPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional description for the feedback definition',
      jsonSchemaExamples: ['This feedback definition is used to rate response quality'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  createdBy: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  lastUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  lastUpdatedBy: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals(['numerical', 'categorical', 'boolean']),
})

export type FeedbackPublic = Schema.Schema.Type<typeof FeedbackPublicSchema>

export const BooleanFeedbackDetailPublicSchema = Schema.Struct({
  trueLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Label for true/1 value', jsonSchemaExamples: ['Pass'] }),
  falseLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Label for false/0 value', jsonSchemaExamples: ['Fail'] }),
})

export type BooleanFeedbackDetailPublic = Schema.Schema.Type<
  typeof BooleanFeedbackDetailPublicSchema
>

export const BooleanFeedbackDefinitionPublicSchema = (() => {
  const M0 = FeedbackPublicSchema
  const M1 = Schema.Struct({
    details: Schema.optionalKey(BooleanFeedbackDetailPublicSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    last_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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

export type BooleanFeedbackDefinitionPublic = Schema.Schema.Type<
  typeof BooleanFeedbackDefinitionPublicSchema
>

export const CategoricalFeedbackDetailPublicSchema = Schema.Struct({
  categories: Schema.Record(Schema.String, Schema.Number),
})

export type CategoricalFeedbackDetailPublic = Schema.Schema.Type<
  typeof CategoricalFeedbackDetailPublicSchema
>

export const CategoricalFeedbackDefinitionPublicSchema = (() => {
  const M0 = FeedbackPublicSchema
  const M1 = Schema.Struct({
    details: Schema.optionalKey(CategoricalFeedbackDetailPublicSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    last_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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

export type CategoricalFeedbackDefinitionPublic = Schema.Schema.Type<
  typeof CategoricalFeedbackDefinitionPublicSchema
>

export const FeedbackObjectPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional description for the feedback definition',
      jsonSchemaExamples: ['This feedback definition is used to rate response quality'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  createdBy: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  lastUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  lastUpdatedBy: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literals(['numerical', 'categorical', 'boolean']),
})

export type FeedbackObjectPublic = Schema.Schema.Type<typeof FeedbackObjectPublicSchema>

export const FeedbackDefinitionPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(FeedbackObjectPublicSchema)),
})

export type FeedbackDefinitionPagePublic = Schema.Schema.Type<
  typeof FeedbackDefinitionPagePublicSchema
>

export const NumericalFeedbackDetailPublicSchema = Schema.Struct({
  max: Schema.Number,
  min: Schema.Number,
})

export type NumericalFeedbackDetailPublic = Schema.Schema.Type<
  typeof NumericalFeedbackDetailPublicSchema
>

export const NumericalFeedbackDefinitionPublicSchema = (() => {
  const M0 = FeedbackPublicSchema
  const M1 = Schema.Struct({
    details: Schema.optionalKey(NumericalFeedbackDetailPublicSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    last_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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

export type NumericalFeedbackDefinitionPublic = Schema.Schema.Type<
  typeof NumericalFeedbackDefinitionPublicSchema
>

export const FeedbackUpdateSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional description for the feedback definition',
      jsonSchemaExamples: ['This feedback definition is used to rate response quality'],
    }),
  ),
  type: Schema.Literals(['numerical', 'categorical', 'boolean']),
})

export type FeedbackUpdate = Schema.Schema.Type<typeof FeedbackUpdateSchema>

export const BooleanFeedbackDetailUpdateSchema = Schema.Struct({
  trueLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Label for true/1 value', jsonSchemaExamples: ['Pass'] }),
  falseLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Label for false/0 value', jsonSchemaExamples: ['Fail'] }),
})

export type BooleanFeedbackDetailUpdate = Schema.Schema.Type<
  typeof BooleanFeedbackDetailUpdateSchema
>

export const BooleanFeedbackDefinitionUpdateSchema = (() => {
  const M0 = FeedbackUpdateSchema
  const M1 = Schema.Struct({ details: Schema.optionalKey(BooleanFeedbackDetailUpdateSchema) })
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

export type BooleanFeedbackDefinitionUpdate = Schema.Schema.Type<
  typeof BooleanFeedbackDefinitionUpdateSchema
>

export const CategoricalFeedbackDetailUpdateSchema = Schema.Struct({
  categories: Schema.Record(Schema.String, Schema.Number),
})

export type CategoricalFeedbackDetailUpdate = Schema.Schema.Type<
  typeof CategoricalFeedbackDetailUpdateSchema
>

export const CategoricalFeedbackDefinitionUpdateSchema = (() => {
  const M0 = FeedbackUpdateSchema
  const M1 = Schema.Struct({ details: Schema.optionalKey(CategoricalFeedbackDetailUpdateSchema) })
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

export type CategoricalFeedbackDefinitionUpdate = Schema.Schema.Type<
  typeof CategoricalFeedbackDefinitionUpdateSchema
>

export const NumericalFeedbackDetailUpdateSchema = Schema.Struct({
  max: Schema.Number,
  min: Schema.Number,
})

export type NumericalFeedbackDetailUpdate = Schema.Schema.Type<
  typeof NumericalFeedbackDetailUpdateSchema
>

export const NumericalFeedbackDefinitionUpdateSchema = (() => {
  const M0 = FeedbackUpdateSchema
  const M1 = Schema.Struct({ details: Schema.optionalKey(NumericalFeedbackDetailUpdateSchema) })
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

export type NumericalFeedbackDefinitionUpdate = Schema.Schema.Type<
  typeof NumericalFeedbackDefinitionUpdateSchema
>

export const GuardrailModelConfigSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The shape of this config, which the server sets',
      readOnly: true,
    }),
  ),
  prompt: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  ).annotate({
    description:
      'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
  }),
}).annotate({
  description:
    'A new config, replacing the current one whole; it applies from the next check, with no retrain',
})

export type GuardrailModelConfig = Schema.Schema.Type<typeof GuardrailModelConfigSchema>

export const GuardrailTrainingRunSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  model_id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  status: Schema.Literals(['queued', 'running', 'completed', 'failed', 'cancelled']).annotate({
    readOnly: true,
  }),
  status_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Why the run ended failed or cancelled; null otherwise',
      readOnly: true,
    }),
  ),
  attempt: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Which attempt of one training the run is, 1 for the first',
    readOnly: true,
  }),
  finished_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the run reached completed, failed or cancelled; null while it is in flight',
      readOnly: true,
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.annotate({ readOnly: true }),
  last_updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  last_updated_by: Schema.String.annotate({ readOnly: true }),
})

export type GuardrailTrainingRun = Schema.Schema.Type<typeof GuardrailTrainingRunSchema>

export const GuardrailModelSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.annotate({
    description: 'Unique in the workspace, ignoring case; never changes',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note for people on what the model is for; the classifier never sees it',
    }),
  ),
  config: GuardrailModelConfigSchema,
  serving_run: Schema.optionalKey(GuardrailTrainingRunSchema),
  latest_run: Schema.optionalKey(GuardrailTrainingRunSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.annotate({ readOnly: true }),
  last_updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  last_updated_by: Schema.String.annotate({ readOnly: true }),
})

export type GuardrailModel = Schema.Schema.Type<typeof GuardrailModelSchema>

export const GuardrailModelPageSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(GuardrailModelSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  sortable_by: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type GuardrailModelPage = Schema.Schema.Type<typeof GuardrailModelPageSchema>

export const GuardrailTrainingRunPageSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(GuardrailTrainingRunSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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

export type GuardrailTrainingRunPage = Schema.Schema.Type<typeof GuardrailTrainingRunPageSchema>

export const GuardrailModelUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'A new note for people; a blank one removes the note' }),
  ),
  config: Schema.optionalKey(GuardrailModelConfigSchema),
})

export type GuardrailModelUpdate = Schema.Schema.Type<typeof GuardrailModelUpdateSchema>

export const GuardrailPolicyRuleSchema = Schema.Struct({
  type: Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  config: JsonNodeSchema,
}).annotate({ description: 'At most one rule per type' })

export type GuardrailPolicyRule = Schema.Schema.Type<typeof GuardrailPolicyRuleSchema>

export const GuardrailPolicySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The SDK names policies by name, so it is unique in the workspace, ignoring case',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  execution_scope: Schema.Literals(['on_request', 'global'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('on_request')))
    .annotate({
      description:
        'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
    }),
  rules: Schema.Array(GuardrailPolicyRuleSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'At most one rule per type' }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type GuardrailPolicy = Schema.Schema.Type<typeof GuardrailPolicySchema>

export const GuardrailPolicyRuleWriteSchema = Schema.Struct({
  type: Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  config: JsonNodeSchema,
}).annotate({ description: 'At most one rule per type' })

export type GuardrailPolicyRuleWrite = Schema.Schema.Type<typeof GuardrailPolicyRuleWriteSchema>

export const GuardrailPolicyWriteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The SDK names policies by name, so it is unique in the workspace, ignoring case',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  execution_scope: Schema.Literals(['on_request', 'global'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('on_request')))
    .annotate({
      description:
        'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
    }),
  rules: Schema.Array(GuardrailPolicyRuleWriteSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'At most one rule per type' }),
})

export type GuardrailPolicyWrite = Schema.Schema.Type<typeof GuardrailPolicyWriteSchema>

export const GuardrailPolicyRulePublicSchema = Schema.Struct({
  type: Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  config: JsonNodeSchema,
}).annotate({ description: 'At most one rule per type' })

export type GuardrailPolicyRulePublic = Schema.Schema.Type<typeof GuardrailPolicyRulePublicSchema>

export const GuardrailPolicyPublicSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The SDK names policies by name, so it is unique in the workspace, ignoring case',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  execution_scope: Schema.Literals(['on_request', 'global'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('on_request')))
    .annotate({
      description:
        'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
    }),
  rules: Schema.Array(GuardrailPolicyRulePublicSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'At most one rule per type' }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type GuardrailPolicyPublic = Schema.Schema.Type<typeof GuardrailPolicyPublicSchema>

export const GuardrailPolicyPagePublicSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(GuardrailPolicyPublicSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  sortable_by: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type GuardrailPolicyPagePublic = Schema.Schema.Type<typeof GuardrailPolicyPagePublicSchema>

export const GuardrailSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  entity_id: Schema.String.check(Schema.isUUID()),
  secondary_id: Schema.String.check(Schema.isUUID()),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  result: Schema.Literals(['passed', 'failed']),
  config: JsonNodeSchema,
  details: JsonNodeSchema,
})

export type Guardrail = Schema.Schema.Type<typeof GuardrailSchema>

export const GuardrailBatchSchema = Schema.Struct({
  guardrails: Schema.Array(GuardrailSchema).check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
})

export type GuardrailBatch = Schema.Schema.Type<typeof GuardrailBatchSchema>

export const GuardrailWriteSchema = Schema.Struct({
  entity_id: Schema.String.check(Schema.isUUID()),
  secondary_id: Schema.String.check(Schema.isUUID()),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  result: Schema.Literals(['passed', 'failed']),
  config: JsonNodeSchema,
  details: JsonNodeSchema,
})

export type GuardrailWrite = Schema.Schema.Type<typeof GuardrailWriteSchema>

export const GuardrailBatchWriteSchema = Schema.Struct({
  guardrails: Schema.Array(GuardrailWriteSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
  ),
})

export type GuardrailBatchWrite = Schema.Schema.Type<typeof GuardrailBatchWriteSchema>

export const ValidationResultSchema = Schema.Struct({
  validation_passed: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  validation_config: JsonNodeSchema,
  validation_details: JsonNodeSchema,
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set when the check could not run; the entry then passes',
    }),
  ),
})

export type ValidationResult = Schema.Schema.Type<typeof ValidationResultSchema>

export const GuardrailsValidationResponseSchema = Schema.Struct({
  validation_passed: Schema.optionalKey(Schema.Boolean),
  validations: Schema.Array(ValidationResultSchema),
})

export type GuardrailsValidationResponse = Schema.Schema.Type<
  typeof GuardrailsValidationResponseSchema
>

export const ValidationDescriptorSchema = Schema.Struct({
  type: Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  config: JsonNodeSchema,
}).annotate({
  description:
    'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
})

export type ValidationDescriptor = Schema.Schema.Type<typeof ValidationDescriptorSchema>

export const GuardrailsValidationRequestSchema = Schema.Struct({
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      "The text to check, at most 16384 characters as the decision service counts them: on the text's JSON encoding, so the two quotes count, a quote, backslash or line break counts as 2, and any other control or non-ASCII character as 6 (an emoji as 12). In practice about 16,380 characters of English text fit, about 2,730 of text in Cyrillic, Greek, Hebrew, Arabic, Chinese or Japanese, and about 1,365 emoji. A longer text is rejected rather than cut.",
  }),
  validations: Schema.Array(ValidationDescriptorSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(32))
    .annotate({
      description:
        'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
    }),
})

export type GuardrailsValidationRequest = Schema.Schema.Type<
  typeof GuardrailsValidationRequestSchema
>

export const EffortParamSchema = Schema.Struct({
  accepted: Schema.optionalKey(Schema.Boolean),
  levels: Schema.optionalKey(Schema.Array(Schema.String)),
  default: Schema.optionalKey(Schema.String),
})

export type EffortParam = Schema.Schema.Type<typeof EffortParamSchema>

export const FlagParamSchema = Schema.Struct({ accepted: Schema.optionalKey(Schema.Boolean) })

export type FlagParam = Schema.Schema.Type<typeof FlagParamSchema>

export const NumberParamSchema = Schema.Struct({
  accepted: Schema.optionalKey(Schema.Boolean),
  min: Schema.optionalKey(Schema.Number),
  max: Schema.optionalKey(Schema.Number),
  default: Schema.optionalKey(Schema.Number),
})

export type NumberParam = Schema.Schema.Type<typeof NumberParamSchema>

export const ToolsParamSchema = Schema.Struct({
  chatCompletions: Schema.optionalKey(Schema.Literals(['effortNoneOnly', 'refused'])),
  forcedChoice: Schema.optionalKey(FlagParamSchema),
})

export type ToolsParam = Schema.Schema.Type<typeof ToolsParamSchema>

type ModelParamsType = {
  temperature?: Schema.Schema.Type<typeof NumberParamSchema>
  topP?: Schema.Schema.Type<typeof NumberParamSchema>
  topK?: Schema.Schema.Type<typeof NumberParamSchema>
  frequencyPenalty?: Schema.Schema.Type<typeof NumberParamSchema>
  presencePenalty?: Schema.Schema.Type<typeof NumberParamSchema>
  maxOutputTokens?: Schema.Schema.Type<typeof NumberParamSchema>
  stop?: Schema.Schema.Type<typeof FlagParamSchema>
  seed?: Schema.Schema.Type<typeof FlagParamSchema>
  effort?: Schema.Schema.Type<typeof EffortParamSchema>
  tools?: Schema.Schema.Type<typeof ToolsParamSchema>
  samplingExclusive?: boolean
  thinksByDefault?: boolean
  onlyRoute?: string
  routes?: { [key: string]: ModelParamsType }
}

export const ModelParamsSchema: Schema.Codec<ModelParamsType, unknown> = Schema.Struct({
  temperature: Schema.optionalKey(NumberParamSchema),
  topP: Schema.optionalKey(NumberParamSchema),
  topK: Schema.optionalKey(NumberParamSchema),
  frequencyPenalty: Schema.optionalKey(NumberParamSchema),
  presencePenalty: Schema.optionalKey(NumberParamSchema),
  maxOutputTokens: Schema.optionalKey(NumberParamSchema),
  stop: Schema.optionalKey(FlagParamSchema),
  seed: Schema.optionalKey(FlagParamSchema),
  effort: Schema.optionalKey(EffortParamSchema),
  tools: Schema.optionalKey(ToolsParamSchema),
  samplingExclusive: Schema.optionalKey(Schema.Boolean),
  thinksByDefault: Schema.optionalKey(Schema.Boolean),
  onlyRoute: Schema.optionalKey(Schema.String),
  routes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => ModelParamsSchema),
    ),
  ),
})

export type ModelParams = Schema.Schema.Type<typeof ModelParamsSchema>

export const CredentialPublicSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  secret: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Secret values are encrypted at rest and never read back; once true it cannot be unset',
    }),
  ),
}).annotate({
  description:
    "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
})

export type CredentialPublic = Schema.Schema.Type<typeof CredentialPublicSchema>

export const ProviderAuthConfigPublicSchema = Schema.Struct({
  token_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Auth service URL the credentials are sent to',
      jsonSchemaExamples: ['https://developer.api.example.com/authentication/v1/token'],
    }),
  ),
  send_as: Schema.optionalKey(
    Schema.Literals(['form', 'json', 'basic']).annotate({
      description:
        'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.Array(CredentialPublicSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(20))
      .annotate({
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
  ),
  token_field: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
      jsonSchemaExamples: ['access_token'],
    }),
  ),
  expires_field: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
      jsonSchemaExamples: ['expires_in'],
    }),
  ),
  fallback_ttl_seconds: Schema.optionalKey(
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
        Schema.isLessThanOrEqualToBigInt(31536000n),
      )
      .annotate({
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
  ),
}).annotate({
  description:
    'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
})

export type ProviderAuthConfigPublic = Schema.Schema.Type<typeof ProviderAuthConfigPublicSchema>

export const ProviderApiKeyPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  provider: Schema.Literals([
    'openai',
    'anthropic',
    'gemini',
    'openrouter',
    'vertex-ai',
    'bedrock',
    'ollama',
    'custom-llm',
    'opik-free',
  ]),
  api_key: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  provider_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
      jsonSchemaExamples: ['ollama'],
    }),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  configuration: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  base_url: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  auth_config: Schema.optionalKey(ProviderAuthConfigPublicSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this provider is system-managed and cannot be edited or deleted',
      readOnly: true,
    }),
  ),
})

export type ProviderApiKeyPublic = Schema.Schema.Type<typeof ProviderApiKeyPublicSchema>

export const ProviderApiKeyPagePublicSchema = Schema.Struct({
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(ProviderApiKeyPublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ProviderApiKeyPagePublic = Schema.Schema.Type<typeof ProviderApiKeyPagePublicSchema>

export const UnavailableDecisionModelSchema = Schema.Struct({
  model: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.Literals(['global', 'eu', 'us', 'unknown'])),
}).annotate({
  description:
    "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
})

export type UnavailableDecisionModel = Schema.Schema.Type<typeof UnavailableDecisionModelSchema>

export const OpenRouterRegionResponseSchema = Schema.Struct({
  region: Schema.optionalKey(
    Schema.Literals(['global', 'eu', 'us', 'unknown']).annotate({
      description:
        "Where the workspace's OpenRouter requests go: the host of its OpenRouter provider's base_url, or of the server's default OpenRouter URL when it has none. unknown for a host other than openrouter.ai, eu.openrouter.ai or us.openrouter.ai",
    }),
  ),
  unavailable_decision_models: Schema.optionalKey(
    Schema.Array(UnavailableDecisionModelSchema).annotate({
      description:
        "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
    }),
  ),
})

export type OpenRouterRegionResponse = Schema.Schema.Type<typeof OpenRouterRegionResponseSchema>

export const CredentialSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  secret: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Secret values are encrypted at rest and never read back; once true it cannot be unset',
    }),
  ),
}).annotate({
  description:
    "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
})

export type Credential = Schema.Schema.Type<typeof CredentialSchema>

export const ProviderAuthConfigSchema = Schema.Struct({
  token_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Auth service URL the credentials are sent to',
      jsonSchemaExamples: ['https://developer.api.example.com/authentication/v1/token'],
    }),
  ),
  send_as: Schema.optionalKey(
    Schema.Literals(['form', 'json', 'basic']).annotate({
      description:
        'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.Array(CredentialSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(20))
      .annotate({
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
  ),
  token_field: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
      jsonSchemaExamples: ['access_token'],
    }),
  ),
  expires_field: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
      jsonSchemaExamples: ['expires_in'],
    }),
  ),
  fallback_ttl_seconds: Schema.optionalKey(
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
        Schema.isLessThanOrEqualToBigInt(31536000n),
      )
      .annotate({
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
  ),
}).annotate({
  description:
    "Dynamic token auth recipe. Send the '__SECRET__' sentinel as a credential value to keep the stored secret; send an empty object to clear the auth config.",
})

export type ProviderAuthConfig = Schema.Schema.Type<typeof ProviderAuthConfigSchema>

export const ProviderApiKeySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  provider: Schema.Literals([
    'openai',
    'anthropic',
    'gemini',
    'openrouter',
    'vertex-ai',
    'bedrock',
    'ollama',
    'custom-llm',
    'opik-free',
  ]),
  api_key: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  provider_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
      jsonSchemaExamples: ['ollama'],
    }),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  configuration: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  base_url: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  auth_config: Schema.optionalKey(ProviderAuthConfigSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this provider is system-managed and cannot be edited or deleted',
      readOnly: true,
    }),
  ),
})

export type ProviderApiKey = Schema.Schema.Type<typeof ProviderApiKeySchema>

export const CredentialWriteSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  secret: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Secret values are encrypted at rest and never read back; once true it cannot be unset',
    }),
  ),
}).annotate({
  description:
    "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
})

export type CredentialWrite = Schema.Schema.Type<typeof CredentialWriteSchema>

export const ProviderAuthConfigWriteSchema = Schema.Struct({
  token_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Auth service URL the credentials are sent to',
      jsonSchemaExamples: ['https://developer.api.example.com/authentication/v1/token'],
    }),
  ),
  send_as: Schema.optionalKey(
    Schema.Literals(['form', 'json', 'basic']).annotate({
      description:
        'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.Array(CredentialWriteSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(20))
      .annotate({
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
  ),
  token_field: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
      jsonSchemaExamples: ['access_token'],
    }),
  ),
  expires_field: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
      jsonSchemaExamples: ['expires_in'],
    }),
  ),
  fallback_ttl_seconds: Schema.optionalKey(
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
        Schema.isLessThanOrEqualToBigInt(31536000n),
      )
      .annotate({
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
  ),
}).annotate({
  description:
    'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
})

export type ProviderAuthConfigWrite = Schema.Schema.Type<typeof ProviderAuthConfigWriteSchema>

export const ProviderApiKeyWriteSchema = Schema.Struct({
  provider: Schema.Literals([
    'openai',
    'anthropic',
    'gemini',
    'openrouter',
    'vertex-ai',
    'bedrock',
    'ollama',
    'custom-llm',
    'opik-free',
  ]),
  api_key: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  provider_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
      jsonSchemaExamples: ['ollama'],
    }),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  configuration: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  base_url: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  auth_config: Schema.optionalKey(ProviderAuthConfigWriteSchema),
})

export type ProviderApiKeyWrite = Schema.Schema.Type<typeof ProviderApiKeyWriteSchema>

export const ResultSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  current: Schema.optionalKey(Schema.Number),
  previous: Schema.optionalKey(Schema.Number),
})

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const ProviderAuthCheckSchema = Schema.Struct({
  provider_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Test the stored auth config of this provider; also the sentinel-resolution target when auth_config is sent',
    }),
  ),
  auth_config: Schema.optionalKey(ProviderAuthConfigSchema),
})

export type ProviderAuthCheck = Schema.Schema.Type<typeof ProviderAuthCheckSchema>

export const ProviderApiKeyUpdateSchema = Schema.Struct({
  api_key: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  provider_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
      jsonSchemaExamples: ['ollama'],
    }),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  configuration: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  base_url: Schema.optionalKey(Schema.String),
  auth_config: Schema.optionalKey(ProviderAuthConfigSchema),
})

export type ProviderApiKeyUpdate = Schema.Schema.Type<typeof ProviderApiKeyUpdateSchema>

export const LocalRunnerLogEntrySchema = Schema.Struct({
  stream: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type LocalRunnerLogEntry = Schema.Schema.Type<typeof LocalRunnerLogEntrySchema>

export const BridgeCommandSubmitResponseSchema = Schema.Struct({
  command_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type BridgeCommandSubmitResponse = Schema.Schema.Type<
  typeof BridgeCommandSubmitResponseSchema
>

export const BridgeCommandSubmitRequestSchema = Schema.Struct({
  type: Schema.Literals(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
  args: JsonNodeSchema,
  timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type BridgeCommandSubmitRequest = Schema.Schema.Type<typeof BridgeCommandSubmitRequestSchema>

export const LocalRunnerJobMetadataSchema = Schema.Struct({
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataset_version_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataset_item_version_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataset_item_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type LocalRunnerJobMetadata = Schema.Schema.Type<typeof LocalRunnerJobMetadataSchema>

export const CreateLocalRunnerJobRequestSchema = Schema.Struct({
  agent_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  inputs: Schema.optionalKey(JsonNodeSchema),
  project_id: Schema.String.check(Schema.isUUID()),
  mask_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Deprecated. Use prompt_masks to pass one or more mask overlays keyed by prompt id.',
      jsonSchemaDeprecated: true,
    }),
  ),
  prompt_masks: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
      }),
    ).annotate({
      description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
    }),
  ),
  blueprint_name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)),
  ),
  metadata: Schema.optionalKey(LocalRunnerJobMetadataSchema),
})

export type CreateLocalRunnerJobRequest = Schema.Schema.Type<
  typeof CreateLocalRunnerJobRequestSchema
>

export const BridgeCommandSchema = Schema.Struct({
  command_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  runner_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(
    Schema.Literals(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'picked_up', 'completed', 'failed', 'timed_out']),
  ),
  args: Schema.optionalKey(JsonNodeSchema),
  result: Schema.optionalKey(JsonNodeSchema),
  error: Schema.optionalKey(JsonNodeSchema),
  timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  submitted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  picked_up_at: Schema.optionalKey(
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
  duration_ms: Schema.optionalKey(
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

export type BridgeCommand = Schema.Schema.Type<typeof BridgeCommandSchema>

export const LocalRunnerJobSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  runner_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  agent_name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'running', 'completed', 'failed', 'cancelled']),
  ),
  inputs: Schema.optionalKey(JsonNodeSchema),
  result: Schema.optionalKey(JsonNodeSchema),
  error: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  mask_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Deprecated. Use prompt_masks to read one or more mask overlays keyed by prompt id.',
      jsonSchemaDeprecated: true,
    }),
  ),
  prompt_masks: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
      }),
    ).annotate({
      description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
    }),
  ),
  blueprint_name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)),
  ),
  metadata: Schema.optionalKey(LocalRunnerJobMetadataSchema),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  started_at: Schema.optionalKey(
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
})

export type LocalRunnerJob = Schema.Schema.Type<typeof LocalRunnerJobSchema>

export const ParamSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  presence: Schema.optionalKey(Schema.Literals(['required', 'optional'])),
})

export type Param = Schema.Schema.Type<typeof ParamSchema>

export const AgentSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  executable: Schema.optionalKey(Schema.String),
  source_file: Schema.optionalKey(Schema.String),
  params: Schema.optionalKey(Schema.Array(ParamSchema)),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type Agent = Schema.Schema.Type<typeof AgentSchema>

export const LocalRunnerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.optionalKey(Schema.Literals(['pairing', 'connected', 'disconnected'])),
  connected_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  agents: Schema.optionalKey(Schema.Array(AgentSchema)),
  capabilities: Schema.optionalKey(Schema.Array(Schema.String)),
  checklist: Schema.optionalKey(JsonNodeSchema),
  type: Schema.optionalKey(Schema.Literals(['connect', 'endpoint'])),
})

export type LocalRunner = Schema.Schema.Type<typeof LocalRunnerSchema>

export const LocalRunnerHeartbeatResponseSchema = Schema.Struct({
  cancelled_job_ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
})

export type LocalRunnerHeartbeatResponse = Schema.Schema.Type<
  typeof LocalRunnerHeartbeatResponseSchema
>

export const LocalRunnerHeartbeatRequestSchema = Schema.Struct({
  capabilities: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type LocalRunnerHeartbeatRequest = Schema.Schema.Type<
  typeof LocalRunnerHeartbeatRequestSchema
>

export const LocalRunnerJobPageSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(LocalRunnerJobSchema)),
})

export type LocalRunnerJobPage = Schema.Schema.Type<typeof LocalRunnerJobPageSchema>

export const LocalRunnerPageSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(LocalRunnerSchema)),
})

export type LocalRunnerPage = Schema.Schema.Type<typeof LocalRunnerPageSchema>

export const BridgeCommandItemSchema = Schema.Struct({
  command_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(
    Schema.Literals(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
  ),
  args: Schema.optionalKey(JsonNodeSchema),
  timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  submitted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type BridgeCommandItem = Schema.Schema.Type<typeof BridgeCommandItemSchema>

export const BridgeCommandBatchResponseSchema = Schema.Struct({
  commands: Schema.optionalKey(Schema.Array(BridgeCommandItemSchema)),
})

export type BridgeCommandBatchResponse = Schema.Schema.Type<typeof BridgeCommandBatchResponseSchema>

export const BridgeCommandNextRequestSchema = Schema.Struct({
  max_commands: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type BridgeCommandNextRequest = Schema.Schema.Type<typeof BridgeCommandNextRequestSchema>

export const BridgeCommandResultRequestSchema = Schema.Struct({
  status: Schema.Literals(['pending', 'picked_up', 'completed', 'failed', 'timed_out']),
  result: Schema.optionalKey(JsonNodeSchema),
  error: Schema.optionalKey(JsonNodeSchema),
  duration_ms: Schema.optionalKey(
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

export type BridgeCommandResultRequest = Schema.Schema.Type<typeof BridgeCommandResultRequestSchema>

export const LocalRunnerJobResultRequestSchema = Schema.Struct({
  status: Schema.Literals(['pending', 'running', 'completed', 'failed', 'cancelled']),
  result: Schema.optionalKey(JsonNodeSchema),
  error: Schema.optionalKey(Schema.String),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type LocalRunnerJobResultRequest = Schema.Schema.Type<
  typeof LocalRunnerJobResultRequestSchema
>

export const ManualEvaluationResponseSchema = Schema.Struct({
  entities_queued: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of entities queued for evaluation',
      jsonSchemaExamples: [5],
    }),
  ),
  rules_applied: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of rules that will be applied',
      jsonSchemaExamples: [2],
    }),
  ),
})

export type ManualEvaluationResponse = Schema.Schema.Type<typeof ManualEvaluationResponseSchema>

export const ManualEvaluationRequestSchema = Schema.Struct({
  project_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Project ID',
    jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
  }),
  entity_ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'List of entity IDs (trace IDs or thread IDs) to evaluate',
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'List of entity IDs (trace IDs or thread IDs) to evaluate',
      jsonSchemaExamples: [
        ['550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440001'],
      ],
    }),
  rule_ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'List of automation rule IDs to apply',
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'List of automation rule IDs to apply',
      jsonSchemaExamples: [['660e8400-e29b-41d4-a716-446655440000']],
    }),
  entity_type: Schema.Literals(['trace', 'thread', 'span']).annotate({
    description: 'Type of entity to evaluate (trace or thread)',
    jsonSchemaExamples: ['trace'],
  }),
})

export type ManualEvaluationRequest = Schema.Schema.Type<typeof ManualEvaluationRequestSchema>

export const OllamaModelSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Model name', jsonSchemaExamples: ['llama2'] }),
  size: Schema.optionalKey(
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
      .annotate({ description: 'Model size in bytes' }),
  ),
  digest: Schema.optionalKey(Schema.String.annotate({ description: 'Model digest/hash' })),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Model modification date' }),
  ),
}).annotate({ description: 'Ollama model information' })

export type OllamaModel = Schema.Schema.Type<typeof OllamaModelSchema>

export const OllamaInstanceBaseUrlRequestSchema = Schema.Struct({
  base_url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Base URL of the Ollama instance. May include /v1 suffix which will be automatically removed for connection testing. For inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
    jsonSchemaExamples: ['http://localhost:11434/v1'],
  }),
  api_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional API key for authenticated Ollama instances. If provided, will be sent as Bearer token in Authorization header.',
    }),
  ),
}).annotate({
  description: 'Request with Ollama instance base URL for connection testing or model discovery.',
})

export type OllamaInstanceBaseUrlRequest = Schema.Schema.Type<
  typeof OllamaInstanceBaseUrlRequestSchema
>

export const OllamaConnectionTestResponseSchema = Schema.Struct({
  connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the connection was successful' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server version (returned even if connection failed or version is incompatible)',
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message if connection failed' }),
  ),
}).annotate({ description: 'Response from Ollama connection test.' })

export type OllamaConnectionTestResponse = Schema.Schema.Type<
  typeof OllamaConnectionTestResponseSchema
>

export const ExportTraceServiceRequestSchema = JsonNodeSchema

export type ExportTraceServiceRequest = Schema.Schema.Type<typeof ExportTraceServiceRequestSchema>

export const StudioMessageSchema = Schema.Struct({
  role: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  content: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type StudioMessage = Schema.Schema.Type<typeof StudioMessageSchema>

export const StudioPromptSchema = Schema.Struct({
  messages: Schema.Array(StudioMessageSchema).check(Schema.isMinLength(1)),
})

export type StudioPrompt = Schema.Schema.Type<typeof StudioPromptSchema>

export const StudioLlmModelSchema = Schema.Struct({
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodeSchema),
})

export type StudioLlmModel = Schema.Schema.Type<typeof StudioLlmModelSchema>

export const StudioMetricSchema = Schema.Struct({
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodeSchema),
})

export type StudioMetric = Schema.Schema.Type<typeof StudioMetricSchema>

export const StudioEvaluationSchema = Schema.Struct({
  metrics: Schema.Array(StudioMetricSchema).check(Schema.isMinLength(1)),
})

export type StudioEvaluation = Schema.Schema.Type<typeof StudioEvaluationSchema>

export const StudioOptimizerSchema = Schema.Struct({
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodeSchema),
})

export type StudioOptimizer = Schema.Schema.Type<typeof StudioOptimizerSchema>

export const OptimizationStudioConfigSchema = Schema.Struct({
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  prompt: StudioPromptSchema,
  llm_model: StudioLlmModelSchema,
  evaluation: StudioEvaluationSchema,
  optimizer: StudioOptimizerSchema,
})

export type OptimizationStudioConfig = Schema.Schema.Type<typeof OptimizationStudioConfigSchema>

export const OptimizationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  objective_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  status: Schema.Literals(['running', 'completed', 'cancelled', 'initialized', 'error']),
  metadata: Schema.optionalKey(JsonListStringSchema),
  studio_config: Schema.optionalKey(OptimizationStudioConfigSchema),
  error_info: Schema.optionalKey(ErrorInfoSchema),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  num_trials: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAverageSchema).annotate({ readOnly: true }),
  ),
  experiment_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAverageSchema).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  baseline_objective_score: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  best_objective_score: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  baseline_duration: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  best_duration: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  baseline_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  best_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  total_optimization_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
})

export type Optimization = Schema.Schema.Type<typeof OptimizationSchema>

export const ErrorInfoWriteSchema = Schema.Struct({
  exception_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  message: Schema.optionalKey(Schema.String),
  traceback: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ErrorInfoWrite = Schema.Schema.Type<typeof ErrorInfoWriteSchema>

export const StudioMessageWriteSchema = Schema.Struct({
  role: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  content: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type StudioMessageWrite = Schema.Schema.Type<typeof StudioMessageWriteSchema>

export const StudioPromptWriteSchema = Schema.Struct({
  messages: Schema.Array(StudioMessageWriteSchema).check(Schema.isMinLength(1)),
})

export type StudioPromptWrite = Schema.Schema.Type<typeof StudioPromptWriteSchema>

export const StudioLlmModelWriteSchema = Schema.Struct({
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodeWriteSchema),
})

export type StudioLlmModelWrite = Schema.Schema.Type<typeof StudioLlmModelWriteSchema>

export const StudioMetricWriteSchema = Schema.Struct({
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodeWriteSchema),
})

export type StudioMetricWrite = Schema.Schema.Type<typeof StudioMetricWriteSchema>

export const StudioEvaluationWriteSchema = Schema.Struct({
  metrics: Schema.Array(StudioMetricWriteSchema).check(Schema.isMinLength(1)),
})

export type StudioEvaluationWrite = Schema.Schema.Type<typeof StudioEvaluationWriteSchema>

export const StudioOptimizerWriteSchema = Schema.Struct({
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodeWriteSchema),
})

export type StudioOptimizerWrite = Schema.Schema.Type<typeof StudioOptimizerWriteSchema>

export const OptimizationStudioConfigWriteSchema = Schema.Struct({
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  prompt: StudioPromptWriteSchema,
  llm_model: StudioLlmModelWriteSchema,
  evaluation: StudioEvaluationWriteSchema,
  optimizer: StudioOptimizerWriteSchema,
})

export type OptimizationStudioConfigWrite = Schema.Schema.Type<
  typeof OptimizationStudioConfigWriteSchema
>

export const OptimizationWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  objective_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  status: Schema.Literals(['running', 'completed', 'cancelled', 'initialized', 'error']),
  metadata: Schema.optionalKey(JsonListStringWriteSchema),
  studio_config: Schema.optionalKey(OptimizationStudioConfigWriteSchema),
  error_info: Schema.optionalKey(ErrorInfoWriteSchema),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type OptimizationWrite = Schema.Schema.Type<typeof OptimizationWriteSchema>

export const ErrorInfoPublicSchema = Schema.Struct({
  exception_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  message: Schema.optionalKey(Schema.String),
  traceback: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ErrorInfoPublic = Schema.Schema.Type<typeof ErrorInfoPublicSchema>

export const StudioMessagePublicSchema = Schema.Struct({
  role: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  content: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type StudioMessagePublic = Schema.Schema.Type<typeof StudioMessagePublicSchema>

export const StudioPromptPublicSchema = Schema.Struct({
  messages: Schema.Array(StudioMessagePublicSchema).check(Schema.isMinLength(1)),
})

export type StudioPromptPublic = Schema.Schema.Type<typeof StudioPromptPublicSchema>

export const StudioLlmModelPublicSchema = Schema.Struct({
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodePublicSchema),
})

export type StudioLlmModelPublic = Schema.Schema.Type<typeof StudioLlmModelPublicSchema>

export const StudioMetricPublicSchema = Schema.Struct({
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodePublicSchema),
})

export type StudioMetricPublic = Schema.Schema.Type<typeof StudioMetricPublicSchema>

export const StudioEvaluationPublicSchema = Schema.Struct({
  metrics: Schema.Array(StudioMetricPublicSchema).check(Schema.isMinLength(1)),
})

export type StudioEvaluationPublic = Schema.Schema.Type<typeof StudioEvaluationPublicSchema>

export const StudioOptimizerPublicSchema = Schema.Struct({
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  parameters: Schema.optionalKey(JsonNodePublicSchema),
})

export type StudioOptimizerPublic = Schema.Schema.Type<typeof StudioOptimizerPublicSchema>

export const OptimizationStudioConfigPublicSchema = Schema.Struct({
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  prompt: StudioPromptPublicSchema,
  llm_model: StudioLlmModelPublicSchema,
  evaluation: StudioEvaluationPublicSchema,
  optimizer: StudioOptimizerPublicSchema,
})

export type OptimizationStudioConfigPublic = Schema.Schema.Type<
  typeof OptimizationStudioConfigPublicSchema
>

export const OptimizationPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  dataset_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  objective_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  status: Schema.Literals(['running', 'completed', 'cancelled', 'initialized', 'error']),
  metadata: Schema.optionalKey(JsonListStringPublicSchema),
  studio_config: Schema.optionalKey(OptimizationStudioConfigPublicSchema),
  error_info: Schema.optionalKey(ErrorInfoPublicSchema),
  dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  num_trials: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAveragePublicSchema).annotate({ readOnly: true }),
  ),
  experiment_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAveragePublicSchema).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  baseline_objective_score: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  best_objective_score: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  baseline_duration: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  best_duration: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  baseline_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  best_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  total_optimization_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
})

export type OptimizationPublic = Schema.Schema.Type<typeof OptimizationPublicSchema>

export const OptimizationPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(OptimizationPublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type OptimizationPagePublic = Schema.Schema.Type<typeof OptimizationPagePublicSchema>

export const OptimizationStudioLogSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
  last_modified: Schema.optionalKey(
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
})

export type OptimizationStudioLog = Schema.Schema.Type<typeof OptimizationStudioLogSchema>

export const OptimizationUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Literals(['running', 'completed', 'cancelled', 'initialized', 'error']),
  ),
  error_info: Schema.optionalKey(ErrorInfoSchema),
  metadata: Schema.optionalKey(JsonListStringSchema),
})

export type OptimizationUpdate = Schema.Schema.Type<typeof OptimizationUpdateSchema>

export const ActivateRequestSchema = Schema.Struct({
  runner_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  hmac: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 43, {
      expected: 'a string of at least 43 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 44, {
      expected: 'a string of at most 44 characters',
    }),
  ),
})

export type ActivateRequest = Schema.Schema.Type<typeof ActivateRequestSchema>

export const CreateSessionResponseSchema = Schema.Struct({
  session_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  runner_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type CreateSessionResponse = Schema.Schema.Type<typeof CreateSessionResponseSchema>

export const CreateSessionRequestSchema = Schema.Struct({
  project_id: Schema.String.check(Schema.isUUID()),
  activation_key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 43, {
      expected: 'a string of at least 43 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 44, {
      expected: 'a string of at most 44 characters',
    }),
  ),
  ttl_seconds: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(600),
    ),
  ),
  type: Schema.Literals(['connect', 'endpoint']),
})

export type CreateSessionRequest = Schema.Schema.Type<typeof CreateSessionRequestSchema>

export const PromptPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  template_structure: Schema.Literals(['text', 'chat'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('text')))
    .annotate({
      description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
    }),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  version_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
})

export type PromptPublic = Schema.Schema.Type<typeof PromptPublicSchema>

export const PromptPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(PromptPublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type PromptPagePublic = Schema.Schema.Type<typeof PromptPagePublicSchema>

export const ErrorCountWithDeviationSchema = Schema.Struct({
  count: Schema.optionalKey(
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
  deviation: Schema.optionalKey(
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
  deviation_percentage: Schema.optionalKey(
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

export type ErrorCountWithDeviation = Schema.Schema.Type<typeof ErrorCountWithDeviationSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_trace_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAverageSchema).annotate({ readOnly: true }),
  ),
  duration: Schema.optionalKey(PercentageValuesSchema),
  total_estimated_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  total_estimated_cost_sum: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  usage: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.annotate({ readOnly: true })).annotate({
      readOnly: true,
    }),
  ),
  trace_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  thread_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  guardrails_failed_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  error_count: Schema.optionalKey(ErrorCountWithDeviationSchema),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectWriteSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
})

export type ProjectWrite = Schema.Schema.Type<typeof ProjectWriteSchema>

export const ProjectPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_trace_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type ProjectPublic = Schema.Schema.Type<typeof ProjectPublicSchema>

export const ProjectPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(ProjectPublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ProjectPagePublic = Schema.Schema.Type<typeof ProjectPagePublicSchema>

export const ScoreNameSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ScoreName = Schema.Schema.Type<typeof ScoreNameSchema>

export const FeedbackScoreNamesSchema = Schema.Struct({
  scores: Schema.optionalKey(Schema.Array(ScoreNameSchema)),
})

export type FeedbackScoreNames = Schema.Schema.Type<typeof FeedbackScoreNamesSchema>

export const TokenUsageNamesSchema = Schema.Struct({
  names: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type TokenUsageNames = Schema.Schema.Type<typeof TokenUsageNamesSchema>

export const KpiMetricSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literals(['count', 'errors', 'avg_duration', 'total_cost'])),
  current_value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Metric value for the current period. Unit depends on `type`: `count` is an integer count; `errors` is a percentage in [0, 100]; `avg_duration` is milliseconds; `total_cost` is in USD.',
    }),
  ),
  previous_value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Metric value for the immediately preceding period of equal length. Same unit as `current_value`.',
    }),
  ),
})

export type KpiMetric = Schema.Schema.Type<typeof KpiMetricSchema>

export const KpiCardResponseSchema = Schema.Struct({
  stats: Schema.optionalKey(Schema.Array(KpiMetricSchema)),
})

export type KpiCardResponse = Schema.Schema.Type<typeof KpiCardResponseSchema>

export const KpiCardRequestSchema = Schema.Struct({
  entity_type: Schema.Literals(['traces', 'spans', 'threads']),
  filters: Schema.optionalKey(Schema.String),
  interval_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  interval_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type KpiCardRequest = Schema.Schema.Type<typeof KpiCardRequestSchema>

export const DataPointNumberPublicSchema = Schema.Struct({
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  value: Schema.optionalKey(Schema.Number),
})

export type DataPointNumberPublic = Schema.Schema.Type<typeof DataPointNumberPublicSchema>

export const ResultsNumberPublicSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Array(DataPointNumberPublicSchema)),
})

export type ResultsNumberPublic = Schema.Schema.Type<typeof ResultsNumberPublicSchema>

export const ProjectMetricResponsePublicSchema = Schema.Struct({
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  metric_type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  interval: Schema.optionalKey(Schema.Literals(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'])),
  results: Schema.optionalKey(Schema.Array(ResultsNumberPublicSchema)),
})

export type ProjectMetricResponsePublic = Schema.Schema.Type<
  typeof ProjectMetricResponsePublicSchema
>

export const BreakdownConfigPublicSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.Literals([
      'none',
      'tags',
      'metadata',
      'name',
      'error_info',
      'error_type',
      'model',
      'provider',
      'type',
      'guardrail_name',
    ]).annotate({
      description:
        'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
    }),
  ),
  metadata_key: Schema.optionalKey(Schema.String),
  sub_metric: Schema.optionalKey(Schema.String),
})

export type BreakdownConfigPublic = Schema.Schema.Type<typeof BreakdownConfigPublicSchema>

export const ProjectMetricRequestPublicSchema = Schema.Struct({
  metric_type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  interval: Schema.optionalKey(Schema.Literals(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'])),
  interval_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  interval_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  span_filters: Schema.optionalKey(Schema.Array(SpanFilterPublicSchema)),
  trace_filters: Schema.optionalKey(Schema.Array(TraceFilterPublicSchema)),
  thread_filters: Schema.optionalKey(Schema.Array(TraceThreadFilterPublicSchema)),
  breakdown: Schema.optionalKey(BreakdownConfigPublicSchema),
})

export type ProjectMetricRequestPublic = Schema.Schema.Type<typeof ProjectMetricRequestPublicSchema>

export const ProjectStatsSummaryItemSchema = Schema.Struct({
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  feedback_scores: Schema.optionalKey(Schema.Array(FeedbackScoreAverageSchema)),
  duration: Schema.optionalKey(PercentageValuesSchema),
  total_estimated_cost: Schema.optionalKey(Schema.Number),
  total_estimated_cost_sum: Schema.optionalKey(Schema.Number),
  usage: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number)),
  trace_count: Schema.optionalKey(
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
  thread_count: Schema.optionalKey(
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
  guardrails_failed_count: Schema.optionalKey(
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
  error_count: Schema.optionalKey(ErrorCountWithDeviationSchema),
})

export type ProjectStatsSummaryItem = Schema.Schema.Type<typeof ProjectStatsSummaryItemSchema>

export const ProjectStatsSummarySchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(ProjectStatsSummaryItemSchema)),
})

export type ProjectStatsSummary = Schema.Schema.Type<typeof ProjectStatsSummarySchema>

export const ErrorCountWithDeviationDetailedSchema = Schema.Struct({
  count: Schema.optionalKey(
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
  deviation: Schema.optionalKey(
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
  deviation_percentage: Schema.optionalKey(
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
}).annotate({ readOnly: true })

export type ErrorCountWithDeviationDetailed = Schema.Schema.Type<
  typeof ErrorCountWithDeviationDetailedSchema
>

export const FeedbackScoreAverageDetailedSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  value: Schema.Number,
}).annotate({ readOnly: true })

export type FeedbackScoreAverageDetailed = Schema.Schema.Type<
  typeof FeedbackScoreAverageDetailedSchema
>

export const PercentageValuesDetailedSchema = Schema.Struct({
  p50: Schema.optionalKey(Schema.Number),
  p90: Schema.optionalKey(Schema.Number),
  p99: Schema.optionalKey(Schema.Number),
}).annotate({ readOnly: true })

export type PercentageValuesDetailed = Schema.Schema.Type<typeof PercentageValuesDetailedSchema>

export const ProjectDetailedSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_trace_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScoreAverageDetailedSchema).annotate({ readOnly: true }),
  ),
  duration: Schema.optionalKey(PercentageValuesDetailedSchema),
  total_estimated_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  total_estimated_cost_sum: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  usage: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.annotate({ readOnly: true })).annotate({
      readOnly: true,
    }),
  ),
  trace_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  thread_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  guardrails_failed_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  error_count: Schema.optionalKey(ErrorCountWithDeviationDetailedSchema),
})

export type ProjectDetailed = Schema.Schema.Type<typeof ProjectDetailedSchema>

export const ErrorMessageDetailedSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ErrorMessageDetailed = Schema.Schema.Type<typeof ErrorMessageDetailedSchema>

export const ProjectRetrieveDetailedSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  includeStats: Schema.optionalKey(Schema.Boolean),
})

export type ProjectRetrieveDetailed = Schema.Schema.Type<typeof ProjectRetrieveDetailedSchema>

export const ProjectUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
})

export type ProjectUpdate = Schema.Schema.Type<typeof ProjectUpdateSchema>

export const PromptVersionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'version unique identifier, generated if absent',
    }),
  ),
  prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  commit: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)).annotate({
      description:
        'version short unique identifier, generated if absent. it must be 8 characters long',
    }),
  ),
  version_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'sequential version number in the format v<N>; null for masks',
      readOnly: true,
    }),
  ),
  template: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  metadata: Schema.optionalKey(JsonNodeSchema),
  type: Schema.optionalKey(Schema.Literals(['mustache', 'jinja2', 'python'])),
  version_type: Schema.optionalKey(
    Schema.Literals(['prompt_version', 'mask']).annotate({
      description: 'version type discriminator; defaults to prompt_version',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description: "Deprecated: use 'environments' instead",
      jsonSchemaDeprecated: true,
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  change_description: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).check(Schema.isUnique()),
  ),
  variables: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true }))
      .check(Schema.isUnique())
      .annotate({ readOnly: true }),
  ),
  template_structure: Schema.optionalKey(
    Schema.Literals(['text', 'chat']).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ readOnly: true })

export type PromptVersion = Schema.Schema.Type<typeof PromptVersionSchema>

export const PromptSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  template: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  metadata: Schema.optionalKey(JsonNodeSchema),
  change_description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['mustache', 'jinja2', 'python'])),
  template_structure: Schema.Literals(['text', 'chat'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('text')))
    .annotate({
      description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
    }),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  version_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  latest_version: Schema.optionalKey(PromptVersionSchema),
  requested_version: Schema.optionalKey(PromptVersionSchema),
})

export type Prompt = Schema.Schema.Type<typeof PromptSchema>

export const PromptWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  template: Schema.optionalKey(Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  metadata: Schema.optionalKey(JsonNodeWriteSchema),
  change_description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['mustache', 'jinja2', 'python'])),
  template_structure: Schema.Literals(['text', 'chat'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('text')))
    .annotate({
      description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
    }),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type PromptWrite = Schema.Schema.Type<typeof PromptWriteSchema>

export const JsonNodeDetailSchema = Schema.Struct({})

export type JsonNodeDetail = Schema.Schema.Type<typeof JsonNodeDetailSchema>

export const PromptVersionDetailSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'version unique identifier, generated if absent',
    }),
  ),
  prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  commit: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)).annotate({
      description:
        'version short unique identifier, generated if absent. it must be 8 characters long',
    }),
  ),
  version_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'sequential version number in the format v<N>; null for masks',
      readOnly: true,
    }),
  ),
  template: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  metadata: Schema.optionalKey(JsonNodeDetailSchema),
  type: Schema.optionalKey(Schema.Literals(['mustache', 'jinja2', 'python'])),
  version_type: Schema.optionalKey(
    Schema.Literals(['prompt_version', 'mask']).annotate({
      description: 'version type discriminator; defaults to prompt_version',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description: "Deprecated: use 'environments' instead",
      jsonSchemaDeprecated: true,
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  change_description: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).check(Schema.isUnique()),
  ),
  variables: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true }))
      .check(Schema.isUnique())
      .annotate({ readOnly: true }),
  ),
  template_structure: Schema.optionalKey(
    Schema.Literals(['text', 'chat']).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type PromptVersionDetail = Schema.Schema.Type<typeof PromptVersionDetailSchema>

export const ErrorMessageDetailSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ErrorMessageDetail = Schema.Schema.Type<typeof ErrorMessageDetailSchema>

export const CreatePromptVersionDetailSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  version: PromptVersionDetailSchema,
  template_structure: Schema.Literals(['text', 'chat'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('text')))
    .annotate({
      description:
        "Template structure for the prompt: 'text' or 'chat'. Note: This field is only used when creating a new prompt. If a prompt with the given name already exists, this field is ignored and the existing prompt's template structure is used. Template structure is immutable after prompt creation.",
    }),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'If provided, scopes the prompt to the specified project. Ignored when project_id is provided.',
    }),
  ),
})

export type CreatePromptVersionDetail = Schema.Schema.Type<typeof CreatePromptVersionDetailSchema>

export const PromptDetailSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  template_structure: Schema.Literals(['text', 'chat'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('text')))
    .annotate({
      description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
    }),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  version_count: Schema.optionalKey(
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
      .annotate({ readOnly: true }),
  ),
  latest_version: Schema.optionalKey(PromptVersionDetailSchema),
  requested_version: Schema.optionalKey(PromptVersionDetailSchema),
})

export type PromptDetail = Schema.Schema.Type<typeof PromptDetailSchema>

export const PromptVersionPublicSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'version unique identifier, generated if absent',
    }),
  ),
  prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  commit: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)).annotate({
      description:
        'version short unique identifier, generated if absent. it must be 8 characters long',
    }),
  ),
  version_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'sequential version number in the format v<N>; null for masks',
      readOnly: true,
    }),
  ),
  template: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  metadata: Schema.optionalKey(JsonNodePublicSchema),
  type: Schema.optionalKey(Schema.Literals(['mustache', 'jinja2', 'python'])),
  version_type: Schema.optionalKey(
    Schema.Literals(['prompt_version', 'mask']).annotate({
      description: 'version type discriminator; defaults to prompt_version',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description: "Deprecated: use 'environments' instead",
      jsonSchemaDeprecated: true,
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  change_description: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).check(Schema.isUnique()),
  ),
  template_structure: Schema.optionalKey(
    Schema.Literals(['text', 'chat']).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type PromptVersionPublic = Schema.Schema.Type<typeof PromptVersionPublicSchema>

export const PromptVersionPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(PromptVersionPublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type PromptVersionPagePublic = Schema.Schema.Type<typeof PromptVersionPagePublicSchema>

export const PromptVersionCommitsRequestPublicSchema = Schema.Struct({
  commits: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
})

export type PromptVersionCommitsRequestPublic = Schema.Schema.Type<
  typeof PromptVersionCommitsRequestPublicSchema
>

export const PromptVersionRetrieveDetailSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  commit: Schema.optionalKey(Schema.String),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'If provided, resolves to the version mapped to this environment for the prompt; mutually exclusive with commit and version_number',
    }),
  ),
  version_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/v\d+/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'If provided, resolves to the version with this sequential number (e.g. v3); mutually exclusive with commit and environment',
    }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description:
        'If provided, scopes the search to the specified project; prompts belonging to other projects are never matched, and an unknown project name returns 404. Legacy prompts that are not scoped to any project are still matched as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
    }),
  ),
})

export type PromptVersionRetrieveDetail = Schema.Schema.Type<
  typeof PromptVersionRetrieveDetailSchema
>

export const PromptVersionIdsRequestDetailSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
  ),
})

export type PromptVersionIdsRequestDetail = Schema.Schema.Type<
  typeof PromptVersionIdsRequestDetailSchema
>

export const PromptVersionEnvironmentUpdateSchema = Schema.Struct({
  environments: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ).check(Schema.isMinLength(0), Schema.isMaxLength(100), Schema.isUnique()),
}).annotate({
  description:
    'Replace the full set of environments assigned to a prompt version.\nThe provided set becomes the new complete set of environments for this version.\n- Non-empty set: assigns each environment to this version; if another version of the same prompt currently owns any of those environments, ownership is moved atomically.\n- Empty set: clears all environments from this version.\nAll environments must already exist in the workspace registry; unknown names return 404.\n',
})

export type PromptVersionEnvironmentUpdate = Schema.Schema.Type<
  typeof PromptVersionEnvironmentUpdateSchema
>

export const PromptUpdatableSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export type PromptUpdatable = Schema.Schema.Type<typeof PromptUpdatableSchema>

export const PromptVersionUpdateSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description:
          'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({
        description:
          'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
      }),
  ),
}).annotate({
  description:
    'Update to apply to prompt versions.\nNote: Prompt versions are immutable by design.\nOnly organizational properties (such as tags etc.) can be updated.\nCore properties like template, metadata etc. cannot be modified after creation.\n',
})

export type PromptVersionUpdate = Schema.Schema.Type<typeof PromptVersionUpdateSchema>

export const PromptVersionBatchUpdateSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'IDs of prompt versions to update',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
    .annotate({ description: 'IDs of prompt versions to update' }),
  update: PromptVersionUpdateSchema,
  merge_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Tag merge behavior:\n- true: Add new tags to existing tags (union)\n- false: Replace all existing tags with new tags (default behaviour if not provided)\n',
  }),
}).annotate({
  description:
    'Request to update one or more prompt versions.\nNote: Prompt versions are immutable by design - only organizational properties (such as tags etc.) can be updated.\n',
})

export type PromptVersionBatchUpdate = Schema.Schema.Type<typeof PromptVersionBatchUpdateSchema>

export const RecentActivityItemPublicSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'trace_daily',
      'experiment',
      'dataset_version',
      'test_suite_version',
      'alert_event',
      'optimization',
      'prompt_version',
    ]),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  resource_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_by: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type RecentActivityItemPublic = Schema.Schema.Type<typeof RecentActivityItemPublicSchema>

export const RecentActivityPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(RecentActivityItemPublicSchema)),
})

export type RecentActivityPagePublic = Schema.Schema.Type<typeof RecentActivityPagePublicSchema>

export const ReportFailureSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  type: Schema.Literal('agent_insights'),
  project_id: Schema.String.check(Schema.isUUID()),
  reason: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  detail: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type ReportFailure = Schema.Schema.Type<typeof ReportFailureSchema>

export const ReportFailurePageSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(ReportFailureSchema)),
})

export type ReportFailurePage = Schema.Schema.Type<typeof ReportFailurePageSchema>

export const ReportCompleteRequestSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['pending', 'completed', 'failed']),
  session_id: Schema.optionalKey(Schema.String),
  recommended_actions: Schema.optionalKey(JsonNodeSchema),
  failure_reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
    }),
  ),
})

export type ReportCompleteRequest = Schema.Schema.Type<typeof ReportCompleteRequestSchema>

export const GenerateReportResponseSchema = Schema.Struct({
  reportId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Response for report generation trigger' })

export type GenerateReportResponse = Schema.Schema.Type<typeof GenerateReportResponseSchema>

export const ReportPreferenceSchema = Schema.Struct({
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
  schedule_time: Schema.optionalKey(Schema.String.check(Schema.isPattern(/\d{2}:\d{2}:\d{2}/))),
  custom_prompt: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type ReportPreference = Schema.Schema.Type<typeof ReportPreferenceSchema>

export const OllieReportSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  session_id: Schema.optionalKey(Schema.String),
  content: Schema.optionalKey(Schema.String),
  recommended_actions: Schema.optionalKey(JsonNodeSchema),
  status: Schema.optionalKey(Schema.Literals(['pending', 'completed', 'failed'])),
  failure_reason: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type OllieReport = Schema.Schema.Type<typeof OllieReportSchema>

export const OllieReportPageSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(OllieReportSchema)),
})

export type OllieReportPage = Schema.Schema.Type<typeof OllieReportPageSchema>

export const RetentionRulePublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  workspace_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  level: Schema.optionalKey(
    Schema.Literals(['organization', 'workspace', 'project']).annotate({
      description: 'Computed from projectId and organizationLevel',
      readOnly: true,
    }),
  ),
  retention: Schema.Literals(['short_14d', 'base_60d', 'extended_400d', 'unlimited']),
  apply_to_past: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  catch_up_cursor: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Current position of historical data cleanup',
      readOnly: true,
    }),
  ),
  catch_up_done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether historical catch-up is complete',
      readOnly: true,
    }),
  ),
})

export type RetentionRulePublic = Schema.Schema.Type<typeof RetentionRulePublicSchema>

export const RetentionRuleWriteSchema = Schema.Struct({
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  organization_level: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set to true to create an organization-level rule',
      writeOnly: true,
    }),
  ),
  retention: Schema.Literals(['short_14d', 'base_60d', 'extended_400d', 'unlimited']),
  apply_to_past: Schema.optionalKey(Schema.Boolean),
})

export type RetentionRuleWrite = Schema.Schema.Type<typeof RetentionRuleWriteSchema>

export const RetentionRulePagePublicSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(RetentionRulePublicSchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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

export type RetentionRulePagePublic = Schema.Schema.Type<typeof RetentionRulePagePublicSchema>

export const ServiceTogglesConfigSchema = Schema.Struct({
  pythonEvaluatorEnabled: Schema.Boolean,
  traceThreadPythonEvaluatorEnabled: Schema.Boolean,
  spanLlmAsJudgeEnabled: Schema.Boolean,
  spanUserDefinedMetricPythonEnabled: Schema.Boolean,
  guardrailsEnabled: Schema.Boolean,
  guardrailsValidationsEnabled: Schema.Boolean,
  guardrailsTrainingEnabled: Schema.Boolean,
  opikAIEnabled: Schema.Boolean,
  alertsEnabled: Schema.Boolean,
  welcomeWizardEnabled: Schema.Boolean,
  exportEnabled: Schema.Boolean,
  costIntelligenceEnabled: Schema.Boolean,
  modelPricesEnabled: Schema.Boolean,
  datasetVersioningEnabled: Schema.Boolean,
  datasetExportEnabled: Schema.Boolean,
  demoDataEnabled: Schema.Boolean,
  openaiProviderEnabled: Schema.Boolean,
  anthropicProviderEnabled: Schema.Boolean,
  geminiProviderEnabled: Schema.Boolean,
  openrouterProviderEnabled: Schema.Boolean,
  vertexaiProviderEnabled: Schema.Boolean,
  bedrockProviderEnabled: Schema.Boolean,
  customllmProviderEnabled: Schema.Boolean,
  ollamaProviderEnabled: Schema.Boolean,
  ollieEnabled: Schema.Boolean,
  agentInsightsEnabled: Schema.Boolean,
  agentInsightsGuidanceEnabled: Schema.Boolean,
  projectHomepageEnabled: Schema.Boolean,
  annotationQueueAutomationEnabled: Schema.Boolean,
  eventBridgeAlertsEnabled: Schema.Boolean,
  defaultPageSize: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  customChartsEnabledForWorkspace: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  topicsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
})

export type ServiceTogglesConfig = Schema.Schema.Type<typeof ServiceTogglesConfigSchema>

export const SpanUpdateSchema = Schema.Struct({
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null and project_id not specified, Default Project is assumed' }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If null and project_name not specified, Default Project is assumed',
    }),
  ),
  trace_id: Schema.String.check(Schema.isUUID()),
  parent_span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringSchema),
  output: Schema.optionalKey(JsonListStringSchema),
  metadata: Schema.optionalKey(JsonListStringSchema),
  model: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags' }),
  ),
  tags_to_add: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags to add' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags to add' }),
  ),
  tags_to_remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags to remove' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags to remove' }),
  ),
  usage: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32()))),
  total_estimated_cost: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  error_info: Schema.optionalKey(ErrorInfoSchema),
  ttft: Schema.optionalKey(Schema.Number),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type SpanUpdate = Schema.Schema.Type<typeof SpanUpdateSchema>

export const SpanBatchUpdateSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'List of span IDs to update (max 1000)',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
    .annotate({ description: 'List of span IDs to update (max 1000)' }),
  update: SpanUpdateSchema,
  merge_tags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, merge tags with existing tags instead of replacing them. Default: false',
    }),
  ),
}).annotate({ description: 'Request to batch update multiple spans' })

export type SpanBatchUpdate = Schema.Schema.Type<typeof SpanBatchUpdateSchema>

export const SpanWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  parent_span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringWriteSchema),
  output: Schema.optionalKey(JsonListStringWriteSchema),
  metadata: Schema.optionalKey(JsonListStringWriteSchema),
  model: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  usage: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32()))),
  error_info: Schema.optionalKey(ErrorInfoWriteSchema),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  total_estimated_cost: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  total_estimated_cost_version: Schema.optionalKey(Schema.String),
  ttft: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to first token in milliseconds' }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type SpanWrite = Schema.Schema.Type<typeof SpanWriteSchema>

export const SpanBatchSchema = Schema.Struct({
  spans: Schema.Array(SpanSchema).check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
})

export type SpanBatch = Schema.Schema.Type<typeof SpanBatchSchema>

export const SpanBatchWriteSchema = Schema.Struct({
  spans: Schema.Array(SpanWriteSchema).check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
})

export type SpanBatchWrite = Schema.Schema.Type<typeof SpanBatchWriteSchema>

export const DeleteFeedbackScoreSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  author: Schema.optionalKey(Schema.String),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type DeleteFeedbackScore = Schema.Schema.Type<typeof DeleteFeedbackScoreSchema>

export const ValueEntryPublicSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number),
  reason: Schema.optionalKey(Schema.String),
  category_name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.Literals(['ui', 'sdk', 'online_scoring'])),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  span_type: Schema.optionalKey(Schema.String),
  span_id: Schema.optionalKey(Schema.String),
  source_queue_id: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.String),
}).annotate({ readOnly: true })

export type ValueEntryPublic = Schema.Schema.Type<typeof ValueEntryPublicSchema>

export const FeedbackScorePublicSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  category_name: Schema.optionalKey(Schema.String),
  value: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-1000000000),
    Schema.isLessThanOrEqualTo(1000000000),
  ),
  reason: Schema.optionalKey(Schema.String),
  source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  value_by_author: Schema.optionalKey(
    Schema.Record(Schema.String, ValueEntryPublicSchema).annotate({ readOnly: true }),
  ),
}).annotate({
  description: 'Aggregated feedback scores from all spans in this trace, averaged by score name',
  readOnly: true,
})

export type FeedbackScorePublic = Schema.Schema.Type<typeof FeedbackScorePublicSchema>

export const SpanPublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  parent_span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringPublicSchema),
  output: Schema.optionalKey(JsonListStringPublicSchema),
  metadata: Schema.optionalKey(JsonListStringPublicSchema),
  model: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  usage: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32()))),
  error_info: Schema.optionalKey(ErrorInfoPublicSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScorePublicSchema).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.Array(CommentPublicSchema).annotate({ readOnly: true })),
  total_estimated_cost: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  total_estimated_cost_version: Schema.optionalKey(Schema.String),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      readOnly: true,
    }),
  ),
  ttft: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to first token in milliseconds' }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type SpanPublic = Schema.Schema.Type<typeof SpanPublicSchema>

export const SpanPagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(SpanPublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type SpanPagePublic = Schema.Schema.Type<typeof SpanPagePublicSchema>

export const FeedbackScoreBatchItemSchema = Schema.Struct({
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  category_name: Schema.optionalKey(Schema.String),
  value: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-1000000000),
    Schema.isLessThanOrEqualTo(1000000000),
  ),
  reason: Schema.optionalKey(Schema.String),
  source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
  author: Schema.optionalKey(Schema.String),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.String.check(Schema.isUUID()),
})

export type FeedbackScoreBatchItem = Schema.Schema.Type<typeof FeedbackScoreBatchItemSchema>

export const FeedbackScoreBatchSchema = Schema.Struct({
  scores: Schema.Array(FeedbackScoreBatchItemSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
  ),
})

export type FeedbackScoreBatch = Schema.Schema.Type<typeof FeedbackScoreBatchSchema>

export const SpanSearchStreamRequestPublicSchema = Schema.Struct({
  trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
  filters: Schema.optionalKey(Schema.Array(SpanFilterPublicSchema)),
  limit: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
    .annotate({ description: 'Max number of spans to be streamed' }),
  last_retrieved_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Truncate image included in either input, output or metadata',
  }),
  exclude: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]).annotate({ description: 'Fields to exclude from the response' }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'Fields to exclude from the response' }),
  ),
  from_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Filter spans created from this time (ISO-8601 format).' }),
  ),
  to_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
    }),
  ),
})

export type SpanSearchStreamRequestPublic = Schema.Schema.Type<
  typeof SpanSearchStreamRequestPublicSchema
>

export const ExistenceResponseSchema = Schema.Struct({
  exists: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the project has at least one matching entity for the given scope',
    }),
  ),
})

export type ExistenceResponse = Schema.Schema.Type<typeof ExistenceResponseSchema>

export const AttemptSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['running', 'failed']).annotate({
      description: 'running: the run started and has not ended. failed: it ended without saving',
    }),
  ),
}).annotate({
  description:
    "collecting only: the project's newest run when it is running or failed; omitted when it saved or there is none. The runbook's 'Reading topics' section tells the collecting cases apart",
})

export type Attempt = Schema.Schema.Type<typeof AttemptSchema>

export const DayCountSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'A UTC date' }),
  ),
  count: Schema.optionalKey(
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
      .annotate({ description: 'Traces created on the day' }),
  ),
}).annotate({ description: 'One entry per day of the window, oldest first, today last' })

export type DayCount = Schema.Schema.Type<typeof DayCountSchema>

export const OtherStatsSchema = Schema.Struct({
  series: Schema.optionalKey(
    Schema.Array(DayCountSchema).annotate({
      description: 'One entry per day of the window, oldest first, today last',
    }),
  ),
}).annotate({
  description:
    "ready only: the traces per day with no topic, or with a topic that is no longer live. Add it to the topics' series for the project's total per day",
})

export type OtherStats = Schema.Schema.Type<typeof OtherStatsSchema>

export const TopicStatsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The topic id, the value the traces filter uses',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The topic's name" })),
  definition: Schema.optionalKey(
    Schema.String.annotate({ description: "What the topic's traces are about" }),
  ),
  born: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "The UTC date the topic was made: for a discovery run's topics, the day the run started",
    }),
  ),
  is_new: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Born after the project's discovery run, in the last 7 days",
    }),
  ),
  count: Schema.optionalKey(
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
      .annotate({ description: 'Traces of the topic in the window' }),
  ),
  share: Schema.optionalKey(
    Schema.Number.annotate({ description: 'count / total_traces, from 0 to 1, not rounded' }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '1-based: topics by count, most first, then the earlier born, then the id',
    }),
  ),
  series: Schema.optionalKey(
    Schema.Array(DayCountSchema).annotate({
      description: 'One entry per day of the window, oldest first, today last',
    }),
  ),
}).annotate({ description: 'The live topics in rank order; empty unless ready' })

export type TopicStats = Schema.Schema.Type<typeof TopicStatsSchema>

export const ProjectTopicsSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['disabled', 'collecting', 'ready', 'too_large']).annotate({
      description:
        'disabled: the workspace is not opted in to topics. collecting: the project has no topics yet. ready: topics with counts. too_large: the project has too many traces in the window to count; a retry answers the same',
    }),
  ),
  today: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: "The UTC date of the request, the window's last day" }),
  ),
  window_from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: "The window's first UTC day, inclusive" }),
  ),
  last_run_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "When the project's last saved run (a discovery run or a nightly update) finished; omitted before the first one",
    }),
  ),
  attempt: Schema.optionalKey(AttemptSchema),
  vectors_in_window: Schema.optionalKey(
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
      .annotate({ description: 'collecting only: traces with a vector in the window' }),
  ),
  min_vectors: Schema.optionalKey(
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
      .annotate({ description: 'collecting only: traces with a vector the discovery run needs' }),
  ),
  total_traces: Schema.optionalKey(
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
      .annotate({ description: 'ready only: traces with a topic in the window, Other included' }),
  ),
  labelled_from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'ready only: the first day in the window with a labelled trace; earlier days are 0 because nothing was labelled. Omitted when the window has none',
    }),
  ),
  topics: Schema.optionalKey(
    Schema.Array(TopicStatsSchema).annotate({
      description: 'The live topics in rank order; empty unless ready',
    }),
  ),
  other: Schema.optionalKey(OtherStatsSchema),
})

export type ProjectTopics = Schema.Schema.Type<typeof ProjectTopicsSchema>

export const TraceUpdateSchema = Schema.Struct({
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null and project_id not specified, Default Project is assumed' }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If null and project_name not specified, Default Project is assumed',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringSchema),
  output: Schema.optionalKey(JsonListStringSchema),
  metadata: Schema.optionalKey(JsonListStringSchema),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags' }),
  ),
  tags_to_add: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags to add' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags to add' }),
  ),
  tags_to_remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Tags to remove' }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
      .annotate({ description: 'Tags to remove' }),
  ),
  error_info: Schema.optionalKey(ErrorInfoSchema),
  thread_id: Schema.optionalKey(Schema.String),
  ttft: Schema.optionalKey(Schema.Number),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type TraceUpdate = Schema.Schema.Type<typeof TraceUpdateSchema>

export const TraceBatchUpdateSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'List of trace IDs to update (max 1000)',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
    .annotate({ description: 'List of trace IDs to update (max 1000)' }),
  update: TraceUpdateSchema,
  merge_tags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, merge tags with existing tags instead of replacing them. Default: false',
    }),
  ),
}).annotate({ description: 'Request to batch update multiple traces' })

export type TraceBatchUpdate = Schema.Schema.Type<typeof TraceBatchUpdateSchema>

export const TraceThreadUpdateSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
  tags_to_add: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
  tags_to_remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
})

export type TraceThreadUpdate = Schema.Schema.Type<typeof TraceThreadUpdateSchema>

export const TraceThreadBatchUpdateSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'List of thread model IDs to update (max 1000)',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
    .annotate({ description: 'List of thread model IDs to update (max 1000)' }),
  update: TraceThreadUpdateSchema,
  merge_tags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, merge tags with existing tags instead of replacing them. Default: false',
    }),
  ),
}).annotate({ description: 'Request to batch update multiple trace threads' })

export type TraceThreadBatchUpdate = Schema.Schema.Type<typeof TraceThreadBatchUpdateSchema>

export const TraceThreadBatchIdentifierSchema = Schema.Struct({
  project_name: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  thread_id: Schema.optionalKey(Schema.String),
  thread_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique()),
  ),
})

export type TraceThreadBatchIdentifier = Schema.Schema.Type<typeof TraceThreadBatchIdentifierSchema>

export const TraceWriteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  name: Schema.optionalKey(Schema.String),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringWriteSchema),
  output: Schema.optionalKey(JsonListStringWriteSchema),
  metadata: Schema.optionalKey(JsonListStringWriteSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  error_info: Schema.optionalKey(ErrorInfoWriteSchema),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ttft: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to first token in milliseconds' }),
  ),
  thread_id: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type TraceWrite = Schema.Schema.Type<typeof TraceWriteSchema>

export const TraceBatchSchema = Schema.Struct({
  traces: Schema.Array(TraceSchema).check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
})

export type TraceBatch = Schema.Schema.Type<typeof TraceBatchSchema>

export const TraceBatchWriteSchema = Schema.Struct({
  traces: Schema.Array(TraceWriteSchema).check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
})

export type TraceBatchWrite = Schema.Schema.Type<typeof TraceBatchWriteSchema>

export const DeleteThreadFeedbackScoresSchema = Schema.Struct({
  project_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  thread_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  names: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique()),
  author: Schema.optionalKey(Schema.String),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type DeleteThreadFeedbackScores = Schema.Schema.Type<typeof DeleteThreadFeedbackScoresSchema>

export const DeleteTraceThreadsSchema = Schema.Struct({
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, project_id must be provided' }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If null, project_name must be provided',
    }),
  ),
  thread_ids: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
})

export type DeleteTraceThreads = Schema.Schema.Type<typeof DeleteTraceThreadsSchema>

export const BatchDeleteByProjectSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Ids of the traces to delete' }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
    .annotate({ description: 'Ids of the traces to delete' }),
  project_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional. Scopes the deletion to this project. When omitted, each trace's owning project is resolved automatically and the trace is deleted under its full key, so a trace can be deleted without knowing its project.",
    }),
  ),
})

export type BatchDeleteByProject = Schema.Schema.Type<typeof BatchDeleteByProjectSchema>

export const AnnotationQueueReferencePublicSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Annotation queue ID' }),
  name: Schema.String.annotate({ description: 'Annotation queue name' }),
}).annotate({ description: 'Annotation queue reference with ID and name', readOnly: true })

export type AnnotationQueueReferencePublic = Schema.Schema.Type<
  typeof AnnotationQueueReferencePublicSchema
>

export const CheckPublicSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  ),
  result: Schema.optionalKey(Schema.Literals(['passed', 'failed'])),
})

export type CheckPublic = Schema.Schema.Type<typeof CheckPublicSchema>

export const ExperimentItemReferencePublicSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Experiment ID' }),
  name: Schema.String.annotate({ description: 'Experiment name' }),
  dataset_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Dataset ID' }),
  dataset_item_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Dataset Item ID',
  }),
}).annotate({
  description: 'Experiment reference with ID, name, dataset ID, and dataset item ID',
  readOnly: true,
})

export type ExperimentItemReferencePublic = Schema.Schema.Type<
  typeof ExperimentItemReferencePublicSchema
>

export const GuardrailsValidationPublicSchema = Schema.Struct({
  span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  checks: Schema.optionalKey(Schema.Array(CheckPublicSchema)),
}).annotate({ readOnly: true })

export type GuardrailsValidationPublic = Schema.Schema.Type<typeof GuardrailsValidationPublicSchema>

export const TracePublicSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: Schema.optionalKey(JsonListStringPublicSchema),
  output: Schema.optionalKey(JsonListStringPublicSchema),
  metadata: Schema.optionalKey(JsonListStringPublicSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  error_info: Schema.optionalKey(ErrorInfoPublicSchema),
  usage: Schema.optionalKey(
    Schema.Record(
      Schema.String,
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
        .annotate({ readOnly: true }),
    ).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScorePublicSchema).annotate({ readOnly: true }),
  ),
  span_feedback_scores: Schema.optionalKey(
    Schema.Array(FeedbackScorePublicSchema).annotate({
      description:
        'Aggregated feedback scores from all spans in this trace, averaged by score name',
      readOnly: true,
    }),
  ),
  comments: Schema.optionalKey(Schema.Array(CommentPublicSchema).annotate({ readOnly: true })),
  guardrails_validations: Schema.optionalKey(
    Schema.Array(GuardrailsValidationPublicSchema).annotate({ readOnly: true }),
  ),
  total_estimated_cost: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  span_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      readOnly: true,
    }),
  ),
  ttft: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to first token in milliseconds' }),
  ),
  thread_id: Schema.optionalKey(Schema.String),
  visibility_mode: Schema.optionalKey(
    Schema.Literals(['default', 'hidden']).annotate({ readOnly: true }),
  ),
  llm_span_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
  ),
  has_tool_spans: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  providers: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'List of unique provider names from all spans in this trace, sorted alphabetically',
        readOnly: true,
      }),
    ).annotate({
      description:
        'List of unique provider names from all spans in this trace, sorted alphabetically',
      readOnly: true,
    }),
  ),
  experiment: Schema.optionalKey(ExperimentItemReferencePublicSchema),
  annotation_queues: Schema.optionalKey(
    Schema.Array(AnnotationQueueReferencePublicSchema).annotate({
      description: 'Annotation queues this trace is currently an item of',
      readOnly: true,
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
  ),
  environment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type TracePublic = Schema.Schema.Type<typeof TracePublicSchema>

export const TraceThreadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  thread_model_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duration: Schema.optionalKey(Schema.Number),
  first_message: Schema.optionalKey(JsonListStringSchema),
  last_message: Schema.optionalKey(JsonListStringSchema),
  feedback_scores: Schema.optionalKey(Schema.Array(FeedbackScoreSchema)),
  status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
  number_of_messages: Schema.optionalKey(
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
  total_estimated_cost: Schema.optionalKey(Schema.Number),
  usage: Schema.optionalKey(
    Schema.Record(
      Schema.String,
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
  comments: Schema.optionalKey(Schema.Array(CommentSchema)),
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  annotation_queues: Schema.optionalKey(
    Schema.Array(AnnotationQueueReferenceSchema).annotate({
      description: 'Annotation queues this thread is currently an item of',
      readOnly: true,
    }),
  ),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated_by: Schema.optionalKey(Schema.String),
  created_by: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  environment: Schema.optionalKey(Schema.String),
})

export type TraceThread = Schema.Schema.Type<typeof TraceThreadSchema>

export const TraceThreadIdentifierSchema = Schema.Struct({
  project_name: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  thread_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  truncate: Schema.optionalKey(Schema.Boolean),
})

export type TraceThreadIdentifier = Schema.Schema.Type<typeof TraceThreadIdentifierSchema>

export const TraceThreadPageSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(TraceThreadSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type TraceThreadPage = Schema.Schema.Type<typeof TraceThreadPageSchema>

export const TracePagePublicSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(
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
  content: Schema.optionalKey(Schema.Array(TracePublicSchema)),
  sortableBy: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type TracePagePublic = Schema.Schema.Type<typeof TracePagePublicSchema>

export const FeedbackScoreBatchItemThreadSchema = Schema.Struct({
  project_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'If null, the default project is used' }),
  ),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  category_name: Schema.optionalKey(Schema.String),
  value: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-1000000000),
    Schema.isLessThanOrEqualTo(1000000000),
  ),
  reason: Schema.optionalKey(Schema.String),
  source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
  author: Schema.optionalKey(Schema.String),
  source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  thread_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type FeedbackScoreBatchItemThread = Schema.Schema.Type<
  typeof FeedbackScoreBatchItemThreadSchema
>

export const FeedbackScoreBatchThreadSchema = Schema.Struct({
  scores: Schema.Array(FeedbackScoreBatchItemThreadSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1000),
  ),
})

export type FeedbackScoreBatchThread = Schema.Schema.Type<typeof FeedbackScoreBatchThreadSchema>

export const TraceThreadSearchStreamRequestSchema = Schema.Struct({
  project_name: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  filters: Schema.optionalKey(Schema.Array(TraceThreadFilterSchema)),
  last_retrieved_thread_model_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  limit: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
    .annotate({ description: 'Max number of trace thread to be streamed' }),
  truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Truncate input, output and metadata to slim payloads',
  }),
  strip_attachments: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
  }),
  from_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Filter trace threads created from this time (ISO-8601 format).' }),
  ),
  to_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
    }),
  ),
})

export type TraceThreadSearchStreamRequest = Schema.Schema.Type<
  typeof TraceThreadSearchStreamRequestSchema
>

export const TraceSearchStreamRequestPublicSchema = Schema.Struct({
  project_name: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  filters: Schema.optionalKey(Schema.Array(TraceFilterPublicSchema)),
  last_retrieved_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  limit: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
    .annotate({ description: 'Max number of traces to be streamed' }),
  truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Truncate input, output and metadata to slim payloads',
  }),
  strip_attachments: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
  }),
  exclude: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]).annotate({ description: 'Fields to exclude from the response' }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'Fields to exclude from the response' }),
  ),
  from_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Filter traces created from this time (ISO-8601 format).' }),
  ),
  to_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
    }),
  ),
})

export type TraceSearchStreamRequestPublic = Schema.Schema.Type<
  typeof TraceSearchStreamRequestPublicSchema
>

export const ViewInputSchema = Schema.Struct({
  kind: Schema.Literal('query').annotate({ description: 'Source type' }),
  query_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({ description: 'The saved query to run' }),
  columns: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          'The columns the author saw when it ran the query, name to type. Informational',
      }),
    ).annotate({
      description: 'The columns the author saw when it ran the query, name to type. Informational',
    }),
  ),
}).annotate({
  description:
    'A data source of a view; the host resolves it and passes the result under the input name',
})

export type ViewInput = Schema.Schema.Type<typeof ViewInputSchema>

export const ViewVersionSchema = Schema.Struct({
  view_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  author: Schema.optionalKey(Schema.Literals(['user', 'ollie', 'agent'])),
  summary: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literal('html')),
  engine_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'HTML contract version the view was written against',
    }),
  ),
  inputs: Schema.optionalKey(Schema.Record(Schema.String, ViewInputSchema)),
  libraries: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Libraries the host loads before the view runs; omitted when it uses none',
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description: 'Libraries the host loads before the view runs; omitted when it uses none',
      }),
  ),
  html: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String),
}).annotate({ description: 'An immutable version of a view' })

export type ViewVersion = Schema.Schema.Type<typeof ViewVersionSchema>

export const ViewSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  area: Schema.optionalKey(Schema.Literal('widget')),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  current_version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String),
  last_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated_by: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(ViewVersionSchema),
}).annotate({ description: 'A generated view and the version that renders' })

export type View = Schema.Schema.Type<typeof ViewSchema>

export const ViewCreateSchema = Schema.Struct({
  area: Schema.Literal('widget').annotate({
    description: 'The content area the view is written for; fixed after creation',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  summary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'What the first version shows, one line' }),
  ),
  author: Schema.optionalKey(
    Schema.Literals(['user', 'ollie', 'agent']).annotate({
      description: 'Who produced the version: user (default), ollie or agent. Informational only',
    }),
  ),
  type: Schema.Literal('html').annotate({ description: 'View type' }),
  engine_version: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'HTML contract version the view was written against',
  }),
  libraries: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-z][a-z0-9-]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'Libraries the host loads before the view runs; none when omitted',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(10), Schema.isUnique())
      .annotate({
        description: 'Libraries the host loads before the view runs; none when omitted',
      }),
  ),
  inputs: Schema.Record(Schema.String, ViewInputSchema).annotate({
    description:
      'Input name to data source, one or several; the view receives one data object with a key per input',
  }),
  html: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000000, {
      expected: 'a string of at most 1000000 characters',
    }),
  ).annotate({ description: 'The view: HTML, CSS and script rendered in a sandboxed iframe' }),
})

export type ViewCreate = Schema.Schema.Type<typeof ViewCreateSchema>

export const ViewVersionCreateSchema = Schema.Struct({
  summary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'What changed, one line' }),
  ),
  author: Schema.optionalKey(
    Schema.Literals(['user', 'ollie', 'agent']).annotate({
      description: 'Who produced the version: user (default), ollie or agent. Informational only',
    }),
  ),
  type: Schema.Literal('html').annotate({ description: 'View type' }),
  engine_version: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'HTML contract version the view was written against',
  }),
  libraries: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-z][a-z0-9-]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'Libraries the host loads before the view runs; none when omitted',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(10), Schema.isUnique())
      .annotate({
        description: 'Libraries the host loads before the view runs; none when omitted',
      }),
  ),
  inputs: Schema.Record(Schema.String, ViewInputSchema).annotate({
    description:
      'Input name to data source, one or several; the view receives one data object with a key per input',
  }),
  html: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000000, {
      expected: 'a string of at most 1000000 characters',
    }),
  ).annotate({ description: 'The view: HTML, CSS and script rendered in a sandboxed iframe' }),
})

export type ViewVersionCreate = Schema.Schema.Type<typeof ViewVersionCreateSchema>

export const ViewVersionSummarySchema = Schema.Struct({
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  author: Schema.optionalKey(Schema.Literals(['user', 'ollie', 'agent'])),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'Change summary; omitted when the author gave none' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A version of a view without its HTML' })

export type ViewVersionSummary = Schema.Schema.Type<typeof ViewVersionSummarySchema>

export const ViewVersionPageSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(ViewVersionSummarySchema)),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of versions in this page',
    }),
  ),
  total: Schema.optionalKey(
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
}).annotate({ description: "A page of a view's versions, newest first" })

export type ViewVersionPage = Schema.Schema.Type<typeof ViewVersionPageSchema>

export const ViewCurrentVersionSchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'An existing version number of the view, starting at 1',
  }),
}).annotate({ description: 'The version to make current' })

export type ViewCurrentVersion = Schema.Schema.Type<typeof ViewCurrentVersionSchema>

export const ViewUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'Omit to keep the description; an empty or blank string clears it' }),
  ),
})

export type ViewUpdate = Schema.Schema.Type<typeof ViewUpdateSchema>

export const WelcomeWizardTrackingSchema = Schema.Struct({
  completed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the welcome wizard has been completed' }),
  ),
})

export type WelcomeWizardTracking = Schema.Schema.Type<typeof WelcomeWizardTrackingSchema>

export const WelcomeWizardSubmissionSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Optional user role' }),
  ),
  integrations: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List of integrations the user selected' }),
    ).annotate({ description: 'List of integrations the user selected' }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Optional user email' }),
  ),
  join_beta_program: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user wants to join beta programs' }),
  ),
})

export type WelcomeWizardSubmission = Schema.Schema.Type<typeof WelcomeWizardSubmissionSchema>

export const PermissionSchema = Schema.Struct({
  permissionName: Schema.optionalKey(Schema.String),
  permissionValue: Schema.optionalKey(Schema.String),
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const WorkspaceUserPermissionsSchema = Schema.Struct({
  userName: Schema.optionalKey(Schema.String),
  workspaceName: Schema.optionalKey(Schema.String),
  permissions: Schema.optionalKey(Schema.Array(PermissionSchema)),
})

export type WorkspaceUserPermissions = Schema.Schema.Type<typeof WorkspaceUserPermissionsSchema>

export const WorkspaceMetricsSummaryRequestSchema = Schema.Struct({
  project_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
  interval_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  interval_end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_before_end: Schema.optionalKey(Schema.Boolean),
})

export type WorkspaceMetricsSummaryRequest = Schema.Schema.Type<
  typeof WorkspaceMetricsSummaryRequestSchema
>

export const DataPointDoubleSchema = Schema.Struct({
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  value: Schema.optionalKey(Schema.Number),
})

export type DataPointDouble = Schema.Schema.Type<typeof DataPointDoubleSchema>

export const WorkspaceMetricResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(ResultSchema)),
})

export type WorkspaceMetricResponse = Schema.Schema.Type<typeof WorkspaceMetricResponseSchema>

export const WorkspaceMetricRequestSchema = Schema.Struct({
  project_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
  name: Schema.optionalKey(Schema.String),
  interval_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  interval_end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_before_end: Schema.optionalKey(Schema.Boolean),
})

export type WorkspaceMetricRequest = Schema.Schema.Type<typeof WorkspaceMetricRequestSchema>

export const WorkspaceConfigurationSchema = Schema.Struct({
  timeout_to_mark_thread_as_inactive: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Duration in ISO-8601 format (e.g., PT30M for 30 minutes, PT2H for 2 hours, P1D for 1 day). Minimum precision supported is seconds, please use a duration with seconds precision or higher. Also, the max duration allowed is 7 days.',
    }),
  ),
  truncation_on_tables: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable or disable data truncation in table views. When disabled, the frontend will limit pagination to prevent performance issues. Default: true (truncation enabled).',
      jsonSchemaExamples: [true],
    }),
  ),
  color_map: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
      }),
    ).annotate({
      description:
        'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
    }),
  ),
})

export type WorkspaceConfiguration = Schema.Schema.Type<typeof WorkspaceConfigurationSchema>

export const BreakdownConfigSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.Literals([
      'none',
      'tags',
      'metadata',
      'name',
      'error_info',
      'error_type',
      'model',
      'provider',
      'type',
      'guardrail_name',
    ]).annotate({
      description:
        'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
    }),
  ),
  metadata_key: Schema.optionalKey(Schema.String),
  sub_metric: Schema.optionalKey(Schema.String),
})

export type BreakdownConfig = Schema.Schema.Type<typeof BreakdownConfigSchema>

export const WorkspaceSpanMetricRequestSchema = Schema.Struct({
  project_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
  metric_type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  interval: Schema.optionalKey(Schema.Literals(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'])),
  breakdown: Schema.optionalKey(BreakdownConfigSchema),
  filters: Schema.optionalKey(Schema.Array(SpanFilterSchema)),
  interval_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  interval_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  start_before_end: Schema.optionalKey(Schema.Boolean),
})

export type WorkspaceSpanMetricRequest = Schema.Schema.Type<typeof WorkspaceSpanMetricRequestSchema>

export const WorkspaceTokenUsageNamesRequestSchema = Schema.Struct({
  project_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
})

export type WorkspaceTokenUsageNamesRequest = Schema.Schema.Type<
  typeof WorkspaceTokenUsageNamesRequestSchema
>

export const WorkspaceMetricsSummaryResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(ResultSchema)),
})

export type WorkspaceMetricsSummaryResponse = Schema.Schema.Type<
  typeof WorkspaceMetricsSummaryResponseSchema
>

export const getOauthAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      redirect_uri: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      response_type: Schema.optionalKey(Schema.String),
      code_challenge: Schema.optionalKey(Schema.String),
      code_challenge_method: Schema.optionalKey(Schema.String),
      resource: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postOauthAuthorizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConsentRequestSchema),
  response: Schema.toStandardSchemaV1(ConsentResponseSchema),
})

export const getOauthAuthorizeContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      redirect_uri: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthorizeContextSchema),
})

export const postOauthRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClientRegistrationRequestSchema),
  response: Schema.toStandardSchemaV1(ClientRegistrationResponseSchema),
})

export const postOauthRevokeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postOauthTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      code_verifier: Schema.optionalKey(Schema.String),
      refresh_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenResponseSchema),
})

export const getWellKnownOauthAuthorizationServerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AuthorizationServerMetadataSchema),
})

export const postOpikAuthOauthHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ValidatedTokenSchema),
})

export const postV1InternalAgentInsightsEnrollmentHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const postV1InternalAnalyticsQueriesProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsQueryRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema),
})

export const postV1InternalAnalyticsQueriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScopedAnalyticsQueryRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema),
})

export const postV1InternalDashboardSavedQueriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DashboardSavedQuerySchema),
  response: Schema.toStandardSchemaV1(DashboardSavedQuerySchema),
})

export const getV1InternalDashboardSavedQueriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DashboardSavedQuerySchema),
})

export const postV1InternalTopicsProjectsProjectIdResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
})

export const postV1InternalTopicsResetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
})

export const postV1InternalTopicsProjectsProjectIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      night: Schema.optionalKey(Schema.String),
      ignore_backfill: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postV1InternalTopicsProjectsProjectIdNightHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      night: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postV1InternalUsageProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UsageProjectsRequestSchema),
  response: Schema.toStandardSchemaV1(UsageProjectsResponseSchema),
})

export const getV1InternalUsageBiDatasetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BiInformationResponseSchema),
})

export const getV1InternalUsageBiExperimentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BiInformationResponseSchema),
})

export const getV1InternalUsageBiSpansHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BiInformationResponseSchema),
})

export const getV1InternalUsageWorkspaceSpanCountsBreakdownHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UsageByWorkspaceProjectUserResponseSchema),
})

export const getV1InternalUsageWorkspaceSpanCountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SpansCountResponseSchema),
})

export const getV1InternalUsageBiTracesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BiInformationResponseSchema),
})

export const getV1InternalUsageWorkspaceTraceCountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TraceCountResponseSchema),
})

export const postV1PrivateAgentConfigsBlueprintsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AgentConfigCreateWriteSchema),
})

export const patchV1PrivateAgentConfigsBlueprintsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AgentConfigCreateWriteSchema),
})

export const postV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_id: Schema.String.check(Schema.isUUID()),
        mask_id: Schema.String.check(Schema.isUUID()),
      }),
    ),
  },
)

export const postV1PrivateAgentConfigsBlueprintsEnvironmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AgentConfigEnvUpdateSchema),
})

export const getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ env_name: Schema.String, project_id: Schema.String.check(Schema.isUUID()) }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
    ),
    response: Schema.toStandardSchemaV1(AgentBlueprintPublicSchema),
  })

export const putV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ env_name: Schema.String, project_id: Schema.String.check(Schema.isUUID()) }),
    ),
    json: Schema.toStandardSchemaV1(AgentConfigEnvSetByNameSchema),
  })

export const deleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ env_name: Schema.String, project_id: Schema.String.check(Schema.isUUID()) }),
    ),
  })

export const getV1PrivateAgentConfigsBlueprintsBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ blueprint_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(AgentBlueprintPublicSchema),
})

export const getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(AgentBlueprintPublicSchema),
})

export const getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlueprintPageHistorySchema),
})

export const getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ blueprint_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AgentBlueprintPublicSchema),
})

export const getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(AgentBlueprintPublicSchema),
})

export const postV1PrivateAgentConfigsBlueprintsRemoveKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AgentConfigRemoveValuesSchema),
})

export const getV1PrivateAgentInsightsJobsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AgentInsightsJobSchema),
})

export const postV1PrivateAgentInsightsJobsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AgentInsightsJobSchema),
})

export const patchV1PrivateAgentInsightsJobsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AgentInsightsJobUpdateSchema),
  response: Schema.toStandardSchemaV1(AgentInsightsJobSchema),
})

export const postV1PrivateAgentInsightsJobsProjectIdTriggerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const putV1PrivateAgentInsightsJobsProjectIdGuidanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AgentInsightsGuidanceUpdateSchema),
  response: Schema.toStandardSchemaV1(AgentInsightsJobSchema),
})

export const getV1PrivateAgentInsightsIssuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isUUID()),
      from_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      to_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      status: Schema.optionalKey(Schema.Literals(['open', 'resolved', 'closed'])),
      severity: Schema.optionalKey(Schema.Literals(['critical', 'high', 'medium', 'low'])),
      sorting: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AgentInsightsIssuePageSchema),
})

export const postV1PrivateAgentInsightsIssuesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AgentInsightsReportSchema),
})

export const getV1PrivateAgentInsightsIssuesIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ issue_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isUUID()),
      from_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      to_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AgentInsightsIssueWithDetailsSchema),
})

export const patchV1PrivateAgentInsightsIssuesIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ issue_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AgentInsightsIssueUpdateSchema),
})

export const getV1PrivateAlertsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlertPagePublicSchema),
})

export const postV1PrivateAlertsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AlertWriteSchema),
})

export const postV1PrivateAlertsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const getV1PrivateAlertsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(AlertPublicSchema),
})

export const putV1PrivateAlertsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(AlertWriteSchema),
})

export const getV1PrivateAlertsWebhooksExamplesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alert_type: Schema.optionalKey(Schema.Literals(['general', 'slack', 'pagerduty'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookExamplesSchema),
})

export const postV1PrivateAlertsWebhooksTestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AlertWriteSchema),
  response: Schema.toStandardSchemaV1(WebhookTestResultSchema),
})

export const postV1PrivateAnalyticsQueriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScopedAnalyticsQueryRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema),
})

export const postV1PrivateAnnotationQueuesIdItemsAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(AnnotationQueueItemIdsSchema),
})

export const getV1PrivateAnnotationQueuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter annotation queues by name (partial match, case insensitive)',
        }),
      ),
      filters: Schema.optionalKey(Schema.String),
      sorting: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnnotationQueuePagePublicSchema),
})

export const postV1PrivateAnnotationQueuesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotationQueueWriteSchema),
})

export const postV1PrivateAnnotationQueuesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotationQueueBatchWriteSchema),
})

export const postV1PrivateAnnotationQueuesDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const getV1PrivateAnnotationQueuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(AnnotationQueuePublicSchema),
})

export const patchV1PrivateAnnotationQueuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(AnnotationQueueUpdateSchema),
})

export const getV1PrivateAnnotationQueuesQueueIdLocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ queueId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(LocksResponseSchema),
})

export const putV1PrivateAnnotationQueuesQueueIdItemsItemIdLockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      queueId: Schema.String.check(Schema.isUUID()),
      itemId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(LockResponseSchema),
})

export const postV1PrivateAnnotationQueuesIdItemsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(AnnotationQueueItemIdsSchema),
})

export const postV1PrivateAnnotationQueuesIdItemsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(AnnotationQueueItemIdsPublicSchema),
  response: Schema.toStandardSchemaV1(AnnotationQueueItemsPublicSchema),
})

export const putV1PrivateAssertionResultsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AssertionResultBatchSchema),
})

export const getV1PrivateAttachmentListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      project_id: Schema.String.check(Schema.isUUID()),
      entity_type: Schema.Literals(['trace', 'span']),
      entity_id: Schema.String.check(Schema.isUUID()),
      path: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentPageSchema),
})

export const postV1PrivateAttachmentUploadCompleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CompleteMultipartUploadRequestSchema),
})

export const postV1PrivateAttachmentDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CompleteMultipartUploadRequestSchema),
})

export const getV1PrivateAttachmentDownloadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace_name: Schema.optionalKey(Schema.String),
      container_id: Schema.String.check(Schema.isUUID()),
      entity_type: Schema.Literals(['trace', 'span']),
      entity_id: Schema.String.check(Schema.isUUID()),
      file_name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      mime_type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
})

export const postV1PrivateAttachmentUploadStartHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StartMultipartUploadRequestSchema),
  response: Schema.toStandardSchemaV1(StartMultipartUploadResponseSchema),
})

export const putV1PrivateAttachmentUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_name: Schema.String,
      project_name: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 150, {
            expected: 'a string of at most 150 characters',
          }),
        ).annotate({ description: 'If null, the default project is used' }),
      ),
      mime_type: Schema.optionalKey(Schema.String),
      entity_type: Schema.Literals(['trace', 'span']),
      entity_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const postV1PrivateAuthHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuthDetailsHolderSchema),
})

export const getV1PrivateAuthWorkspaceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WorkspaceNameHolderSchema),
})

export const getV1PrivateAutomationsEvaluatorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter automation rules with rule ID containing this value (partial match, like %id%)',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter automation rule evaluators by name (partial match, case insensitive)',
        }),
      ),
      filters: Schema.optionalKey(Schema.String),
      sorting: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutomationRuleEvaluatorPagePublicSchema),
})

export const postV1PrivateAutomationsEvaluatorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AutomationRuleEvaluatorWriteSchema),
})

export const postV1PrivateAutomationsEvaluatorsDeleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const getV1PrivateAutomationsEvaluatorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(AutomationRuleEvaluatorPublicSchema),
})

export const patchV1PrivateAutomationsEvaluatorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(AutomationRuleEvaluatorUpdateSchema),
})

export const getV1PrivateAutomationsEvaluatorsIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      trace_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Only the logs about this trace',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogPageSchema),
})

export const getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ trace_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(OnlineScoringStatusListSchema),
})

export const postV1PrivateChatCompletionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChatCompletionRequestSchema),
  response: Schema.toStandardSchemaV1(ChatCompletionResponseSchema),
})

export const getV1PrivateDashboardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter dashboards by name (partial match, case insensitive)',
        }),
      ),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DashboardPagePublicSchema),
})

export const postV1PrivateDashboardsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DashboardWriteSchema),
  response: Schema.toStandardSchemaV1(DashboardPublicSchema),
})

export const getV1PrivateDashboardsDashboardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DashboardPublicSchema),
})

export const deleteV1PrivateDashboardsDashboardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchV1PrivateDashboardsDashboardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DashboardUpdatePublicSchema),
  response: Schema.toStandardSchemaV1(DashboardPublicSchema),
})

export const postV1PrivateDashboardsDeleteBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const postV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()), widgetId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DashboardWidgetQueryRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema),
})

export const postV1PrivateDatasetsIdItemsChangesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      override: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatasetItemChangesPublicSchema),
  response: Schema.toStandardSchemaV1(DatasetVersionPublicSchema),
})

export const patchV1PrivateDatasetsItemsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasetItemBatchUpdateSchema),
})

export const getV1PrivateDatasetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      with_experiments_only: Schema.optionalKey(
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
      with_optimizations_only: Schema.optionalKey(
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
      prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter datasets by name (partial match, case insensitive)',
        }),
      ),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetPagePublicSchema),
})

export const postV1PrivateDatasetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasetWriteSchema),
})

export const putV1PrivateDatasetsItemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasetItemBatchWriteSchema),
})

export const postV1PrivateDatasetsItemsFromCsvHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.Struct({}), dataset_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postV1PrivateDatasetsItemsFromJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.Struct({}),
      dataset_id: Schema.String.check(Schema.isUUID()),
      format: Schema.Literals(['json', 'jsonl']),
    }),
  ),
})

export const postV1PrivateDatasetsDatasetIdItemsFromSpansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dataset_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDatasetItemsFromSpansRequestSchema),
})

export const postV1PrivateDatasetsDatasetIdItemsFromTracesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dataset_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDatasetItemsFromTracesRequestSchema),
})

export const getV1PrivateDatasetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DatasetPublicSchema),
})

export const putV1PrivateDatasetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DatasetUpdateSchema),
})

export const deleteV1PrivateDatasetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const postV1PrivateDatasetsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasetIdentifierSchema),
})

export const postV1PrivateDatasetsItemsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasetItemsDeleteSchema),
})

export const postV1PrivateDatasetsDeleteBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const getV1PrivateDatasetsExportJobsJobIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
})

export const postV1PrivateDatasetsIdExpansionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DatasetExpansionWriteSchema),
  response: Schema.toStandardSchemaV1(DatasetExpansionResponseSchema),
})

export const getV1PrivateDatasetsIdItemsExperimentsItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description:
            'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
        }),
      experiment_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
        }),
      ),
      dataset_versions: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
        }),
      ),
      filters: Schema.optionalKey(Schema.String),
      sorting: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      truncate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Truncate image included in either input, output or metadata' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetItemPageCompareSchema),
})

export const postV1PrivateDatasetsRetrieveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasetIdentifierPublicSchema),
  response: Schema.toStandardSchemaV1(DatasetPublicSchema),
})

export const getV1PrivateDatasetsIdItemsExperimentsItemsStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ experiment_ids: Schema.String, filters: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectStatsPublicSchema),
})

export const getV1PrivateDatasetsExportJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DatasetExportJobPublicSchema),
})

export const getV1PrivateDatasetsExportJobsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DatasetExportJobPublicSchema)),
})

export const getV1PrivateDatasetsItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DatasetItemPublicSchema),
})

export const patchV1PrivateDatasetsItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DatasetItemWriteSchema),
})

export const getV1PrivateDatasetsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Version hash or tag to fetch specific dataset version',
        }),
      ),
      filters: Schema.optionalKey(Schema.String),
      truncate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Truncate image included in either input, output or metadata' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetItemPagePublicSchema),
})

export const getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ experiment_ids: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PageColumnsSchema),
})

export const putV1PrivateDatasetsExportJobsJobIdMarkViewedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
})

export const postV1PrivateDatasetsIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DatasetExportJobPublicSchema),
})

export const postV1PrivateDatasetsItemsExperimentsItemsStreamHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasetExperimentItemStreamRequestSchema),
})

export const postV1PrivateDatasetsItemsStreamHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasetItemStreamRequestSchema),
})

export const getV1PrivateDatasetsIdVersionsDiffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DatasetVersionDiffSchema),
})

export const postV1PrivateDatasetsIdVersionsHashVersionHashTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DatasetVersionTagSchema),
})

export const deleteV1PrivateDatasetsIdVersionsVersionHashTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      versionHash: Schema.String,
      tag: Schema.String,
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getV1PrivateDatasetsIdVersionsHashVersionHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DatasetVersionPublicSchema),
})

export const patchV1PrivateDatasetsIdVersionsHashVersionHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DatasetVersionUpdatePublicSchema),
  response: Schema.toStandardSchemaV1(DatasetVersionPublicSchema),
})

export const getV1PrivateDatasetsIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetVersionPagePublicSchema),
})

export const postV1PrivateDatasetsIdVersionsRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DatasetVersionRestorePublicSchema),
  response: Schema.toStandardSchemaV1(DatasetVersionPublicSchema),
})

export const postV1PrivateDatasetsIdVersionsRetrieveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DatasetVersionRetrieveRequestPublicSchema),
  response: Schema.toStandardSchemaV1(DatasetVersionPublicSchema),
})

export const getV1PrivateEnvironmentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EnvironmentPagePublicSchema),
})

export const postV1PrivateEnvironmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EnvironmentWriteSchema),
})

export const postV1PrivateEnvironmentsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const getV1PrivateEnvironmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(EnvironmentPublicSchema),
})

export const patchV1PrivateEnvironmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(EnvironmentUpdateSchema),
})

export const patchV1PrivateExperimentsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExperimentBatchUpdateSchema),
})

export const putV1PrivateExperimentsCancelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IdsHolderSchema),
})

export const getV1PrivateExperimentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      datasetId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      types: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter experiments by name (partial match, case insensitive)',
        }),
      ),
      dataset_deleted: Schema.optionalKey(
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
      prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_deleted: Schema.optionalKey(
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
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
      experiment_ids: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter experiments by a list of experiment IDs' }),
      ),
      force_sorting: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExperimentPagePublicSchema),
})

export const postV1PrivateExperimentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExperimentWriteSchema),
})

export const postV1PrivateExperimentsItemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExperimentItemsBatchSchema),
})

export const postV1PrivateExperimentsItemsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExperimentItemsDeleteSchema),
})

export const postV1PrivateExperimentsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteIdsHolderSchema),
})

export const postV1PrivateExperimentsExecuteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExperimentExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(ExperimentExecutionResponseSchema),
})

export const putV1PrivateExperimentsItemsBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema),
})

export const getV1PrivateExperimentsFeedbackScoresNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      experiment_ids: Schema.optionalKey(Schema.String),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  response: Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema),
})

export const getV1PrivateExperimentsGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groups: Schema.optionalKey(Schema.String),
      types: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter experiments by name (partial match, case insensitive)',
        }),
      ),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_deleted: Schema.optionalKey(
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
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExperimentGroupResponseSchema),
})

export const getV1PrivateExperimentsGroupsAggregationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groups: Schema.optionalKey(Schema.String),
      types: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter experiments by name (partial match, case insensitive)',
        }),
      ),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Filter experiments by deleted projects' }),
      ),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExperimentGroupAggregationsResponseSchema),
})

export const postV1PrivateExperimentsFinishHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteIdsHolderSchema),
})

export const getV1PrivateExperimentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ExperimentPublicSchema),
})

export const patchV1PrivateExperimentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ExperimentUpdateSchema),
})

export const getV1PrivateExperimentsItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ExperimentItemPublicSchema),
})

export const postV1PrivateExperimentsItemsStreamHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExperimentItemStreamRequestSchema),
})

export const postV1PrivateExperimentsStreamHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExperimentStreamRequestPublicSchema),
})

export const getV1PrivateFeedbackDefinitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter feedback definitions by name (partial match, case insensitive)',
        }),
      ),
      type: Schema.optionalKey(Schema.Literals(['numerical', 'categorical', 'boolean'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(FeedbackDefinitionPagePublicSchema),
})

export const postV1PrivateFeedbackDefinitionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FeedbackCreateSchema),
})

export const getV1PrivateFeedbackDefinitionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(FeedbackPublicSchema),
})

export const putV1PrivateFeedbackDefinitionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(FeedbackUpdateSchema),
})

export const deleteV1PrivateFeedbackDefinitionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const postV1PrivateFeedbackDefinitionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const postV1PrivateGuardrailsModelsIdRunsRunIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      runId: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getV1PrivateGuardrailsModelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter models by name (partial match, case insensitive)',
        }),
      ),
      usable_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Only the models with a serving run, the ones a rule can use' }),
      latest_run_status: Schema.optionalKey(
        Schema.Literals(['queued', 'running', 'completed', 'failed', 'cancelled']).annotate({
          description: "Filter models by their latest run's status",
        }),
      ),
      sorting: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GuardrailModelPageSchema),
})

export const postV1PrivateGuardrailsModelsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({
          description: 'A note for people on what the model is for; the classifier never sees it',
        }),
      ),
      config: Schema.Struct({
        version: Schema.optionalKey(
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
            .check(Schema.isInt32())
            .annotate({
              description: 'The shape of this config, which the server sets',
              readOnly: true,
            }),
        ),
        prompt: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
        }),
      }).annotate({
        description:
          'A new config, replacing the current one whole; it applies from the next check, with no retrain',
      }),
      file: Schema.Struct({}).annotate({
        description:
          'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
      }),
    }),
  ),
})

export const getV1PrivateGuardrailsModelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GuardrailModelSchema),
})

export const deleteV1PrivateGuardrailsModelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchV1PrivateGuardrailsModelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(GuardrailModelUpdateSchema),
})

export const getV1PrivateGuardrailsModelsIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GuardrailTrainingRunPageSchema),
})

export const postV1PrivateGuardrailsModelsIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.Struct({}).annotate({
        description:
          'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
      }),
    }),
  ),
})

export const getV1PrivateGuardrailsModelsIdRunsRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      runId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(GuardrailTrainingRunSchema),
})

export const getV1PrivateGuardrailsPoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter policies by name (partial match, case insensitive)',
        }),
      ),
      names: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter policies by exact names, ignoring case, as a JSON array of names',
        }),
      ),
      execution_scope: Schema.optionalKey(
        Schema.Literals(['on_request', 'global']).annotate({
          description: 'Filter policies by execution scope',
        }),
      ),
      sorting: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GuardrailPolicyPagePublicSchema),
})

export const postV1PrivateGuardrailsPoliciesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GuardrailPolicyWriteSchema),
})

export const getV1PrivateGuardrailsPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GuardrailPolicyPublicSchema),
})

export const putV1PrivateGuardrailsPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(GuardrailPolicyWriteSchema),
})

export const deleteV1PrivateGuardrailsPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const postV1PrivateGuardrailsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GuardrailBatchWriteSchema),
})

export const postV1PrivateGuardrailsValidationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GuardrailsValidationRequestSchema),
  response: Schema.toStandardSchemaV1(GuardrailsValidationResponseSchema),
})

export const getV1PrivateInsightsViewsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter insights views by name (partial match, case insensitive)',
        }),
      ),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DashboardPagePublicSchema),
})

export const postV1PrivateInsightsViewsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DashboardWriteSchema),
  response: Schema.toStandardSchemaV1(DashboardPublicSchema),
})

export const getV1PrivateInsightsViewsInsightsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DashboardPublicSchema),
})

export const deleteV1PrivateInsightsViewsInsightsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchV1PrivateInsightsViewsInsightsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DashboardUpdatePublicSchema),
  response: Schema.toStandardSchemaV1(DashboardPublicSchema),
})

export const postV1PrivateInsightsViewsDeleteBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const postV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      insightsViewId: Schema.String.check(Schema.isUUID()),
      widgetId: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(DashboardWidgetQueryRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema),
})

export const getV1PrivateLlmModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getV1PrivateLlmModelsProfilesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, ModelParamsSchema)),
})

export const postV1PrivateLlmProviderKeyDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const getV1PrivateLlmProviderKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ProviderApiKeyPagePublicSchema),
})

export const postV1PrivateLlmProviderKeyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProviderApiKeyWriteSchema),
})

export const getV1PrivateLlmProviderKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ProviderApiKeyPublicSchema),
})

export const patchV1PrivateLlmProviderKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ProviderApiKeyUpdateSchema),
})

export const getV1PrivateLlmProviderKeyOpenrouterRegionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OpenRouterRegionResponseSchema),
})

export const postV1PrivateLlmProviderKeyAuthConfigTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProviderAuthCheckSchema),
  response: Schema.toStandardSchemaV1(ResultSchema),
})

export const getV1PrivateLocalRunnersJobsJobIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LocalRunnerLogEntrySchema)),
})

export const postV1PrivateLocalRunnersJobsJobIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(Schema.Array(LocalRunnerLogEntrySchema)),
})

export const postV1PrivateLocalRunnersJobsJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
})

export const postV1PrivateLocalRunnersRunnerIdBridgeCommandsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(BridgeCommandSubmitRequestSchema),
  response: Schema.toStandardSchemaV1(BridgeCommandSubmitResponseSchema),
})

export const postV1PrivateLocalRunnersJobsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateLocalRunnerJobRequestSchema),
})

export const getV1PrivateLocalRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(LocalRunnerSchema),
})

export const deleteV1PrivateLocalRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      runnerId: Schema.String.check(Schema.isUUID()),
      commandId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BridgeCommandSchema),
})

export const getV1PrivateLocalRunnersJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LocalRunnerJobSchema),
})

export const postV1PrivateLocalRunnersRunnerIdHeartbeatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(LocalRunnerHeartbeatRequestSchema),
  response: Schema.toStandardSchemaV1(LocalRunnerHeartbeatResponseSchema),
})

export const getV1PrivateLocalRunnersRunnerIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocalRunnerJobPageSchema),
})

export const getV1PrivateLocalRunnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isUUID()),
      status: Schema.optionalKey(Schema.Literals(['pairing', 'connected', 'disconnected'])),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocalRunnerPageSchema),
})

export const postV1PrivateLocalRunnersRunnerIdBridgeCommandsNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(BridgeCommandNextRequestSchema),
  response: Schema.toStandardSchemaV1(BridgeCommandBatchResponseSchema),
})

export const postV1PrivateLocalRunnersRunnerIdJobsNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(LocalRunnerJobSchema)),
})

export const patchV1PrivateLocalRunnersRunnerIdChecklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1PrivateLocalRunnersRunnerIdAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        runnerId: Schema.String.check(Schema.isUUID()),
        commandId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(BridgeCommandResultRequestSchema),
  },
)

export const postV1PrivateLocalRunnersJobsJobIdResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LocalRunnerJobResultRequestSchema),
})

export const postV1PrivateManualEvaluationSpansHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ManualEvaluationRequestSchema),
  response: Schema.toStandardSchemaV1(ManualEvaluationResponseSchema),
})

export const postV1PrivateManualEvaluationThreadsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ManualEvaluationRequestSchema),
  response: Schema.toStandardSchemaV1(ManualEvaluationResponseSchema),
})

export const postV1PrivateManualEvaluationTracesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ManualEvaluationRequestSchema),
  response: Schema.toStandardSchemaV1(ManualEvaluationResponseSchema),
})

export const postV1PrivateOllamaModelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OllamaInstanceBaseUrlRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(OllamaModelSchema)),
})

export const postV1PrivateOllamaTestConnectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OllamaInstanceBaseUrlRequestSchema),
  response: Schema.toStandardSchemaV1(OllamaConnectionTestResponseSchema),
})

export const getV1PrivateOllieStateHandler = defineHandler({})

export const putV1PrivateOllieStateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-length': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const deleteV1PrivateOllieStateHandler = defineHandler({})

export const postV1PrivateOtelV1TracesHandler = defineHandler({})

export const getV1PrivateOptimizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter optimizations by name (partial match, case insensitive)',
        }),
      ),
      dataset_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter optimizations by dataset name (partial match)',
        }),
      ),
      dataset_deleted: Schema.optionalKey(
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
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OptimizationPagePublicSchema),
})

export const putV1PrivateOptimizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OptimizationWriteSchema),
})

export const postV1PrivateOptimizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OptimizationWriteSchema),
})

export const postV1PrivateOptimizationsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteIdsHolderSchema),
})

export const getV1PrivateOptimizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OptimizationPublicSchema),
})

export const putV1PrivateOptimizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(OptimizationUpdateSchema),
})

export const getV1PrivateOptimizationsStudioIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OptimizationStudioLogSchema),
})

export const postV1PrivatePairingSessionsSessionIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sessionId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ActivateRequestSchema),
})

export const postV1PrivatePairingSessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSessionRequestSchema),
  response: Schema.toStandardSchemaV1(CreateSessionResponseSchema),
})

export const getV1PrivateProjectsProjectIdAlertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlertPagePublicSchema),
})

export const getV1PrivateProjectsProjectIdDashboardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter dashboards by name (partial match, case insensitive)',
        }),
      ),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DashboardPagePublicSchema),
})

export const getV1PrivateProjectsProjectIdDatasetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      with_experiments_only: Schema.optionalKey(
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
      with_optimizations_only: Schema.optionalKey(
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
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter datasets by name (partial match, case insensitive)',
        }),
      ),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetPagePublicSchema),
})

export const getV1PrivateProjectsProjectIdExperimentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      datasetId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      types: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter experiments by name (partial match, case insensitive)',
        }),
      ),
      dataset_deleted: Schema.optionalKey(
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
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
      experiment_ids: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter experiments by a list of experiment IDs' }),
      ),
      force_sorting: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExperimentPagePublicSchema),
})

export const getV1PrivateProjectsProjectIdOptimizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      dataset_name: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter optimizations by name (partial match, case insensitive)',
        }),
      ),
      dataset_deleted: Schema.optionalKey(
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
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OptimizationPagePublicSchema),
})

export const getV1PrivateProjectsProjectIdPromptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter prompts by name (partial match, case insensitive)',
        }),
      ),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromptPagePublicSchema),
})

export const getV1PrivateProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter projects by name (partial match, case insensitive)',
        }),
      ),
      sorting: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectPagePublicSchema),
})

export const postV1PrivateProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProjectWriteSchema),
})

export const getV1PrivateProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ProjectPublicSchema),
})

export const deleteV1PrivateProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchV1PrivateProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ProjectUpdateSchema),
})

export const postV1PrivateProjectsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const getV1PrivateProjectsFeedbackScoresNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ project_ids: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FeedbackScoreNamesSchema),
})

export const getV1PrivateProjectsIdTokenUsageNamesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TokenUsageNamesSchema),
})

export const postV1PrivateProjectsIdKpiCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(KpiCardRequestSchema),
  response: Schema.toStandardSchemaV1(KpiCardResponseSchema),
})

export const postV1PrivateProjectsIdMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ProjectMetricRequestPublicSchema),
  response: Schema.toStandardSchemaV1(ProjectMetricResponsePublicSchema),
})

export const getV1PrivateProjectsStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter projects by name (partial match, case insensitive)',
        }),
      ),
      filters: Schema.optionalKey(Schema.String),
      from_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
        }),
      ),
      to_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
        }),
      ),
      sorting: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectStatsSummarySchema),
})

export const postV1PrivateProjectsRetrieveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProjectRetrieveDetailedSchema),
  response: Schema.toStandardSchemaV1(ProjectDetailedSchema),
})

export const getV1PrivatePromptsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter prompts by name (partial match, case insensitive)',
        }),
      ),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromptPagePublicSchema),
})

export const postV1PrivatePromptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PromptWriteSchema),
})

export const postV1PrivatePromptsVersionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePromptVersionDetailSchema),
  response: Schema.toStandardSchemaV1(PromptVersionDetailSchema),
})

export const patchV1PrivatePromptsVersionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PromptVersionBatchUpdateSchema),
})

export const getV1PrivatePromptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      environment: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[A-Za-z0-9_-]+$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 150, {
            expected: 'a string of at most 150 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromptDetailSchema),
})

export const putV1PrivatePromptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(PromptUpdatableSchema),
})

export const deleteV1PrivatePromptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const postV1PrivatePromptsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const getV1PrivatePromptsByCommitCommitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ commit: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(PromptDetailSchema),
})

export const getV1PrivatePromptsVersionsVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ versionId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PromptVersionDetailSchema),
})

export const getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      promptId: Schema.String.check(Schema.isUUID()),
      versionNumber: Schema.String.check(
        Schema.isPattern(/v\d+/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromptVersionDetailSchema),
})

export const getV1PrivatePromptsIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      search: Schema.optionalKey(Schema.String),
      sorting: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromptVersionPagePublicSchema),
})

export const postV1PrivatePromptsRetrieveByCommitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PromptVersionCommitsRequestPublicSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(PromptVersionLinkPublicSchema)),
})

export const postV1PrivatePromptsPromptIdVersionsVersionIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      promptId: Schema.String.check(Schema.isUUID()),
      versionId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromptVersionDetailSchema),
})

export const postV1PrivatePromptsVersionsRetrieveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PromptVersionRetrieveDetailSchema),
  response: Schema.toStandardSchemaV1(PromptVersionDetailSchema),
})

export const postV1PrivatePromptsVersionsRetrieveByIdsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PromptVersionIdsRequestDetailSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(PromptVersionDetailSchema)),
})

export const patchV1PrivatePromptsVersionsVersionIdEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ versionId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(PromptVersionEnvironmentUpdateSchema),
})

export const getV1PrivateProjectsProjectIdActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecentActivityPagePublicSchema),
})

export const getV1PrivateReportFailuresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literal('agent_insights'),
      project_id: Schema.String.check(Schema.isUUID()),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportFailurePageSchema),
})

export const postV1PrivateReportFailuresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportFailureSchema),
})

export const postV1PrivateProjectsProjectIdReportsReportIdCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.check(Schema.isUUID()),
      reportId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportCompleteRequestSchema),
})

export const postV1PrivateProjectsProjectIdReportsGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(GenerateReportResponseSchema),
})

export const getV1PrivateProjectsProjectIdReportsPreferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ReportPreferenceSchema),
})

export const putV1PrivateProjectsProjectIdReportsPreferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ReportPreferenceSchema),
  response: Schema.toStandardSchemaV1(ReportPreferenceSchema),
})

export const getV1PrivateProjectsProjectIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OllieReportPageSchema),
})

export const getV1PrivateRetentionRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      include_inactive: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RetentionRulePagePublicSchema),
})

export const postV1PrivateRetentionRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RetentionRuleWriteSchema),
  response: Schema.toStandardSchemaV1(RetentionRulePublicSchema),
})

export const getV1PrivateRetentionRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(RetentionRulePublicSchema),
})

export const deleteV1PrivateRetentionRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String.check(Schema.isUUID()) })),
})

export const getV1PrivateTogglesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServiceTogglesConfigSchema),
})

export const postV1PrivateSpansIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(CommentSchema),
})

export const putV1PrivateSpansIdFeedbackScoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(FeedbackScoreSchema),
})

export const postV1PrivateSpansBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SpanBatchWriteSchema),
})

export const patchV1PrivateSpansBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SpanBatchUpdateSchema),
})

export const getV1PrivateSpansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      project_name: Schema.optionalKey(Schema.String),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
      filters: Schema.optionalKey(Schema.String),
      truncate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Truncate input, output and metadata to slim payloads' }),
      strip_attachments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        }),
      sorting: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(
        Schema.String.annotate({ description: 'Full-text search across span fields' }),
      ),
      from_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Filter spans created from this time (ISO-8601 format).' }),
      ),
      to_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpanPagePublicSchema),
})

export const postV1PrivateSpansHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SpanWriteSchema),
})

export const getV1PrivateSpansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      strip_attachments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpanPublicSchema),
})

export const deleteV1PrivateSpansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1PrivateSpansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(SpanUpdateSchema),
})

export const postV1PrivateSpansCommentsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const postV1PrivateSpansIdFeedbackScoresDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DeleteFeedbackScoreSchema),
})

export const getV1PrivateSpansFeedbackScoresNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema),
})

export const getV1PrivateSpansSpanIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isUUID()),
      spanId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getV1PrivateSpansStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_name: Schema.optionalKey(Schema.String),
      trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
      filters: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(
        Schema.String.annotate({ description: 'Full-text search across span fields' }),
      ),
      from_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Filter spans created from this time (ISO-8601 format).' }),
      ),
      to_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectStatsPublicSchema),
})

export const putV1PrivateSpansFeedbackScoresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FeedbackScoreBatchSchema),
})

export const postV1PrivateSpansSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SpanSearchStreamRequestPublicSchema),
})

export const getV1PrivateSpansExistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_name: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExistenceResponseSchema),
})

export const patchV1PrivateSpansCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CommentSchema),
})

export const getV1PrivateTopicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectTopicsSchema),
})

export const postV1PrivateTracesThreadsIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(CommentSchema),
})

export const postV1PrivateTracesIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(CommentSchema),
})

export const putV1PrivateTracesIdFeedbackScoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(FeedbackScoreSchema),
})

export const postV1PrivateTracesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceBatchWriteSchema),
})

export const patchV1PrivateTracesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceBatchUpdateSchema),
})

export const patchV1PrivateTracesThreadsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceThreadBatchUpdateSchema),
})

export const putV1PrivateTracesThreadsCloseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceThreadBatchIdentifierSchema),
})

export const getV1PrivateTracesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      project_name: Schema.optionalKey(Schema.String),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      filters: Schema.optionalKey(Schema.String),
      truncate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Truncate input, output and metadata to slim payloads' }),
      strip_attachments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        }),
      sorting: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(
        Schema.String.annotate({ description: 'Full-text search across trace fields' }),
      ),
      from_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Filter traces created from this time (ISO-8601 format).' }),
      ),
      to_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        }),
      ),
      annotation_queue_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TracePagePublicSchema),
})

export const postV1PrivateTracesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceWriteSchema),
})

export const getV1PrivateTracesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      strip_attachments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TracePublicSchema),
})

export const deleteV1PrivateTracesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchV1PrivateTracesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(TraceUpdateSchema),
})

export const postV1PrivateTracesThreadsCommentsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const postV1PrivateTracesThreadsFeedbackScoresDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteThreadFeedbackScoresSchema),
})

export const postV1PrivateTracesCommentsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteSchema),
})

export const postV1PrivateTracesIdFeedbackScoresDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DeleteFeedbackScoreSchema),
})

export const postV1PrivateTracesThreadsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteTraceThreadsSchema),
})

export const postV1PrivateTracesDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchDeleteByProjectSchema),
})

export const getV1PrivateTracesFeedbackScoresNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema),
})

export const getV1PrivateTracesThreadsFeedbackScoresNamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema),
})

export const getV1PrivateTracesStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_name: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(
        Schema.String.annotate({ description: 'Full-text search across trace fields' }),
      ),
      from_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Filter traces created from this time (ISO-8601 format).' }),
      ),
      to_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        }),
      ),
      annotation_queue_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectStatsPublicSchema),
})

export const getV1PrivateTracesThreadsThreadIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isUUID()),
      threadId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getV1PrivateTracesThreadsStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_name: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(
        Schema.String.annotate({ description: 'Full-text search across thread fields' }),
      ),
      from_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Filter trace threads created from this time (ISO-8601 format).',
        }),
      ),
      to_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectStatsPublicSchema),
})

export const getV1PrivateTracesTraceIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      commentId: Schema.String.check(Schema.isUUID()),
      traceId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const postV1PrivateTracesThreadsRetrieveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceThreadIdentifierSchema),
  response: Schema.toStandardSchemaV1(TraceThreadSchema),
})

export const getV1PrivateTracesThreadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      project_name: Schema.optionalKey(Schema.String),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      truncate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Truncate input, output and metadata to slim payloads' }),
      strip_attachments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        }),
      filters: Schema.optionalKey(Schema.String),
      sorting: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
        }),
      ),
      search: Schema.optionalKey(
        Schema.String.annotate({ description: 'Full-text search across thread fields' }),
      ),
      from_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Filter trace threads created from this time (ISO-8601 format).',
        }),
      ),
      to_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        }),
      ),
      annotation_queue_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TraceThreadPageSchema),
})

export const putV1PrivateTracesThreadsOpenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceThreadIdentifierSchema),
})

export const putV1PrivateTracesThreadsFeedbackScoresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FeedbackScoreBatchThreadSchema),
})

export const putV1PrivateTracesFeedbackScoresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FeedbackScoreBatchSchema),
})

export const postV1PrivateTracesThreadsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceThreadSearchStreamRequestSchema),
})

export const postV1PrivateTracesSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TraceSearchStreamRequestPublicSchema),
})

export const getV1PrivateTracesExistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      project_name: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
        }),
      ),
      thread_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExistenceResponseSchema),
})

export const patchV1PrivateTracesThreadsThreadModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ threadModelId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(TraceThreadUpdateSchema),
})

export const patchV1PrivateTracesThreadsCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CommentSchema),
})

export const patchV1PrivateTracesCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CommentSchema),
})

export const postV1PrivateViewsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ViewCreateSchema),
  response: Schema.toStandardSchemaV1(ViewSchema),
})

export const getV1PrivateViewsIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ViewVersionPageSchema),
})

export const postV1PrivateViewsIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ViewVersionCreateSchema),
  response: Schema.toStandardSchemaV1(ViewVersionSchema),
})

export const getV1PrivateViewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ViewSchema),
})

export const deleteV1PrivateViewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchV1PrivateViewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ViewUpdateSchema),
  response: Schema.toStandardSchemaV1(ViewSchema),
})

export const getV1PrivateViewsIdVersionsVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(ViewVersionSchema),
})

export const deleteV1PrivateViewsIdVersionsVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
})

export const putV1PrivateViewsIdCurrentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ViewCurrentVersionSchema),
  response: Schema.toStandardSchemaV1(ViewSchema),
})

export const getV1PrivateWelcomeWizardHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WelcomeWizardTrackingSchema),
})

export const postV1PrivateWelcomeWizardHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WelcomeWizardSubmissionSchema),
})

export const getV1PrivateWorkspacePermissionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WorkspaceUserPermissionsSchema),
})

export const postV1PrivateWorkspacesCostsSummariesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema),
  response: Schema.toStandardSchemaV1(ResultSchema),
})

export const getV1PrivateWorkspacesConfigurationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WorkspaceConfigurationSchema),
})

export const putV1PrivateWorkspacesConfigurationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceConfigurationSchema),
  response: Schema.toStandardSchemaV1(WorkspaceConfigurationSchema),
})

export const deleteV1PrivateWorkspacesConfigurationsHandler = defineHandler({})

export const postV1PrivateWorkspacesCostsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema),
  response: Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema),
})

export const postV1PrivateWorkspacesMetricsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema),
  response: Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema),
})

export const postV1PrivateWorkspacesMetricsSpansHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceSpanMetricRequestSchema),
  response: Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema),
})

export const postV1PrivateWorkspacesTokenUsageNamesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceTokenUsageNamesRequestSchema),
  response: Schema.toStandardSchemaV1(TokenUsageNamesSchema),
})

export const postV1PrivateWorkspacesMetricsSummariesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema),
  response: Schema.toStandardSchemaV1(WorkspaceMetricsSummaryResponseSchema),
})

export const getV1SessionRedirectDatasetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_id: Schema.String.check(Schema.isUUID()),
      workspace_name: Schema.optionalKey(Schema.String),
      path: Schema.String,
    }),
  ),
})

export const getV1SessionRedirectExperimentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_id: Schema.String.check(Schema.isUUID()),
      experiment_id: Schema.String.check(Schema.isUUID()),
      workspace_name: Schema.optionalKey(Schema.String),
      path: Schema.String,
    }),
  ),
})

export const getV1SessionRedirectOptimizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_id: Schema.String.check(Schema.isUUID()),
      optimization_id: Schema.String.check(Schema.isUUID()),
      workspace_name: Schema.optionalKey(Schema.String),
      path: Schema.String,
    }),
  ),
})

export const getV1SessionRedirectProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      trace_id: Schema.String.check(Schema.isUUID()),
      workspace_name: Schema.optionalKey(Schema.String),
      path: Schema.String,
    }),
  ),
})

export const getIsAlivePingHandler = defineHandler({})

export const getIsAliveVerHandler = defineHandler({})
