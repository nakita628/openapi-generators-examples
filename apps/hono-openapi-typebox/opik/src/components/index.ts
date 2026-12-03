import { Type, type Static } from 'typebox'

export const ConsentResponseSchema = Type.Object(
  { redirect_to: Type.Optional(Type.String()) },
  { ref: 'ConsentResponse' },
)

export type ConsentResponse = Static<typeof ConsentResponseSchema>

export const ConsentRequestSchema = Type.Object(
  {
    client_id: Type.String({ minLength: 1 }),
    redirect_uri: Type.String({ minLength: 1 }),
    code_challenge: Type.String({ minLength: 1 }),
    code_challenge_method: Type.String({ pattern: 'S256', minLength: 1 }),
    resource: Type.String({ minLength: 1 }),
    state: Type.Optional(Type.String()),
    workspace_id: Type.Optional(Type.String()),
    workspace_name: Type.Optional(Type.String()),
    csrf: Type.Optional(Type.String()),
  },
  { ref: 'ConsentRequest' },
)

export type ConsentRequest = Static<typeof ConsentRequestSchema>

export const WorkspaceInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    is_default: Type.Optional(Type.Boolean()),
  },
  { ref: 'WorkspaceInfo' },
)

export type WorkspaceInfo = Static<typeof WorkspaceInfoSchema>

export const AuthorizeContextSchema = Type.Object(
  {
    client_name: Type.Optional(Type.String()),
    client_logo_uri: Type.Optional(Type.String()),
    workspaces: Type.Optional(Type.Array(WorkspaceInfoSchema)),
    csrf_token: Type.Optional(Type.String()),
  },
  { ref: 'AuthorizeContext' },
)

export type AuthorizeContext = Static<typeof AuthorizeContextSchema>

export const AuthorizationServerMetadataSchema = Type.Object(
  {
    issuer: Type.Optional(Type.String()),
    authorization_endpoint: Type.Optional(Type.String()),
    token_endpoint: Type.Optional(Type.String()),
    revocation_endpoint: Type.Optional(Type.String()),
    registration_endpoint: Type.Optional(Type.String()),
    response_types_supported: Type.Optional(Type.Array(Type.String())),
    grant_types_supported: Type.Optional(Type.Array(Type.String())),
    code_challenge_methods_supported: Type.Optional(Type.Array(Type.String())),
    token_endpoint_auth_methods_supported: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AuthorizationServerMetadata' },
)

export type AuthorizationServerMetadata = Static<typeof AuthorizationServerMetadataSchema>

export const ClientRegistrationResponseSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    client_id_issued_at: Type.Optional(Type.Integer()),
    client_name: Type.Optional(Type.String()),
    logo_uri: Type.Optional(Type.String()),
    software_id: Type.Optional(Type.String()),
    software_version: Type.Optional(Type.String()),
    client_uri: Type.Optional(Type.String()),
    redirect_uris: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    token_endpoint_auth_method: Type.Optional(Type.String()),
    grant_types: Type.Optional(Type.Array(Type.String())),
    response_types: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ClientRegistrationResponse' },
)

export type ClientRegistrationResponse = Static<typeof ClientRegistrationResponseSchema>

export const ClientRegistrationRequestSchema = Type.Object(
  {
    client_name: Type.String({ minLength: 0, maxLength: 255 }),
    redirect_uris: Type.Array(Type.String({ minLength: 0, maxLength: 2048 }), {
      minItems: 0,
      maxItems: 10,
      uniqueItems: true,
    }),
    logo_uri: Type.Optional(Type.String()),
    software_id: Type.Optional(Type.String()),
    software_version: Type.Optional(Type.String()),
    client_uri: Type.Optional(Type.String()),
  },
  { ref: 'ClientRegistrationRequest' },
)

export type ClientRegistrationRequest = Static<typeof ClientRegistrationRequestSchema>

export const TokenResponseSchema = Type.Object(
  {
    access_token: Type.Optional(Type.String()),
    refresh_token: Type.Optional(Type.String()),
    token_type: Type.Optional(Type.String()),
    expires_in: Type.Optional(Type.Integer()),
    workspace_id: Type.Optional(Type.String()),
    workspace_name: Type.Optional(Type.String()),
  },
  { ref: 'TokenResponse' },
)

export type TokenResponse = Static<typeof TokenResponseSchema>

export const OAuthErrorSchema = Type.Object(
  { error: Type.Optional(Type.String()), error_description: Type.Optional(Type.String()) },
  { ref: 'OAuthError' },
)

export type OAuthError = Static<typeof OAuthErrorSchema>

export const ValidatedTokenSchema = Type.Object(
  {
    user_name: Type.Optional(Type.String()),
    workspace_id: Type.Optional(Type.String()),
    workspace_name: Type.Optional(Type.String()),
    resource: Type.Optional(Type.String()),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ValidatedToken' },
)

export type ValidatedToken = Static<typeof ValidatedTokenSchema>

export const ResponseSchema = Type.Object(
  {
    enrolled: Type.Optional(Type.Integer()),
    cleared: Type.Optional(Type.Integer()),
    unknown_project_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Ids that match no project' }), {
        uniqueItems: true,
        description: 'Ids that match no project',
      }),
    ),
    already_run_project_ids: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          description: 'Ids whose automatic run already happened, so enrolling has no effect',
        }),
        {
          uniqueItems: true,
          description: 'Ids whose automatic run already happened, so enrolling has no effect',
        },
      ),
    ),
    reset_project_ids: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          description:
            'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
        }),
        {
          uniqueItems: true,
          description:
            'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
        },
      ),
    ),
  },
  { ref: 'Response' },
)

export type Response = Static<typeof ResponseSchema>

export const RequestSchema = Type.Object(
  {
    enrolled: Type.Boolean({
      description: 'True enrols the given projects, false clears their enrolment',
    }),
    project_ids: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 500 }),
  },
  { ref: 'Request' },
)

export type Request = Static<typeof RequestSchema>

export const JsonNodeSchema = Type.Object({}, { ref: 'JsonNode' })

export type JsonNode = Static<typeof JsonNodeSchema>

export const AnalyticsQueryResponseSchema = Type.Object(
  { results: Type.Optional(Type.Array(JsonNodeSchema)) },
  { ref: 'AnalyticsQueryResponse' },
)

export type AnalyticsQueryResponse = Static<typeof AnalyticsQueryResponseSchema>

export const ErrorMessageSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    details: Type.Optional(Type.String()),
  },
  { ref: 'ErrorMessage' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const AnalyticsQueryRequestSchema = Type.Object(
  {
    query: Type.String({
      minLength: 1,
      description:
        'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
    }),
  },
  { ref: 'AnalyticsQueryRequest' },
)

export type AnalyticsQueryRequest = Static<typeof AnalyticsQueryRequestSchema>

export const ScopedAnalyticsQueryRequestSchema = Type.Object(
  {
    query: Type.String({
      minLength: 0,
      maxLength: 65536,
      description:
        'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
    }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Restrict query to this project. Omit to query the whole workspace.',
      }),
    ),
  },
  { ref: 'ScopedAnalyticsQueryRequest' },
)

export type ScopedAnalyticsQueryRequest = Static<typeof ScopedAnalyticsQueryRequestSchema>

export const DashboardSavedQuerySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project the query is bounded to. Omit for every project in the workspace.',
      }),
    ),
    sql: Type.String({ minLength: 0, maxLength: 65536 }),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'DashboardSavedQuery' },
)

export type DashboardSavedQuery = Static<typeof DashboardSavedQuerySchema>

export const WorkspaceProjectNameSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
  },
  { ref: 'WorkspaceProjectName' },
)

export type WorkspaceProjectName = Static<typeof WorkspaceProjectNameSchema>

export const UsageProjectsResponseSchema = Type.Object(
  { projects: Type.Optional(Type.Array(WorkspaceProjectNameSchema)) },
  { ref: 'UsageProjectsResponse' },
)

export type UsageProjectsResponse = Static<typeof UsageProjectsResponseSchema>

export const UsageProjectsRequestSchema = Type.Object(
  {
    workspace_ids: Type.Array(Type.String({ minLength: 1 }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
    project_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        minItems: 0,
        maxItems: 100,
        uniqueItems: true,
      }),
    ),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
    limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000 })),
  },
  { ref: 'UsageProjectsRequest' },
)

export type UsageProjectsRequest = Static<typeof UsageProjectsRequestSchema>

export const BiInformationSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    user: Type.Optional(Type.String()),
    count: Type.Optional(Type.Integer()),
  },
  { ref: 'BiInformation' },
)

export type BiInformation = Static<typeof BiInformationSchema>

export const BiInformationResponseSchema = Type.Object(
  { bi_information: Type.Optional(Type.Array(BiInformationSchema)) },
  { ref: 'BiInformationResponse' },
)

export type BiInformationResponse = Static<typeof BiInformationResponseSchema>

export const WorkspaceProjectUserCountSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(Type.String()),
    user: Type.Optional(Type.String()),
    count: Type.Optional(Type.Integer()),
  },
  { ref: 'WorkspaceProjectUserCount' },
)

export type WorkspaceProjectUserCount = Static<typeof WorkspaceProjectUserCountSchema>

export const UsageByWorkspaceProjectUserResponseSchema = Type.Object(
  { breakdown: Type.Optional(Type.Array(WorkspaceProjectUserCountSchema)) },
  { ref: 'UsageByWorkspaceProjectUserResponse' },
)

export type UsageByWorkspaceProjectUserResponse = Static<
  typeof UsageByWorkspaceProjectUserResponseSchema
>

export const WorkspaceSpansCountSchema = Type.Object(
  { workspace: Type.Optional(Type.String()), span_count: Type.Optional(Type.Integer()) },
  { ref: 'WorkspaceSpansCount' },
)

export type WorkspaceSpansCount = Static<typeof WorkspaceSpansCountSchema>

export const SpansCountResponseSchema = Type.Object(
  { workspaces_spans_count: Type.Optional(Type.Array(WorkspaceSpansCountSchema)) },
  { ref: 'SpansCountResponse' },
)

export type SpansCountResponse = Static<typeof SpansCountResponseSchema>

export const WorkspaceTraceCountSchema = Type.Object(
  { workspace: Type.Optional(Type.String()), trace_count: Type.Optional(Type.Integer()) },
  { ref: 'WorkspaceTraceCount' },
)

export type WorkspaceTraceCount = Static<typeof WorkspaceTraceCountSchema>

export const TraceCountResponseSchema = Type.Object(
  { workspaces_traces_count: Type.Optional(Type.Array(WorkspaceTraceCountSchema)) },
  { ref: 'TraceCountResponse' },
)

export type TraceCountResponse = Static<typeof TraceCountResponseSchema>

export const ErrorMessageWriteSchema = Type.Object(
  { errors: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ErrorMessage_Write' },
)

export type ErrorMessageWrite = Static<typeof ErrorMessageWriteSchema>

export const AgentConfigValueWriteSchema = Type.Object(
  {
    key: Type.String({ minLength: 0, maxLength: 255 }),
    value: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('string'),
      Type.Literal('integer'),
      Type.Literal('float'),
      Type.Literal('boolean'),
      Type.Literal('prompt'),
      Type.Literal('prompt_commit'),
    ]),
    description: Type.Optional(Type.String()),
  },
  { ref: 'AgentConfigValue_Write' },
)

export type AgentConfigValueWrite = Static<typeof AgentConfigValueWriteSchema>

export const AgentBlueprintWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Union([Type.Literal('blueprint'), Type.Literal('mask')]),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    values: Type.Array(AgentConfigValueWriteSchema, { minItems: 1, maxItems: 250 }),
  },
  { ref: 'AgentBlueprint_Write' },
)

export type AgentBlueprintWrite = Static<typeof AgentBlueprintWriteSchema>

export const AgentConfigCreateWriteSchema = Type.Object(
  {
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Either project_id or project_name must be provided',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'Project name. Either project_id or project_name must be provided',
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Agent config ID. Generated automatically if not provided',
      }),
    ),
    blueprint: AgentBlueprintWriteSchema,
  },
  { ref: 'AgentConfigCreate_Write' },
)

export type AgentConfigCreateWrite = Static<typeof AgentConfigCreateWriteSchema>

export const AgentConfigEnvSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    env_name: Type.String({ minLength: 0, maxLength: 50 }),
    blueprint_id: Type.String({ format: 'uuid' }),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    ended_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'AgentConfigEnv' },
)

export type AgentConfigEnv = Static<typeof AgentConfigEnvSchema>

export const AgentConfigEnvUpdateSchema = Type.Object(
  {
    project_id: Type.String({ format: 'uuid' }),
    envs: Type.Array(AgentConfigEnvSchema, { minItems: 1, maxItems: 100 }),
  },
  { ref: 'AgentConfigEnvUpdate' },
)

export type AgentConfigEnvUpdate = Static<typeof AgentConfigEnvUpdateSchema>

export const AgentConfigValuePublicSchema = Type.Object(
  {
    key: Type.String({ minLength: 0, maxLength: 255 }),
    value: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('string'),
      Type.Literal('integer'),
      Type.Literal('float'),
      Type.Literal('boolean'),
      Type.Literal('prompt'),
      Type.Literal('prompt_commit'),
    ]),
    description: Type.Optional(Type.String()),
  },
  { ref: 'AgentConfigValue_Public' },
)

export type AgentConfigValuePublic = Static<typeof AgentConfigValuePublicSchema>

export const AgentBlueprintPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Union([Type.Literal('blueprint'), Type.Literal('mask')]),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    envs: Type.Optional(Type.Array(Type.String({ readOnly: true }), { readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    values: Type.Array(AgentConfigValuePublicSchema, { minItems: 1, maxItems: 250 }),
  },
  { ref: 'AgentBlueprint_Public' },
)

export type AgentBlueprintPublic = Static<typeof AgentBlueprintPublicSchema>

export const ErrorMessagePublicSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    details: Type.Optional(Type.String()),
  },
  { ref: 'ErrorMessage_Public' },
)

export type ErrorMessagePublic = Static<typeof ErrorMessagePublicSchema>

export const AgentConfigValueHistorySchema = Type.Object(
  {
    key: Type.String({ minLength: 0, maxLength: 255 }),
    value: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('string'),
      Type.Literal('integer'),
      Type.Literal('float'),
      Type.Literal('boolean'),
      Type.Literal('prompt'),
      Type.Literal('prompt_commit'),
    ]),
    description: Type.Optional(Type.String()),
  },
  { ref: 'AgentConfigValue_History' },
)

export type AgentConfigValueHistory = Static<typeof AgentConfigValueHistorySchema>

export const AgentBlueprintHistorySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Union([Type.Literal('blueprint'), Type.Literal('mask')]),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    envs: Type.Optional(Type.Array(Type.String({ readOnly: true }), { readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    values: Type.Array(AgentConfigValueHistorySchema, { minItems: 1, maxItems: 250 }),
  },
  { ref: 'AgentBlueprint_History' },
)

export type AgentBlueprintHistory = Static<typeof AgentBlueprintHistorySchema>

export const BlueprintPageHistorySchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(AgentBlueprintHistorySchema)),
  },
  { ref: 'BlueprintPage_History' },
)

export type BlueprintPageHistory = Static<typeof BlueprintPageHistorySchema>

export const ErrorMessageHistorySchema = Type.Object(
  { errors: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ErrorMessage_History' },
)

export type ErrorMessageHistory = Static<typeof ErrorMessageHistorySchema>

export const AgentConfigRemoveValuesSchema = Type.Object(
  {
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Either project_id or project_name must be provided',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'Project name. Either project_id or project_name must be provided',
      }),
    ),
    keys: Type.Array(Type.String({ minLength: 1 }), {
      minItems: 0,
      maxItems: 250,
      uniqueItems: true,
    }),
  },
  { ref: 'AgentConfigRemoveValues' },
)

export type AgentConfigRemoveValues = Static<typeof AgentConfigRemoveValuesSchema>

export const AgentConfigEnvSetByNameSchema = Type.Object(
  { blueprint_name: Type.String() },
  { ref: 'AgentConfigEnvSetByName' },
)

export type AgentConfigEnvSetByName = Static<typeof AgentConfigEnvSetByNameSchema>

export const AgentInsightsJobSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_id: Type.String({ format: 'uuid', readOnly: true }),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], { readOnly: true }),
    ),
    auto_first_run_enrolled: Type.Optional(Type.Boolean({ readOnly: true })),
    auto_first_run_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_scan_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_failure_reason: Type.Optional(Type.String({ readOnly: true })),
    last_failure_detail: Type.Optional(Type.String({ readOnly: true })),
    last_failed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    guidance: Type.Optional(
      Type.String({
        description: 'Project guidance sent to every run; null when none',
        readOnly: true,
      }),
    ),
    guidance_updated_by: Type.Optional(
      Type.String({ description: 'Who last saved the guidance', readOnly: true }),
    ),
    guidance_updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the guidance was last saved',
        readOnly: true,
      }),
    ),
    guidance_version: Type.Optional(
      Type.Integer({
        description: 'Bumped each time the guidance text changes; 0 = never saved',
        readOnly: true,
      }),
    ),
    results_guidance_version: Type.Optional(
      Type.Integer({
        description:
          'Guidance version the current results were produced with; null = no run since guidance existed',
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AgentInsightsJob' },
)

export type AgentInsightsJob = Static<typeof AgentInsightsJobSchema>

export const AgentInsightsJobUpdateSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'New status for the job',
    }),
  },
  { ref: 'AgentInsightsJobUpdate' },
)

export type AgentInsightsJobUpdate = Static<typeof AgentInsightsJobUpdateSchema>

export const AgentInsightsGuidanceUpdateSchema = Type.Object(
  {
    guidance: Type.String({
      minLength: 0,
      maxLength: 5000,
      description: 'Project guidance for Agent Insights runs. Empty or whitespace-only clears it',
    }),
  },
  { ref: 'AgentInsightsGuidanceUpdate' },
)

export type AgentInsightsGuidanceUpdate = Static<typeof AgentInsightsGuidanceUpdateSchema>

export const AgentInsightsIssueSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    cause: Type.Optional(Type.String()),
    suggested_fix: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('resolved'), Type.Literal('closed')]),
    ),
    severity: Type.Optional(
      Type.Union([
        Type.Literal('critical'),
        Type.Literal('high'),
        Type.Literal('medium'),
        Type.Literal('low'),
      ]),
    ),
    traces_query: Type.Optional(Type.String()),
    total_occurrences: Type.Optional(
      Type.Integer({ description: 'SUM(count) over the requested window' }),
    ),
    latest_count: Type.Optional(
      Type.Integer({
        description:
          "Occurrences on the latest report day in the window only. The issue's description/cause narrate that most recent run, so this is the count consistent with them; totalOccurrences instead sums every day in the window.",
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'SUM(total_count) over the requested window' }),
    ),
    users_impacted: Type.Optional(
      Type.Integer({ description: 'SUM(users_impacted) over the requested window' }),
    ),
    total_users: Type.Optional(
      Type.Integer({ description: 'SUM(total_users) over the requested window' }),
    ),
    first_seen: Type.Optional(
      Type.String({ format: 'date', description: 'MIN(report_day) in the requested window' }),
    ),
    last_seen: Type.Optional(
      Type.String({ format: 'date', description: 'MAX(report_day) in the requested window' }),
    ),
    days_reported: Type.Optional(
      Type.Integer({ description: 'COUNT(DISTINCT report_day) in the requested window' }),
    ),
    close_note: Type.Optional(
      Type.String({
        description:
          "The team's reason for closing the issue as not useful; set only while status is closed",
      }),
    ),
    status_changed_by: Type.Optional(Type.String({ description: 'Who last changed the status' })),
    status_changed_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the status was last changed' }),
    ),
    created_by: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_updated_by: Type.Optional(Type.String()),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AgentInsightsIssue' },
)

export type AgentInsightsIssue = Static<typeof AgentInsightsIssueSchema>

export const AgentInsightsIssuePageSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(AgentInsightsIssueSchema)),
  },
  { ref: 'AgentInsightsIssuePage' },
)

export type AgentInsightsIssuePage = Static<typeof AgentInsightsIssuePageSchema>

export const AgentInsightsIssueDetailSchema = Type.Object(
  {
    report_day: Type.Optional(Type.String({ format: 'date' })),
    count: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
    users_impacted: Type.Optional(Type.Integer()),
    total_users: Type.Optional(Type.Integer()),
    metadata: Type.Optional(JsonNodeSchema),
  },
  {
    ref: 'AgentInsightsIssueDetail',
    description: 'Per-day breakdown within the requested window, ordered by report_day ascending',
  },
)

export type AgentInsightsIssueDetail = Static<typeof AgentInsightsIssueDetailSchema>

export const AgentInsightsIssueWithDetailsSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    cause: Type.Optional(Type.String()),
    suggested_fix: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('resolved'), Type.Literal('closed')]),
    ),
    severity: Type.Optional(
      Type.Union([
        Type.Literal('critical'),
        Type.Literal('high'),
        Type.Literal('medium'),
        Type.Literal('low'),
      ]),
    ),
    traces_query: Type.Optional(Type.String()),
    close_note: Type.Optional(
      Type.String({
        description:
          "The team's reason for closing the issue as not useful; set only while status is closed",
      }),
    ),
    status_changed_by: Type.Optional(Type.String({ description: 'Who last changed the status' })),
    status_changed_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the status was last changed' }),
    ),
    created_by: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_updated_by: Type.Optional(Type.String()),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    details: Type.Optional(
      Type.Array(AgentInsightsIssueDetailSchema, {
        description:
          'Per-day breakdown within the requested window, ordered by report_day ascending',
      }),
    ),
  },
  { ref: 'AgentInsightsIssueWithDetails' },
)

export type AgentInsightsIssueWithDetails = Static<typeof AgentInsightsIssueWithDetailsSchema>

export const ReportedIssueSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 0, maxLength: 255 }),
    description: Type.Optional(Type.String()),
    cause: Type.Optional(Type.String()),
    suggested_fix: Type.Optional(Type.String()),
    traces_query: Type.Optional(Type.String()),
    severity: Type.Union([
      Type.Literal('critical'),
      Type.Literal('high'),
      Type.Literal('medium'),
      Type.Literal('low'),
    ]),
    count: Type.Integer(),
    total_count: Type.Integer(),
    users_impacted: Type.Integer(),
    total_users: Type.Integer(),
    metadata: Type.Optional(JsonNodeSchema),
  },
  { ref: 'ReportedIssue' },
)

export type ReportedIssue = Static<typeof ReportedIssueSchema>

export const AgentInsightsReportSchema = Type.Object(
  {
    project_id: Type.String({ format: 'uuid' }),
    report_day: Type.String({ format: 'date' }),
    issues: Type.Array(ReportedIssueSchema),
  },
  { ref: 'AgentInsightsReport' },
)

export type AgentInsightsReport = Static<typeof AgentInsightsReportSchema>

export const AgentInsightsIssueUpdateSchema = Type.Object(
  {
    project_id: Type.String({ format: 'uuid' }),
    status: Type.Union([Type.Literal('open'), Type.Literal('resolved'), Type.Literal('closed')]),
    close_note: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 500,
        description:
          'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
      }),
    ),
  },
  { ref: 'AgentInsightsIssueUpdate' },
)

export type AgentInsightsIssueUpdate = Static<typeof AgentInsightsIssueUpdateSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    url: Type.String({ minLength: 1 }),
    secret_token: Type.Optional(Type.String({ minLength: 0, maxLength: 250 })),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const AlertTriggerConfigSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    alert_trigger_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    type: Type.Union([
      Type.Literal('scope:project'),
      Type.Literal('threshold:feedback_score'),
      Type.Literal('threshold:cost'),
      Type.Literal('threshold:latency'),
      Type.Literal('threshold:errors'),
      Type.Literal('filter:guardrail_type'),
    ]),
    config_value: Type.Optional(Type.Record(Type.String(), Type.String())),
    group_index: Type.Optional(
      Type.Integer({
        description:
          'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AlertTriggerConfig' },
)

export type AlertTriggerConfig = Static<typeof AlertTriggerConfigSchema>

export const AlertTriggerSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    alert_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    event_type: Type.Union([
      Type.Literal('trace:errors'),
      Type.Literal('trace:feedback_score'),
      Type.Literal('trace_thread:feedback_score'),
      Type.Literal('prompt:created'),
      Type.Literal('prompt:committed'),
      Type.Literal('trace:guardrails_triggered'),
      Type.Literal('prompt:deleted'),
      Type.Literal('experiment:finished'),
      Type.Literal('trace:cost'),
      Type.Literal('trace:latency'),
    ]),
    trigger_configs: Type.Optional(Type.Array(AlertTriggerConfigSchema)),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AlertTrigger' },
)

export type AlertTrigger = Static<typeof AlertTriggerSchema>

export const AlertSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    enabled: Type.Optional(Type.Boolean()),
    alert_type: Type.Optional(
      Type.Union([Type.Literal('general'), Type.Literal('slack'), Type.Literal('pagerduty')]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    custom_fields: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
        }),
        {
          description:
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
        },
      ),
    ),
    webhook: WebhookSchema,
    triggers: Type.Optional(Type.Array(AlertTriggerSchema)),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      }),
    ),
  },
  { ref: 'Alert' },
)

export type Alert = Static<typeof AlertSchema>

export const AlertTriggerConfigWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Union([
      Type.Literal('scope:project'),
      Type.Literal('threshold:feedback_score'),
      Type.Literal('threshold:cost'),
      Type.Literal('threshold:latency'),
      Type.Literal('threshold:errors'),
      Type.Literal('filter:guardrail_type'),
    ]),
    config_value: Type.Optional(Type.Record(Type.String(), Type.String())),
    group_index: Type.Optional(
      Type.Integer({
        description:
          'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      }),
    ),
  },
  { ref: 'AlertTriggerConfig_Write' },
)

export type AlertTriggerConfigWrite = Static<typeof AlertTriggerConfigWriteSchema>

export const AlertTriggerWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    event_type: Type.Union([
      Type.Literal('trace:errors'),
      Type.Literal('trace:feedback_score'),
      Type.Literal('trace_thread:feedback_score'),
      Type.Literal('prompt:created'),
      Type.Literal('prompt:committed'),
      Type.Literal('trace:guardrails_triggered'),
      Type.Literal('prompt:deleted'),
      Type.Literal('experiment:finished'),
      Type.Literal('trace:cost'),
      Type.Literal('trace:latency'),
    ]),
    trigger_configs: Type.Optional(Type.Array(AlertTriggerConfigWriteSchema)),
  },
  { ref: 'AlertTrigger_Write' },
)

export type AlertTriggerWrite = Static<typeof AlertTriggerWriteSchema>

export const WebhookWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    url: Type.String({ minLength: 1 }),
    secret_token: Type.Optional(Type.String({ minLength: 0, maxLength: 250 })),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'Webhook_Write' },
)

export type WebhookWrite = Static<typeof WebhookWriteSchema>

export const AlertWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    enabled: Type.Optional(Type.Boolean()),
    alert_type: Type.Optional(
      Type.Union([Type.Literal('general'), Type.Literal('slack'), Type.Literal('pagerduty')]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    custom_fields: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
        }),
        {
          description:
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
        },
      ),
    ),
    webhook: WebhookWriteSchema,
    triggers: Type.Optional(Type.Array(AlertTriggerWriteSchema)),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      }),
    ),
  },
  { ref: 'Alert_Write' },
)

export type AlertWrite = Static<typeof AlertWriteSchema>

export const BatchDeleteSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
  },
  { ref: 'BatchDelete' },
)

export type BatchDelete = Static<typeof BatchDeleteSchema>

export const WebhookPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    url: Type.String({ minLength: 1 }),
    secret_token: Type.Optional(Type.String({ minLength: 0, maxLength: 250 })),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Webhook_Public' },
)

export type WebhookPublic = Static<typeof WebhookPublicSchema>

export const AlertTriggerConfigPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    alert_trigger_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    type: Type.Union([
      Type.Literal('scope:project'),
      Type.Literal('threshold:feedback_score'),
      Type.Literal('threshold:cost'),
      Type.Literal('threshold:latency'),
      Type.Literal('threshold:errors'),
      Type.Literal('filter:guardrail_type'),
    ]),
    config_value: Type.Optional(Type.Record(Type.String(), Type.String())),
    group_index: Type.Optional(
      Type.Integer({
        description:
          'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AlertTriggerConfig_Public' },
)

export type AlertTriggerConfigPublic = Static<typeof AlertTriggerConfigPublicSchema>

export const AlertTriggerPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    alert_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    event_type: Type.Union([
      Type.Literal('trace:errors'),
      Type.Literal('trace:feedback_score'),
      Type.Literal('trace_thread:feedback_score'),
      Type.Literal('prompt:created'),
      Type.Literal('prompt:committed'),
      Type.Literal('trace:guardrails_triggered'),
      Type.Literal('prompt:deleted'),
      Type.Literal('experiment:finished'),
      Type.Literal('trace:cost'),
      Type.Literal('trace:latency'),
    ]),
    trigger_configs: Type.Optional(Type.Array(AlertTriggerConfigPublicSchema)),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AlertTrigger_Public' },
)

export type AlertTriggerPublic = Static<typeof AlertTriggerPublicSchema>

export const AlertPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    enabled: Type.Optional(Type.Boolean()),
    alert_type: Type.Optional(
      Type.Union([Type.Literal('general'), Type.Literal('slack'), Type.Literal('pagerduty')]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    custom_fields: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
        }),
        {
          description:
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
        },
      ),
    ),
    webhook: WebhookPublicSchema,
    triggers: Type.Optional(Type.Array(AlertTriggerPublicSchema)),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      }),
    ),
  },
  { ref: 'Alert_Public' },
)

export type AlertPublic = Static<typeof AlertPublicSchema>

export const AlertPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(AlertPublicSchema)),
    sortable_by: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AlertPage_Public' },
)

export type AlertPagePublic = Static<typeof AlertPagePublicSchema>

export const WebhookExamplesSchema = Type.Object(
  { response_examples: Type.Optional(Type.Record(Type.String(), Type.Object({}))) },
  { ref: 'WebhookExamples' },
)

export type WebhookExamples = Static<typeof WebhookExamplesSchema>

export const WebhookTestResultSchema = Type.Object(
  {
    status: Type.Optional(Type.Union([Type.Literal('success'), Type.Literal('failure')])),
    status_code: Type.Optional(Type.Integer()),
    request_body: Type.Optional(Type.String()),
    error_message: Type.Optional(Type.String()),
  },
  { ref: 'WebhookTestResult' },
)

export type WebhookTestResult = Static<typeof WebhookTestResultSchema>

export const AnnotationQueueItemIdsSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
  },
  { ref: 'AnnotationQueueItemIds' },
)

export type AnnotationQueueItemIds = Static<typeof AnnotationQueueItemIdsSchema>

export const AutomationFilterSchema = Type.Object(
  {
    field: Type.String({
      minLength: 1,
      description:
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    }),
    operator: Type.Union([
      Type.Literal('contains'),
      Type.Literal('not_contains'),
      Type.Literal('starts_with'),
      Type.Literal('ends_with'),
      Type.Literal('='),
      Type.Literal('!='),
      Type.Literal('>'),
      Type.Literal('>='),
      Type.Literal('<'),
      Type.Literal('<='),
      Type.Literal('is_empty'),
      Type.Literal('is_not_empty'),
      Type.Literal('in'),
      Type.Literal('not_in'),
    ]),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  {
    ref: 'AutomationFilter',
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  },
)

export type AutomationFilter = Static<typeof AutomationFilterSchema>

export const AnnotationQueueAutomationSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    filter_groups: Type.Optional(
      Type.Array(
        Type.Array(AutomationFilterSchema, {
          minItems: 0,
          maxItems: 50,
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        }),
        {
          minItems: 0,
          maxItems: 5,
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        },
      ),
    ),
    max_items_in_queue: Type.Optional(Type.Integer()),
    clear_max_items_in_queue: Type.Optional(
      Type.Boolean({
        description: 'When true, removes the item ceiling so automation adds without bound',
      }),
    ),
  },
  { ref: 'AnnotationQueueAutomation' },
)

export type AnnotationQueueAutomation = Static<typeof AnnotationQueueAutomationSchema>

export const AnnotationQueueAnnotatorViewSchema = Type.Object(
  {
    html: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 200000,
        description:
          'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      }),
    ),
    kit_version: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1,
        description: 'Version of the view kit the html was written for',
      }),
    ),
    summary: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1000,
        description: 'What annotators see in the view, in one or two sentences',
      }),
    ),
  },
  { ref: 'AnnotationQueueAnnotatorView' },
)

export type AnnotationQueueAnnotatorView = Static<typeof AnnotationQueueAnnotatorViewSchema>

export const AnnotationQueueReviewerSchema = Type.Object(
  { username: Type.Optional(Type.String()), status: Type.Optional(Type.Integer()) },
  { ref: 'AnnotationQueueReviewer', readOnly: true },
)

export type AnnotationQueueReviewer = Static<typeof AnnotationQueueReviewerSchema>

export const FeedbackScoreAverageSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), value: Type.Number() },
  { ref: 'FeedbackScoreAverage' },
)

export type FeedbackScoreAverage = Static<typeof FeedbackScoreAverageSchema>

export const AnnotationQueueSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_id: Type.String({ format: 'uuid' }),
    project_name: Type.Optional(Type.String({ readOnly: true })),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(Type.String()),
    instructions: Type.Optional(Type.String()),
    scope: Type.Union([Type.Literal('trace'), Type.Literal('thread')]),
    comments_enabled: Type.Optional(Type.Boolean()),
    feedback_definition_names: Type.Optional(Type.Array(Type.String())),
    annotators_per_item: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000 })),
    lock_timeout_seconds: Type.Optional(Type.Integer({ minimum: 1, maximum: 3600 })),
    automation: Type.Optional(AnnotationQueueAutomationSchema),
    annotator_view: Type.Optional(AnnotationQueueAnnotatorViewSchema),
    reviewers: Type.Optional(Type.Array(AnnotationQueueReviewerSchema, { readOnly: true })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreAverageSchema, { readOnly: true })),
    items_count: Type.Optional(Type.Integer({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AnnotationQueue', description: 'List of annotation queues to create' },
)

export type AnnotationQueue = Static<typeof AnnotationQueueSchema>

export const AnnotationQueueAnnotatorViewWriteSchema = Type.Object(
  {
    html: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 200000,
        description:
          'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      }),
    ),
    kit_version: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1,
        description: 'Version of the view kit the html was written for',
      }),
    ),
    summary: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1000,
        description: 'What annotators see in the view, in one or two sentences',
      }),
    ),
  },
  { ref: 'AnnotationQueueAnnotatorView_Write' },
)

export type AnnotationQueueAnnotatorViewWrite = Static<
  typeof AnnotationQueueAnnotatorViewWriteSchema
>

export const AutomationFilterWriteSchema = Type.Object(
  {
    field: Type.String({
      minLength: 1,
      description:
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    }),
    operator: Type.Union([
      Type.Literal('contains'),
      Type.Literal('not_contains'),
      Type.Literal('starts_with'),
      Type.Literal('ends_with'),
      Type.Literal('='),
      Type.Literal('!='),
      Type.Literal('>'),
      Type.Literal('>='),
      Type.Literal('<'),
      Type.Literal('<='),
      Type.Literal('is_empty'),
      Type.Literal('is_not_empty'),
      Type.Literal('in'),
      Type.Literal('not_in'),
    ]),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  {
    ref: 'AutomationFilter_Write',
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  },
)

export type AutomationFilterWrite = Static<typeof AutomationFilterWriteSchema>

export const AnnotationQueueAutomationWriteSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    filter_groups: Type.Optional(
      Type.Array(
        Type.Array(AutomationFilterWriteSchema, {
          minItems: 0,
          maxItems: 50,
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        }),
        {
          minItems: 0,
          maxItems: 5,
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        },
      ),
    ),
    max_items_in_queue: Type.Optional(Type.Integer()),
    clear_max_items_in_queue: Type.Optional(
      Type.Boolean({
        description: 'When true, removes the item ceiling so automation adds without bound',
      }),
    ),
  },
  { ref: 'AnnotationQueueAutomation_Write' },
)

export type AnnotationQueueAutomationWrite = Static<typeof AnnotationQueueAutomationWriteSchema>

export const AnnotationQueueWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_id: Type.String({ format: 'uuid' }),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(Type.String()),
    instructions: Type.Optional(Type.String()),
    scope: Type.Union([Type.Literal('trace'), Type.Literal('thread')]),
    comments_enabled: Type.Optional(Type.Boolean()),
    feedback_definition_names: Type.Optional(Type.Array(Type.String())),
    annotators_per_item: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000 })),
    lock_timeout_seconds: Type.Optional(Type.Integer({ minimum: 1, maximum: 3600 })),
    automation: Type.Optional(AnnotationQueueAutomationWriteSchema),
    annotator_view: Type.Optional(AnnotationQueueAnnotatorViewWriteSchema),
  },
  { ref: 'AnnotationQueue_Write', description: 'List of annotation queues to create' },
)

export type AnnotationQueueWrite = Static<typeof AnnotationQueueWriteSchema>

export const AnnotationQueueBatchSchema = Type.Object(
  {
    annotation_queues: Type.Array(AnnotationQueueSchema, {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
      description: 'List of annotation queues to create',
    }),
  },
  { ref: 'AnnotationQueueBatch', description: 'Batch of annotation queues to create' },
)

export type AnnotationQueueBatch = Static<typeof AnnotationQueueBatchSchema>

export const AnnotationQueueBatchWriteSchema = Type.Object(
  {
    annotation_queues: Type.Array(AnnotationQueueWriteSchema, {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
      description: 'List of annotation queues to create',
    }),
  },
  { ref: 'AnnotationQueueBatch_Write', description: 'Batch of annotation queues to create' },
)

export type AnnotationQueueBatchWrite = Static<typeof AnnotationQueueBatchWriteSchema>

export const AnnotationQueueAnnotatorViewPublicSchema = Type.Object(
  {
    html: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 200000,
        description:
          'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      }),
    ),
    kit_version: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1,
        description: 'Version of the view kit the html was written for',
      }),
    ),
    summary: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1000,
        description: 'What annotators see in the view, in one or two sentences',
      }),
    ),
  },
  { ref: 'AnnotationQueueAnnotatorView_Public' },
)

export type AnnotationQueueAnnotatorViewPublic = Static<
  typeof AnnotationQueueAnnotatorViewPublicSchema
>

export const AutomationFilterPublicSchema = Type.Object(
  {
    field: Type.String({
      minLength: 1,
      description:
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    }),
    operator: Type.Union([
      Type.Literal('contains'),
      Type.Literal('not_contains'),
      Type.Literal('starts_with'),
      Type.Literal('ends_with'),
      Type.Literal('='),
      Type.Literal('!='),
      Type.Literal('>'),
      Type.Literal('>='),
      Type.Literal('<'),
      Type.Literal('<='),
      Type.Literal('is_empty'),
      Type.Literal('is_not_empty'),
      Type.Literal('in'),
      Type.Literal('not_in'),
    ]),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  {
    ref: 'AutomationFilter_Public',
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  },
)

export type AutomationFilterPublic = Static<typeof AutomationFilterPublicSchema>

export const AnnotationQueueAutomationPublicSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    filter_groups: Type.Optional(
      Type.Array(
        Type.Array(AutomationFilterPublicSchema, {
          minItems: 0,
          maxItems: 50,
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        }),
        {
          minItems: 0,
          maxItems: 5,
          description:
            'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
        },
      ),
    ),
    max_items_in_queue: Type.Optional(Type.Integer()),
  },
  { ref: 'AnnotationQueueAutomation_Public' },
)

export type AnnotationQueueAutomationPublic = Static<typeof AnnotationQueueAutomationPublicSchema>

export const AnnotationQueueReviewerPublicSchema = Type.Object(
  { username: Type.Optional(Type.String()), status: Type.Optional(Type.Integer()) },
  { ref: 'AnnotationQueueReviewer_Public', readOnly: true },
)

export type AnnotationQueueReviewerPublic = Static<typeof AnnotationQueueReviewerPublicSchema>

export const FeedbackScoreAveragePublicSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), value: Type.Number() },
  { ref: 'FeedbackScoreAverage_Public', readOnly: true },
)

export type FeedbackScoreAveragePublic = Static<typeof FeedbackScoreAveragePublicSchema>

export const AnnotationQueuePublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_id: Type.String({ format: 'uuid' }),
    project_name: Type.Optional(Type.String({ readOnly: true })),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(Type.String()),
    instructions: Type.Optional(Type.String()),
    scope: Type.Union([Type.Literal('trace'), Type.Literal('thread')]),
    comments_enabled: Type.Optional(Type.Boolean()),
    feedback_definition_names: Type.Optional(Type.Array(Type.String())),
    annotators_per_item: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000 })),
    lock_timeout_seconds: Type.Optional(Type.Integer({ minimum: 1, maximum: 3600 })),
    automation: Type.Optional(AnnotationQueueAutomationPublicSchema),
    annotator_view: Type.Optional(AnnotationQueueAnnotatorViewPublicSchema),
    reviewers: Type.Optional(Type.Array(AnnotationQueueReviewerPublicSchema, { readOnly: true })),
    feedback_scores: Type.Optional(
      Type.Array(FeedbackScoreAveragePublicSchema, { readOnly: true }),
    ),
    items_count: Type.Optional(Type.Integer({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AnnotationQueue_Public' },
)

export type AnnotationQueuePublic = Static<typeof AnnotationQueuePublicSchema>

export const AnnotationQueuePagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(AnnotationQueuePublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AnnotationQueuePage_Public' },
)

export type AnnotationQueuePagePublic = Static<typeof AnnotationQueuePagePublicSchema>

export const ItemLockInfoSchema = Type.Object(
  {
    active_locks: Type.Optional(Type.Integer()),
    locked_by: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ItemLockInfo' },
)

export type ItemLockInfo = Static<typeof ItemLockInfoSchema>

export const LocksResponseSchema = Type.Object(
  { locks: Type.Optional(Type.Record(Type.String(), ItemLockInfoSchema)) },
  { ref: 'LocksResponse' },
)

export type LocksResponse = Static<typeof LocksResponseSchema>

export const LockResponseSchema = Type.Object(
  {
    acquired: Type.Optional(Type.Boolean()),
    item_id: Type.Optional(Type.String({ format: 'uuid' })),
    locked_by: Type.Optional(Type.String()),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'LockResponse' },
)

export type LockResponse = Static<typeof LockResponseSchema>

export const AnnotationQueueItemPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    source: Type.Optional(Type.Union([Type.Literal('manual'), Type.Literal('automated')])),
  },
  { ref: 'AnnotationQueueItem_Public' },
)

export type AnnotationQueueItemPublic = Static<typeof AnnotationQueueItemPublicSchema>

export const AnnotationQueueItemsPublicSchema = Type.Object(
  { content: Type.Optional(Type.Array(AnnotationQueueItemPublicSchema)) },
  { ref: 'AnnotationQueueItems_Public' },
)

export type AnnotationQueueItemsPublic = Static<typeof AnnotationQueueItemsPublicSchema>

export const AnnotationQueueItemIdsPublicSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
  },
  { ref: 'AnnotationQueueItemIds_Public' },
)

export type AnnotationQueueItemIdsPublic = Static<typeof AnnotationQueueItemIdsPublicSchema>

export const AnnotationQueueUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    description: Type.Optional(Type.String()),
    instructions: Type.Optional(Type.String()),
    comments_enabled: Type.Optional(Type.Boolean()),
    feedback_definition_names: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
    annotators_per_item: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000 })),
    lock_timeout_seconds: Type.Optional(Type.Integer({ minimum: 1, maximum: 3600 })),
    automation: Type.Optional(AnnotationQueueAutomationSchema),
    annotator_view: Type.Optional(AnnotationQueueAnnotatorViewSchema),
  },
  { ref: 'AnnotationQueueUpdate' },
)

export type AnnotationQueueUpdate = Static<typeof AnnotationQueueUpdateSchema>

export const AssertionResultBatchItemSchema = Type.Object(
  {
    entity_id: Type.String({ format: 'uuid' }),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    status: Type.Union([Type.Literal('passed'), Type.Literal('failed')]),
    reason: Type.Optional(Type.String()),
    source: Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
  },
  { ref: 'AssertionResultBatchItem' },
)

export type AssertionResultBatchItem = Static<typeof AssertionResultBatchItemSchema>

export const AssertionResultBatchSchema = Type.Object(
  {
    entity_type: Type.Union([Type.Literal('TRACE'), Type.Literal('SPAN'), Type.Literal('THREAD')]),
    assertion_results: Type.Array(AssertionResultBatchItemSchema, { minItems: 1, maxItems: 1000 }),
  },
  { ref: 'AssertionResultBatch' },
)

export type AssertionResultBatch = Static<typeof AssertionResultBatchSchema>

export const AttachmentSchema = Type.Object(
  {
    link: Type.Optional(Type.String()),
    file_name: Type.String(),
    file_size: Type.Integer(),
    mime_type: Type.String(),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AttachmentPageSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(AttachmentSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AttachmentPage' },
)

export type AttachmentPage = Static<typeof AttachmentPageSchema>

export const MultipartUploadPartSchema = Type.Object(
  { e_tag: Type.String({ minLength: 1 }), part_number: Type.Integer() },
  { ref: 'MultipartUploadPart' },
)

export type MultipartUploadPart = Static<typeof MultipartUploadPartSchema>

export const CompleteMultipartUploadRequestSchema = Type.Object(
  {
    file_name: Type.String({ minLength: 1 }),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    entity_type: Type.Union([Type.Literal('trace'), Type.Literal('span')]),
    entity_id: Type.String({ format: 'uuid' }),
    container_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    file_size: Type.Integer(),
    mime_type: Type.Optional(Type.String()),
    upload_id: Type.String({ minLength: 1 }),
    uploaded_file_parts: Type.Array(MultipartUploadPartSchema, { minItems: 1 }),
  },
  { ref: 'CompleteMultipartUploadRequest' },
)

export type CompleteMultipartUploadRequest = Static<typeof CompleteMultipartUploadRequestSchema>

export const DeleteAttachmentsRequestSchema = Type.Object(
  {
    file_names: Type.Array(Type.String(), { uniqueItems: true }),
    entity_type: Type.Union([Type.Literal('trace'), Type.Literal('span')]),
    entity_id: Type.String({ format: 'uuid' }),
    container_id: Type.String({ format: 'uuid' }),
  },
  { ref: 'DeleteAttachmentsRequest' },
)

export type DeleteAttachmentsRequest = Static<typeof DeleteAttachmentsRequestSchema>

export const StartMultipartUploadResponseSchema = Type.Object(
  { upload_id: Type.String({ minLength: 1 }), pre_sign_urls: Type.Array(Type.String()) },
  { ref: 'StartMultipartUploadResponse' },
)

export type StartMultipartUploadResponse = Static<typeof StartMultipartUploadResponseSchema>

export const StartMultipartUploadRequestSchema = Type.Object(
  {
    file_name: Type.String({ minLength: 1 }),
    num_of_file_parts: Type.Integer(),
    mime_type: Type.Optional(Type.String()),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    entity_type: Type.Union([Type.Literal('trace'), Type.Literal('span')]),
    entity_id: Type.String({ format: 'uuid' }),
    container_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    path: Type.String({ minLength: 1 }),
  },
  { ref: 'StartMultipartUploadRequest' },
)

export type StartMultipartUploadRequest = Static<typeof StartMultipartUploadRequestSchema>

export const AuthDetailsHolderSchema = Type.Object({}, { ref: 'AuthDetailsHolder' })

export type AuthDetailsHolder = Static<typeof AuthDetailsHolderSchema>

export const WorkspaceNameHolderSchema = Type.Object(
  { workspace_name: Type.Optional(Type.String()) },
  { ref: 'WorkspaceNameHolder' },
)

export type WorkspaceNameHolder = Static<typeof WorkspaceNameHolderSchema>

export const AudioUrlSchema = Type.Object({ url: Type.String() }, { ref: 'AudioUrl' })

export type AudioUrl = Static<typeof AudioUrlSchema>

export const ProjectReferenceSchema = Type.Object(
  {
    project_id: Type.String({ format: 'uuid', description: 'Project ID' }),
    project_name: Type.String({ description: 'Project name' }),
  },
  { ref: 'ProjectReference', description: 'Project reference with ID and name', readOnly: true },
)

export type ProjectReference = Static<typeof ProjectReferenceSchema>

export const AutomationRuleEvaluatorSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Primary project ID (legacy field for backwards compatibility)',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        description: 'Primary project name (legacy field for backwards compatibility)',
        readOnly: true,
      }),
    ),
    projects: Type.Optional(
      Type.Array(ProjectReferenceSchema, {
        uniqueItems: true,
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      }),
    ),
    project_ids: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          description: 'Project IDs for write operations (used when creating/updating rules)',
        }),
        {
          uniqueItems: true,
          description: 'Project IDs for write operations (used when creating/updating rules)',
        },
      ),
    ),
    name: Type.String({ minLength: 0, maxLength: 150 }),
    sampling_rate: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    trigger_scope: Type.Optional(
      Type.Union([Type.Literal('production'), Type.Literal('experiment'), Type.Literal('both')], {
        description:
          "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Union([
      Type.Literal('llm_as_judge'),
      Type.Literal('user_defined_metric_python'),
      Type.Literal('trace_thread_llm_as_judge'),
      Type.Literal('trace_thread_user_defined_metric_python'),
      Type.Literal('span_llm_as_judge'),
      Type.Literal('span_user_defined_metric_python'),
    ]),
    action: Type.Union([Type.Literal('evaluator'), Type.Literal('annotation_queue_router')]),
  },
  { ref: 'AutomationRuleEvaluator' },
)

export type AutomationRuleEvaluator = Static<typeof AutomationRuleEvaluatorSchema>

export const TraceFilterSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'TraceFilter' },
)

export type TraceFilter = Static<typeof TraceFilterSchema>

export const LlmAsJudgeModelParametersSchema = Type.Object(
  {
    name: Type.String(),
    temperature: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    custom_parameters: Type.Optional(JsonNodeSchema),
    api: Type.Optional(Type.Literal('decisions')),
  },
  { ref: 'LlmAsJudgeModelParameters' },
)

export type LlmAsJudgeModelParameters = Static<typeof LlmAsJudgeModelParametersSchema>

export const ImageUrlSchema = Type.Object(
  { url: Type.String(), detail: Type.Optional(Type.String()) },
  { ref: 'ImageUrl' },
)

export type ImageUrl = Static<typeof ImageUrlSchema>

export const VideoUrlSchema = Type.Object({ url: Type.String() }, { ref: 'VideoUrl' })

export type VideoUrl = Static<typeof VideoUrlSchema>

export const LlmAsJudgeMessageContentSchema = Type.Object(
  {
    type: Type.String(),
    text: Type.Optional(Type.String()),
    image_url: Type.Optional(ImageUrlSchema),
    video_url: Type.Optional(VideoUrlSchema),
    audio_url: Type.Optional(AudioUrlSchema),
  },
  { ref: 'LlmAsJudgeMessageContent' },
)

export type LlmAsJudgeMessageContent = Static<typeof LlmAsJudgeMessageContentSchema>

export const LlmAsJudgeMessageSchema = Type.Object(
  {
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('USER'),
      Type.Literal('AI'),
      Type.Literal('TOOL_EXECUTION_RESULT'),
      Type.Literal('CUSTOM'),
    ]),
    content: Type.Optional(Type.String()),
    content_array: Type.Optional(Type.Array(LlmAsJudgeMessageContentSchema)),
    string_content: Type.Optional(Type.Boolean()),
    structured_content: Type.Optional(Type.Boolean()),
  },
  { ref: 'LlmAsJudgeMessage' },
)

export type LlmAsJudgeMessage = Static<typeof LlmAsJudgeMessageSchema>

export const LlmAsJudgeOutputSchemaSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Union([Type.Literal('BOOLEAN'), Type.Literal('INTEGER'), Type.Literal('DOUBLE')]),
    description: Type.String(),
  },
  { ref: 'LlmAsJudgeOutputSchema' },
)

export type LlmAsJudgeOutputSchema = Static<typeof LlmAsJudgeOutputSchemaSchema>

export const LlmAsJudgeCodeSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersSchema,
    messages: Type.Array(LlmAsJudgeMessageSchema),
    variables: Type.Record(Type.String(), Type.String()),
    schema: Type.Array(LlmAsJudgeOutputSchemaSchema),
    max_cost_usd: Type.Optional(Type.Number()),
  },
  { ref: 'LlmAsJudgeCode' },
)

export type LlmAsJudgeCode = Static<typeof LlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorLlmAsJudgeSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceFilterSchema)),
      code: Type.Optional(LlmAsJudgeCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorLlmAsJudge' },
)

export type AutomationRuleEvaluatorLlmAsJudge = Static<
  typeof AutomationRuleEvaluatorLlmAsJudgeSchema
>

export const SpanFilterSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'SpanFilter' },
)

export type SpanFilter = Static<typeof SpanFilterSchema>

export const SpanLlmAsJudgeCodeSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersSchema,
    messages: Type.Array(LlmAsJudgeMessageSchema),
    variables: Type.Record(Type.String(), Type.String()),
    schema: Type.Array(LlmAsJudgeOutputSchemaSchema),
  },
  { ref: 'SpanLlmAsJudgeCode' },
)

export type SpanLlmAsJudgeCode = Static<typeof SpanLlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgeSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(SpanFilterSchema)),
      code: Type.Optional(SpanLlmAsJudgeCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorSpanLlmAsJudge' },
)

export type AutomationRuleEvaluatorSpanLlmAsJudge = Static<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeSchema
>

export const SpanUserDefinedMetricPythonCodeSchema = Type.Object(
  {
    metric: Type.String(),
    arguments: Type.Record(Type.String(), Type.String(), { minProperties: 1 }),
  },
  { ref: 'SpanUserDefinedMetricPythonCode' },
)

export type SpanUserDefinedMetricPythonCode = Static<typeof SpanUserDefinedMetricPythonCodeSchema>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(SpanFilterSchema)),
      code: Type.Optional(SpanUserDefinedMetricPythonCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorSpanUserDefinedMetricPython' },
)

export type AutomationRuleEvaluatorSpanUserDefinedMetricPython = Static<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema
>

export const TraceThreadFilterSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'TraceThreadFilter' },
)

export type TraceThreadFilter = Static<typeof TraceThreadFilterSchema>

export const TraceThreadLlmAsJudgeCodeSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersSchema,
    messages: Type.Array(LlmAsJudgeMessageSchema),
    schema: Type.Array(LlmAsJudgeOutputSchemaSchema),
    max_cost_usd: Type.Optional(Type.Number()),
  },
  { ref: 'TraceThreadLlmAsJudgeCode' },
)

export type TraceThreadLlmAsJudgeCode = Static<typeof TraceThreadLlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceThreadFilterSchema)),
      code: Type.Optional(TraceThreadLlmAsJudgeCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorTraceThreadLlmAsJudge' },
)

export type AutomationRuleEvaluatorTraceThreadLlmAsJudge = Static<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema
>

export const TraceThreadUserDefinedMetricPythonCodeSchema = Type.Object(
  { metric: Type.String() },
  { ref: 'TraceThreadUserDefinedMetricPythonCode' },
)

export type TraceThreadUserDefinedMetricPythonCode = Static<
  typeof TraceThreadUserDefinedMetricPythonCodeSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceThreadFilterSchema)),
      code: Type.Optional(TraceThreadUserDefinedMetricPythonCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython' },
)

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython = Static<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema
>

export const UserDefinedMetricPythonCodeSchema = Type.Object(
  {
    metric: Type.String(),
    arguments: Type.Record(Type.String(), Type.String(), { minProperties: 1 }),
  },
  { ref: 'UserDefinedMetricPythonCode' },
)

export type UserDefinedMetricPythonCode = Static<typeof UserDefinedMetricPythonCodeSchema>

export const AutomationRuleEvaluatorUserDefinedMetricPythonSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceFilterSchema)),
      code: Type.Optional(UserDefinedMetricPythonCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUserDefinedMetricPython' },
)

export type AutomationRuleEvaluatorUserDefinedMetricPython = Static<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonSchema
>

export const AudioUrlWriteSchema = Type.Object({ url: Type.String() }, { ref: 'AudioUrl_Write' })

export type AudioUrlWrite = Static<typeof AudioUrlWriteSchema>

export const AutomationRuleEvaluatorWriteSchema = Type.Object(
  {
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Primary project ID (legacy field for backwards compatibility)',
      }),
    ),
    project_ids: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          description: 'Project IDs for write operations (used when creating/updating rules)',
        }),
        {
          uniqueItems: true,
          description: 'Project IDs for write operations (used when creating/updating rules)',
        },
      ),
    ),
    name: Type.String({ minLength: 0, maxLength: 150 }),
    sampling_rate: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    trigger_scope: Type.Optional(
      Type.Union([Type.Literal('production'), Type.Literal('experiment'), Type.Literal('both')], {
        description:
          "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      }),
    ),
    type: Type.Union([
      Type.Literal('llm_as_judge'),
      Type.Literal('user_defined_metric_python'),
      Type.Literal('trace_thread_llm_as_judge'),
      Type.Literal('trace_thread_user_defined_metric_python'),
      Type.Literal('span_llm_as_judge'),
      Type.Literal('span_user_defined_metric_python'),
    ]),
    action: Type.Union([Type.Literal('evaluator'), Type.Literal('annotation_queue_router')]),
  },
  { ref: 'AutomationRuleEvaluator_Write' },
)

export type AutomationRuleEvaluatorWrite = Static<typeof AutomationRuleEvaluatorWriteSchema>

export const TraceFilterWriteSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'TraceFilter_Write' },
)

export type TraceFilterWrite = Static<typeof TraceFilterWriteSchema>

export const JsonNodeWriteSchema = Type.Object({}, { ref: 'JsonNode_Write' })

export type JsonNodeWrite = Static<typeof JsonNodeWriteSchema>

export const LlmAsJudgeModelParametersWriteSchema = Type.Object(
  {
    name: Type.String(),
    temperature: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    custom_parameters: Type.Optional(JsonNodeWriteSchema),
    api: Type.Optional(Type.Literal('decisions')),
  },
  { ref: 'LlmAsJudgeModelParameters_Write' },
)

export type LlmAsJudgeModelParametersWrite = Static<typeof LlmAsJudgeModelParametersWriteSchema>

export const ImageUrlWriteSchema = Type.Object(
  { url: Type.String(), detail: Type.Optional(Type.String()) },
  { ref: 'ImageUrl_Write' },
)

export type ImageUrlWrite = Static<typeof ImageUrlWriteSchema>

export const VideoUrlWriteSchema = Type.Object({ url: Type.String() }, { ref: 'VideoUrl_Write' })

export type VideoUrlWrite = Static<typeof VideoUrlWriteSchema>

export const LlmAsJudgeMessageContentWriteSchema = Type.Object(
  {
    type: Type.String(),
    text: Type.Optional(Type.String()),
    image_url: Type.Optional(ImageUrlWriteSchema),
    video_url: Type.Optional(VideoUrlWriteSchema),
    audio_url: Type.Optional(AudioUrlWriteSchema),
  },
  { ref: 'LlmAsJudgeMessageContent_Write' },
)

export type LlmAsJudgeMessageContentWrite = Static<typeof LlmAsJudgeMessageContentWriteSchema>

export const LlmAsJudgeMessageWriteSchema = Type.Object(
  {
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('USER'),
      Type.Literal('AI'),
      Type.Literal('TOOL_EXECUTION_RESULT'),
      Type.Literal('CUSTOM'),
    ]),
    content: Type.Optional(Type.String()),
    content_array: Type.Optional(Type.Array(LlmAsJudgeMessageContentWriteSchema)),
    string_content: Type.Optional(Type.Boolean()),
    structured_content: Type.Optional(Type.Boolean()),
  },
  { ref: 'LlmAsJudgeMessage_Write' },
)

export type LlmAsJudgeMessageWrite = Static<typeof LlmAsJudgeMessageWriteSchema>

export const LlmAsJudgeOutputSchemaWriteSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Union([Type.Literal('BOOLEAN'), Type.Literal('INTEGER'), Type.Literal('DOUBLE')]),
    description: Type.String(),
  },
  { ref: 'LlmAsJudgeOutputSchema_Write' },
)

export type LlmAsJudgeOutputSchemaWrite = Static<typeof LlmAsJudgeOutputSchemaWriteSchema>

export const LlmAsJudgeCodeWriteSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersWriteSchema,
    messages: Type.Array(LlmAsJudgeMessageWriteSchema),
    variables: Type.Record(Type.String(), Type.String()),
    schema: Type.Array(LlmAsJudgeOutputSchemaWriteSchema),
    max_cost_usd: Type.Optional(Type.Number()),
  },
  { ref: 'LlmAsJudgeCode_Write' },
)

export type LlmAsJudgeCodeWrite = Static<typeof LlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorLlmAsJudgeWriteSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorWriteSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceFilterWriteSchema)),
      code: Type.Optional(LlmAsJudgeCodeWriteSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorLlmAsJudge_Write' },
)

export type AutomationRuleEvaluatorLlmAsJudgeWrite = Static<
  typeof AutomationRuleEvaluatorLlmAsJudgeWriteSchema
>

export const SpanFilterWriteSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'SpanFilter_Write' },
)

export type SpanFilterWrite = Static<typeof SpanFilterWriteSchema>

export const SpanLlmAsJudgeCodeWriteSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersWriteSchema,
    messages: Type.Array(LlmAsJudgeMessageWriteSchema),
    variables: Type.Record(Type.String(), Type.String()),
    schema: Type.Array(LlmAsJudgeOutputSchemaWriteSchema),
  },
  { ref: 'SpanLlmAsJudgeCode_Write' },
)

export type SpanLlmAsJudgeCodeWrite = Static<typeof SpanLlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorWriteSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(SpanFilterWriteSchema)),
      code: Type.Optional(SpanLlmAsJudgeCodeWriteSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorSpanLlmAsJudge_Write' },
)

export type AutomationRuleEvaluatorSpanLlmAsJudgeWrite = Static<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema
>

export const SpanUserDefinedMetricPythonCodeWriteSchema = Type.Object(
  {
    metric: Type.String(),
    arguments: Type.Record(Type.String(), Type.String(), { minProperties: 1 }),
  },
  { ref: 'SpanUserDefinedMetricPythonCode_Write' },
)

export type SpanUserDefinedMetricPythonCodeWrite = Static<
  typeof SpanUserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorWriteSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(SpanFilterWriteSchema)),
      code: Type.Optional(SpanUserDefinedMetricPythonCodeWriteSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorSpanUserDefinedMetricPython_Write' },
)

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonWrite = Static<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema
>

export const TraceThreadFilterWriteSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'TraceThreadFilter_Write' },
)

export type TraceThreadFilterWrite = Static<typeof TraceThreadFilterWriteSchema>

export const TraceThreadLlmAsJudgeCodeWriteSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersWriteSchema,
    messages: Type.Array(LlmAsJudgeMessageWriteSchema),
    schema: Type.Array(LlmAsJudgeOutputSchemaWriteSchema),
    max_cost_usd: Type.Optional(Type.Number()),
  },
  { ref: 'TraceThreadLlmAsJudgeCode_Write' },
)

export type TraceThreadLlmAsJudgeCodeWrite = Static<typeof TraceThreadLlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorWriteSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceThreadFilterWriteSchema)),
      code: Type.Optional(TraceThreadLlmAsJudgeCodeWriteSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorTraceThreadLlmAsJudge_Write' },
)

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgeWrite = Static<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema
>

export const TraceThreadUserDefinedMetricPythonCodeWriteSchema = Type.Object(
  { metric: Type.String() },
  { ref: 'TraceThreadUserDefinedMetricPythonCode_Write' },
)

export type TraceThreadUserDefinedMetricPythonCodeWrite = Static<
  typeof TraceThreadUserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorWriteSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceThreadFilterWriteSchema)),
      code: Type.Optional(TraceThreadUserDefinedMetricPythonCodeWriteSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython_Write' },
)

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWrite = Static<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema
>

export const UserDefinedMetricPythonCodeWriteSchema = Type.Object(
  {
    metric: Type.String(),
    arguments: Type.Record(Type.String(), Type.String(), { minProperties: 1 }),
  },
  { ref: 'UserDefinedMetricPythonCode_Write' },
)

export type UserDefinedMetricPythonCodeWrite = Static<typeof UserDefinedMetricPythonCodeWriteSchema>

export const AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorWriteSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceFilterWriteSchema)),
      code: Type.Optional(UserDefinedMetricPythonCodeWriteSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUserDefinedMetricPython_Write' },
)

export type AutomationRuleEvaluatorUserDefinedMetricPythonWrite = Static<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema
>

export const AudioUrlPublicSchema = Type.Object({ url: Type.String() }, { ref: 'AudioUrl_Public' })

export type AudioUrlPublic = Static<typeof AudioUrlPublicSchema>

export const ProjectReferencePublicSchema = Type.Object(
  {
    project_id: Type.String({ format: 'uuid', description: 'Project ID' }),
    project_name: Type.String({ description: 'Project name' }),
  },
  {
    ref: 'ProjectReference_Public',
    description: 'Project reference with ID and name',
    readOnly: true,
  },
)

export type ProjectReferencePublic = Static<typeof ProjectReferencePublicSchema>

export const AutomationRuleEvaluatorPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Primary project ID (legacy field for backwards compatibility)',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        description: 'Primary project name (legacy field for backwards compatibility)',
        readOnly: true,
      }),
    ),
    projects: Type.Optional(
      Type.Array(ProjectReferencePublicSchema, {
        uniqueItems: true,
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      }),
    ),
    name: Type.String({ minLength: 0, maxLength: 150 }),
    sampling_rate: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    trigger_scope: Type.Optional(
      Type.Union([Type.Literal('production'), Type.Literal('experiment'), Type.Literal('both')], {
        description:
          "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Union([
      Type.Literal('llm_as_judge'),
      Type.Literal('user_defined_metric_python'),
      Type.Literal('trace_thread_llm_as_judge'),
      Type.Literal('trace_thread_user_defined_metric_python'),
      Type.Literal('span_llm_as_judge'),
      Type.Literal('span_user_defined_metric_python'),
    ]),
    action: Type.Union([Type.Literal('evaluator'), Type.Literal('annotation_queue_router')]),
  },
  { ref: 'AutomationRuleEvaluator_Public' },
)

export type AutomationRuleEvaluatorPublic = Static<typeof AutomationRuleEvaluatorPublicSchema>

export const TraceFilterPublicSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'TraceFilter_Public' },
)

export type TraceFilterPublic = Static<typeof TraceFilterPublicSchema>

export const JsonNodePublicSchema = Type.Object({}, { ref: 'JsonNode_Public' })

export type JsonNodePublic = Static<typeof JsonNodePublicSchema>

export const LlmAsJudgeModelParametersPublicSchema = Type.Object(
  {
    name: Type.String(),
    temperature: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    custom_parameters: Type.Optional(JsonNodePublicSchema),
    api: Type.Optional(Type.Literal('decisions')),
  },
  { ref: 'LlmAsJudgeModelParameters_Public' },
)

export type LlmAsJudgeModelParametersPublic = Static<typeof LlmAsJudgeModelParametersPublicSchema>

export const ImageUrlPublicSchema = Type.Object(
  { url: Type.String(), detail: Type.Optional(Type.String()) },
  { ref: 'ImageUrl_Public' },
)

export type ImageUrlPublic = Static<typeof ImageUrlPublicSchema>

export const VideoUrlPublicSchema = Type.Object({ url: Type.String() }, { ref: 'VideoUrl_Public' })

export type VideoUrlPublic = Static<typeof VideoUrlPublicSchema>

export const LlmAsJudgeMessageContentPublicSchema = Type.Object(
  {
    type: Type.String(),
    text: Type.Optional(Type.String()),
    image_url: Type.Optional(ImageUrlPublicSchema),
    video_url: Type.Optional(VideoUrlPublicSchema),
    audio_url: Type.Optional(AudioUrlPublicSchema),
  },
  { ref: 'LlmAsJudgeMessageContent_Public' },
)

export type LlmAsJudgeMessageContentPublic = Static<typeof LlmAsJudgeMessageContentPublicSchema>

export const LlmAsJudgeMessagePublicSchema = Type.Object(
  {
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('USER'),
      Type.Literal('AI'),
      Type.Literal('TOOL_EXECUTION_RESULT'),
      Type.Literal('CUSTOM'),
    ]),
    content: Type.Optional(Type.String()),
    content_array: Type.Optional(Type.Array(LlmAsJudgeMessageContentPublicSchema)),
    string_content: Type.Optional(Type.Boolean()),
    structured_content: Type.Optional(Type.Boolean()),
  },
  { ref: 'LlmAsJudgeMessage_Public' },
)

export type LlmAsJudgeMessagePublic = Static<typeof LlmAsJudgeMessagePublicSchema>

export const LlmAsJudgeOutputSchemaPublicSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Union([Type.Literal('BOOLEAN'), Type.Literal('INTEGER'), Type.Literal('DOUBLE')]),
    description: Type.String(),
  },
  { ref: 'LlmAsJudgeOutputSchema_Public' },
)

export type LlmAsJudgeOutputSchemaPublic = Static<typeof LlmAsJudgeOutputSchemaPublicSchema>

export const LlmAsJudgeCodePublicSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersPublicSchema,
    messages: Type.Array(LlmAsJudgeMessagePublicSchema),
    variables: Type.Record(Type.String(), Type.String()),
    schema: Type.Array(LlmAsJudgeOutputSchemaPublicSchema),
    max_cost_usd: Type.Optional(Type.Number()),
  },
  { ref: 'LlmAsJudgeCode_Public' },
)

export type LlmAsJudgeCodePublic = Static<typeof LlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorLlmAsJudgePublicSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorPublicSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceFilterPublicSchema)),
      code: Type.Optional(LlmAsJudgeCodePublicSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorLlmAsJudge_Public' },
)

export type AutomationRuleEvaluatorLlmAsJudgePublic = Static<
  typeof AutomationRuleEvaluatorLlmAsJudgePublicSchema
>

export const AutomationRuleEvaluatorObjectObjectPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Primary project ID (legacy field for backwards compatibility)',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        description: 'Primary project name (legacy field for backwards compatibility)',
        readOnly: true,
      }),
    ),
    projects: Type.Optional(
      Type.Array(ProjectReferencePublicSchema, {
        uniqueItems: true,
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      }),
    ),
    name: Type.String({ minLength: 0, maxLength: 150 }),
    sampling_rate: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    trigger_scope: Type.Optional(
      Type.Union([Type.Literal('production'), Type.Literal('experiment'), Type.Literal('both')], {
        description:
          "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Union([
      Type.Literal('llm_as_judge'),
      Type.Literal('user_defined_metric_python'),
      Type.Literal('trace_thread_llm_as_judge'),
      Type.Literal('trace_thread_user_defined_metric_python'),
      Type.Literal('span_llm_as_judge'),
      Type.Literal('span_user_defined_metric_python'),
    ]),
    action: Type.Union([Type.Literal('evaluator'), Type.Literal('annotation_queue_router')]),
  },
  { ref: 'AutomationRuleEvaluatorObjectObject_Public' },
)

export type AutomationRuleEvaluatorObjectObjectPublic = Static<
  typeof AutomationRuleEvaluatorObjectObjectPublicSchema
>

export const AutomationRuleEvaluatorPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(AutomationRuleEvaluatorObjectObjectPublicSchema)),
    sortable_by: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AutomationRuleEvaluatorPage_Public' },
)

export type AutomationRuleEvaluatorPagePublic = Static<
  typeof AutomationRuleEvaluatorPagePublicSchema
>

export const SpanFilterPublicSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'SpanFilter_Public' },
)

export type SpanFilterPublic = Static<typeof SpanFilterPublicSchema>

export const SpanLlmAsJudgeCodePublicSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersPublicSchema,
    messages: Type.Array(LlmAsJudgeMessagePublicSchema),
    variables: Type.Record(Type.String(), Type.String()),
    schema: Type.Array(LlmAsJudgeOutputSchemaPublicSchema),
  },
  { ref: 'SpanLlmAsJudgeCode_Public' },
)

export type SpanLlmAsJudgeCodePublic = Static<typeof SpanLlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorPublicSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(SpanFilterPublicSchema)),
      code: Type.Optional(SpanLlmAsJudgeCodePublicSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorSpanLlmAsJudge_Public' },
)

export type AutomationRuleEvaluatorSpanLlmAsJudgePublic = Static<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema
>

export const SpanUserDefinedMetricPythonCodePublicSchema = Type.Object(
  {
    metric: Type.String(),
    arguments: Type.Record(Type.String(), Type.String(), { minProperties: 1 }),
  },
  { ref: 'SpanUserDefinedMetricPythonCode_Public' },
)

export type SpanUserDefinedMetricPythonCodePublic = Static<
  typeof SpanUserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorPublicSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(SpanFilterPublicSchema)),
      code: Type.Optional(SpanUserDefinedMetricPythonCodePublicSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorSpanUserDefinedMetricPython_Public' },
)

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublic = Static<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema
>

export const TraceThreadFilterPublicSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'TraceThreadFilter_Public' },
)

export type TraceThreadFilterPublic = Static<typeof TraceThreadFilterPublicSchema>

export const TraceThreadLlmAsJudgeCodePublicSchema = Type.Object(
  {
    model: LlmAsJudgeModelParametersPublicSchema,
    messages: Type.Array(LlmAsJudgeMessagePublicSchema),
    schema: Type.Array(LlmAsJudgeOutputSchemaPublicSchema),
    max_cost_usd: Type.Optional(Type.Number()),
  },
  { ref: 'TraceThreadLlmAsJudgeCode_Public' },
)

export type TraceThreadLlmAsJudgeCodePublic = Static<typeof TraceThreadLlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorPublicSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceThreadFilterPublicSchema)),
      code: Type.Optional(TraceThreadLlmAsJudgeCodePublicSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorTraceThreadLlmAsJudge_Public' },
)

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgePublic = Static<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema
>

export const TraceThreadUserDefinedMetricPythonCodePublicSchema = Type.Object(
  { metric: Type.String() },
  { ref: 'TraceThreadUserDefinedMetricPythonCode_Public' },
)

export type TraceThreadUserDefinedMetricPythonCodePublic = Static<
  typeof TraceThreadUserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorPublicSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceThreadFilterPublicSchema)),
      code: Type.Optional(TraceThreadUserDefinedMetricPythonCodePublicSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython_Public' },
)

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublic = Static<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema
>

export const UserDefinedMetricPythonCodePublicSchema = Type.Object(
  {
    metric: Type.String(),
    arguments: Type.Record(Type.String(), Type.String(), { minProperties: 1 }),
  },
  { ref: 'UserDefinedMetricPythonCode_Public' },
)

export type UserDefinedMetricPythonCodePublic = Static<
  typeof UserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorPublicSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceFilterPublicSchema)),
      code: Type.Optional(UserDefinedMetricPythonCodePublicSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUserDefinedMetricPython_Public' },
)

export type AutomationRuleEvaluatorUserDefinedMetricPythonPublic = Static<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema
>

export const LogItemSchema = Type.Object(
  {
    timestamp: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    rule_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    level: Type.Optional(
      Type.Union(
        [
          Type.Literal('INFO'),
          Type.Literal('WARN'),
          Type.Literal('ERROR'),
          Type.Literal('DEBUG'),
          Type.Literal('TRACE'),
        ],
        { readOnly: true },
      ),
    ),
    message: Type.Optional(Type.String({ readOnly: true })),
    markers: Type.Optional(
      Type.Record(Type.String(), Type.String({ readOnly: true }), { readOnly: true }),
    ),
  },
  { ref: 'LogItem' },
)

export type LogItem = Static<typeof LogItemSchema>

export const LogPageSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(LogItemSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'LogPage' },
)

export type LogPage = Static<typeof LogPageSchema>

export const OnlineScoringStatusSchema = Type.Object(
  {
    rule_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    suite_assertion: Type.Optional(
      Type.Boolean({
        description: "Set for a test suite's assertion judge, whose rule id is not stable",
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('retrying'), Type.Literal('failed'), Type.Literal('skipped')], {
        readOnly: true,
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_configured'),
          Type.Literal('authentication'),
          Type.Literal('not_found'),
          Type.Literal('rejected'),
          Type.Literal('refused'),
          Type.Literal('rate_limited'),
          Type.Literal('timeout'),
          Type.Literal('unreachable'),
          Type.Literal('server_error'),
          Type.Literal('no_score'),
          Type.Literal('unresolved_arguments'),
          Type.Literal('other'),
        ],
        { readOnly: true },
      ),
    ),
    attempt: Type.Optional(
      Type.Integer({
        description: 'The failed delivery while retrying; 0 otherwise',
        readOnly: true,
      }),
    ),
    max_attempts: Type.Optional(
      Type.Integer({
        description: 'Deliveries before giving up while retrying; 0 otherwise',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'OnlineScoringStatus' },
)

export type OnlineScoringStatus = Static<typeof OnlineScoringStatusSchema>

export const OnlineScoringStatusListSchema = Type.Object(
  { content: Type.Optional(Type.Array(OnlineScoringStatusSchema)) },
  { ref: 'OnlineScoringStatusList' },
)

export type OnlineScoringStatusList = Static<typeof OnlineScoringStatusListSchema>

export const AutomationRuleEvaluatorUpdateSchema = Type.Object(
  {
    name: Type.String({ minLength: 0, maxLength: 150 }),
    sampling_rate: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    trigger_scope: Type.Optional(
      Type.Union([Type.Literal('production'), Type.Literal('experiment'), Type.Literal('both')]),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Primary project ID (legacy field, maintained for backwards compatibility)',
      }),
    ),
    project_ids: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          description: 'Multiple project IDs (new field for multi-project support)',
        }),
        {
          uniqueItems: true,
          description: 'Multiple project IDs (new field for multi-project support)',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('llm_as_judge'),
        Type.Literal('user_defined_metric_python'),
        Type.Literal('trace_thread_llm_as_judge'),
        Type.Literal('trace_thread_user_defined_metric_python'),
        Type.Literal('span_llm_as_judge'),
        Type.Literal('span_user_defined_metric_python'),
      ]),
    ),
    action: Type.Union([Type.Literal('evaluator'), Type.Literal('annotation_queue_router')]),
  },
  { ref: 'AutomationRuleEvaluatorUpdate' },
)

export type AutomationRuleEvaluatorUpdate = Static<typeof AutomationRuleEvaluatorUpdateSchema>

export const AutomationRuleEvaluatorUpdateLlmAsJudgeSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorUpdateSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceFilterSchema)),
      code: Type.Optional(LlmAsJudgeCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUpdateLlmAsJudge' },
)

export type AutomationRuleEvaluatorUpdateLlmAsJudge = Static<
  typeof AutomationRuleEvaluatorUpdateLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorUpdateSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(SpanFilterSchema)),
      code: Type.Optional(SpanLlmAsJudgeCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUpdateSpanLlmAsJudge' },
)

export type AutomationRuleEvaluatorUpdateSpanLlmAsJudge = Static<
  typeof AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorUpdateSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(SpanFilterSchema)),
      code: Type.Optional(SpanUserDefinedMetricPythonCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPython' },
)

export type AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPython = Static<
  typeof AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema
>

export const AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorUpdateSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceThreadFilterSchema)),
      code: Type.Optional(TraceThreadLlmAsJudgeCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudge' },
)

export type AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudge = Static<
  typeof AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorUpdateSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceThreadFilterSchema)),
      code: Type.Optional(TraceThreadUserDefinedMetricPythonCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPython' },
)

export type AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPython = Static<
  typeof AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema
>

export const AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema = Type.Intersect(
  [
    AutomationRuleEvaluatorUpdateSchema,
    Type.Object({
      filters: Type.Optional(Type.Array(TraceFilterSchema)),
      code: Type.Optional(UserDefinedMetricPythonCodeSchema),
    }),
  ],
  { ref: 'AutomationRuleEvaluatorUpdateUserDefinedMetricPython' },
)

export type AutomationRuleEvaluatorUpdateUserDefinedMetricPython = Static<
  typeof AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema
>

export const FunctionCallSchema = Type.Object(
  { name: Type.Optional(Type.String()), arguments: Type.Optional(Type.String()) },
  { ref: 'FunctionCall' },
)

export type FunctionCall = Static<typeof FunctionCallSchema>

export const ToolCallSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    index: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.Literal('function')),
    function: Type.Optional(FunctionCallSchema),
  },
  { ref: 'ToolCall' },
)

export type ToolCall = Static<typeof ToolCallSchema>

export const AssistantMessageSchema = Type.Object(
  {
    role: Type.Optional(
      Type.Union([
        Type.Literal('system'),
        Type.Literal('user'),
        Type.Literal('assistant'),
        Type.Literal('tool'),
        Type.Literal('function'),
      ]),
    ),
    content: Type.Optional(Type.String()),
    reasoningContent: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    toolCalls: Type.Optional(Type.Array(ToolCallSchema)),
    refusal: Type.Optional(Type.String()),
    functionCall: Type.Optional(FunctionCallSchema),
  },
  { ref: 'AssistantMessage' },
)

export type AssistantMessage = Static<typeof AssistantMessageSchema>

export const DeltaSchema = Type.Object(
  {
    role: Type.Optional(Type.String()),
    content: Type.Optional(Type.String()),
    reasoningContent: Type.Optional(Type.String()),
    toolCalls: Type.Optional(Type.Array(ToolCallSchema)),
    functionCall: Type.Optional(FunctionCallSchema),
  },
  { ref: 'Delta' },
)

export type Delta = Static<typeof DeltaSchema>

export const LogProbSchema = Type.Object(
  {
    token: Type.Optional(Type.String()),
    logprob: Type.Optional(Type.Number()),
    bytes: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'LogProb' },
)

export type LogProb = Static<typeof LogProbSchema>

export const LogProbsSchema = Type.Object(
  { content: Type.Optional(Type.Array(LogProbSchema)) },
  { ref: 'LogProbs' },
)

export type LogProbs = Static<typeof LogProbsSchema>

export const ChatCompletionChoiceSchema = Type.Object(
  {
    index: Type.Optional(Type.Integer()),
    message: Type.Optional(AssistantMessageSchema),
    delta: Type.Optional(DeltaSchema),
    finishReason: Type.Optional(Type.String()),
    logprobs: Type.Optional(LogProbsSchema),
  },
  { ref: 'ChatCompletionChoice' },
)

export type ChatCompletionChoice = Static<typeof ChatCompletionChoiceSchema>

export const PromptTokensDetailsSchema = Type.Object(
  { cachedTokens: Type.Optional(Type.Integer()), cacheWriteTokens: Type.Optional(Type.Integer()) },
  { ref: 'PromptTokensDetails' },
)

export type PromptTokensDetails = Static<typeof PromptTokensDetailsSchema>

export const CompletionTokensDetailsSchema = Type.Object(
  { reasoningTokens: Type.Optional(Type.Integer()) },
  { ref: 'CompletionTokensDetails' },
)

export type CompletionTokensDetails = Static<typeof CompletionTokensDetailsSchema>

export const UsageSchema = Type.Object(
  {
    totalTokens: Type.Optional(Type.Integer()),
    promptTokens: Type.Optional(Type.Integer()),
    promptTokensDetails: Type.Optional(PromptTokensDetailsSchema),
    completionTokens: Type.Optional(Type.Integer()),
    completionTokensDetails: Type.Optional(CompletionTokensDetailsSchema),
  },
  { ref: 'Usage' },
)

export type Usage = Static<typeof UsageSchema>

export const ChatCompletionResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    created: Type.Optional(Type.Integer()),
    model: Type.Optional(Type.String()),
    choices: Type.Optional(Type.Array(ChatCompletionChoiceSchema)),
    usage: Type.Optional(UsageSchema),
    systemFingerprint: Type.Optional(Type.String()),
    serviceTier: Type.Optional(Type.String()),
  },
  { ref: 'ChatCompletionResponse' },
)

export type ChatCompletionResponse = Static<typeof ChatCompletionResponseSchema>

export const MessageSchema = Type.Object(
  { role: Type.String({ minLength: 1 }), content: JsonNodeSchema },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const StreamOptionsSchema = Type.Object(
  { includeUsage: Type.Optional(Type.Boolean()) },
  { ref: 'StreamOptions' },
)

export type StreamOptions = Static<typeof StreamOptionsSchema>

export const JsonSchemaSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    strict: Type.Optional(Type.Boolean()),
    schema: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
  },
  { ref: 'JsonSchema' },
)

export type JsonSchema = Static<typeof JsonSchemaSchema>

export const ResponseFormatSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('json_object'), Type.Literal('json_schema')]),
    ),
    jsonSchema: Type.Optional(JsonSchemaSchema),
  },
  { ref: 'ResponseFormat' },
)

export type ResponseFormat = Static<typeof ResponseFormatSchema>

export const FunctionSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    strict: Type.Optional(Type.Boolean()),
    parameters: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
  },
  { ref: 'Function' },
)

export type Function = Static<typeof FunctionSchema>

export const ToolSchema = Type.Object(
  { type: Type.Optional(Type.Literal('function')), function: Type.Optional(FunctionSchema) },
  { ref: 'Tool' },
)

export type Tool = Static<typeof ToolSchema>

export const PromptCacheOptionsSchema = Type.Object(
  { mode: Type.Optional(Type.String()), ttl: Type.Optional(Type.String()) },
  { ref: 'PromptCacheOptions' },
)

export type PromptCacheOptions = Static<typeof PromptCacheOptionsSchema>

export const ChatCompletionRequestSchema = Type.Object(
  {
    model: Type.Optional(Type.String()),
    messages: Type.Optional(Type.Array(MessageSchema)),
    temperature: Type.Optional(Type.Number()),
    topP: Type.Optional(Type.Number()),
    n: Type.Optional(Type.Integer()),
    stream: Type.Optional(Type.Boolean()),
    streamOptions: Type.Optional(StreamOptionsSchema),
    stop: Type.Optional(Type.Array(Type.String())),
    maxTokens: Type.Optional(Type.Integer()),
    maxCompletionTokens: Type.Optional(Type.Integer()),
    presencePenalty: Type.Optional(Type.Number()),
    frequencyPenalty: Type.Optional(Type.Number()),
    logitBias: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    user: Type.Optional(Type.String()),
    responseFormat: Type.Optional(ResponseFormatSchema),
    seed: Type.Optional(Type.Integer()),
    tools: Type.Optional(Type.Array(ToolSchema)),
    toolChoice: Type.Optional(Type.Object({})),
    parallelToolCalls: Type.Optional(Type.Boolean()),
    store: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    reasoningEffort: Type.Optional(Type.String()),
    serviceTier: Type.Optional(Type.String()),
    promptCacheKey: Type.Optional(Type.String()),
    promptCacheOptions: Type.Optional(PromptCacheOptionsSchema),
    logprobs: Type.Optional(Type.Boolean()),
    topLogprobs: Type.Optional(Type.Integer()),
    functions: Type.Optional(Type.Array(FunctionSchema)),
    functionCall: Type.Optional(FunctionCallSchema),
  },
  { ref: 'ChatCompletionRequest' },
)

export type ChatCompletionRequest = Static<typeof ChatCompletionRequestSchema>

export const DashboardPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    workspace_id: Type.Optional(Type.String({ readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 120 }),
    type: Type.Optional(Type.Union([Type.Literal('multi_project'), Type.Literal('experiments')])),
    scope: Type.Optional(
      Type.Union([Type.Literal('workspace'), Type.Literal('insights')], { readOnly: true }),
    ),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1000 })),
    config: JsonNodePublicSchema,
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Dashboard_Public' },
)

export type DashboardPublic = Static<typeof DashboardPublicSchema>

export const DashboardWriteSchema = Type.Object(
  {
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dashboard is created at workspace level.',
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 120 }),
    type: Type.Optional(Type.Union([Type.Literal('multi_project'), Type.Literal('experiments')])),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1000 })),
    config: JsonNodeWriteSchema,
  },
  { ref: 'Dashboard_Write' },
)

export type DashboardWrite = Static<typeof DashboardWriteSchema>

export const DashboardPagePublicSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(DashboardPublicSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    sortable_by: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DashboardPage_Public' },
)

export type DashboardPagePublic = Static<typeof DashboardPagePublicSchema>

export const DashboardWidgetQueryRequestSchema = Type.Object(
  {
    interval_start: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
      }),
    ),
    interval_end: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
      }),
    ),
    input: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z_][A-Za-z0-9_]*$',
        minLength: 0,
        maxLength: 100,
        description: 'For a view widget: the name of the view input whose saved query to run.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          "For a view widget: the version of the widget's view to read the input from. Omit for the version the saved widget pins.",
      }),
    ),
  },
  { ref: 'DashboardWidgetQueryRequest' },
)

export type DashboardWidgetQueryRequest = Static<typeof DashboardWidgetQueryRequestSchema>

export const DashboardUpdatePublicSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 1, maxLength: 120 }),
    ),
    type: Type.Optional(Type.Union([Type.Literal('multi_project'), Type.Literal('experiments')])),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1000 })),
    config: Type.Optional(JsonNodePublicSchema),
  },
  { ref: 'DashboardUpdate_Public' },
)

export type DashboardUpdatePublic = Static<typeof DashboardUpdatePublicSchema>

export const EvaluatorItemPublicSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: Type.Union([Type.Literal('llm_judge'), Type.Literal('code_metric')]),
    config: JsonNodePublicSchema,
  },
  {
    ref: 'EvaluatorItem_Public',
    description: 'Default evaluators for items in this version',
    readOnly: true,
  },
)

export type EvaluatorItemPublic = Static<typeof EvaluatorItemPublicSchema>

export const ExecutionPolicyPublicSchema = Type.Object(
  {
    runs_per_item: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
    pass_threshold: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
  },
  {
    ref: 'ExecutionPolicy_Public',
    description: 'Default execution policy for items in this version',
    readOnly: true,
  },
)

export type ExecutionPolicyPublic = Static<typeof ExecutionPolicyPublicSchema>

export const DatasetVersionPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    version_hash: Type.Optional(Type.String({ readOnly: true })),
    tags: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), { uniqueItems: true, readOnly: true }),
    ),
    is_latest: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this is the latest version of the dataset',
        readOnly: true,
      }),
    ),
    version_name: Type.Optional(
      Type.String({
        description: "Sequential version name formatted as 'v1', 'v2', etc.",
        readOnly: true,
      }),
    ),
    items_total: Type.Optional(
      Type.Integer({ description: 'Total number of items in this version', readOnly: true }),
    ),
    items_added: Type.Optional(
      Type.Integer({ description: 'Number of items added since last version', readOnly: true }),
    ),
    items_modified: Type.Optional(
      Type.Integer({ description: 'Number of items modified since last version', readOnly: true }),
    ),
    items_deleted: Type.Optional(
      Type.Integer({ description: 'Number of items deleted since last version', readOnly: true }),
    ),
    change_description: Type.Optional(Type.String({ readOnly: true })),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ readOnly: true }), { readOnly: true }),
    ),
    evaluators: Type.Optional(
      Type.Array(EvaluatorItemPublicSchema, {
        description: 'Default evaluators for items in this version',
        readOnly: true,
      }),
    ),
    execution_policy: Type.Optional(ExecutionPolicyPublicSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'DatasetVersion_Public' },
)

export type DatasetVersionPublic = Static<typeof DatasetVersionPublicSchema>

export const DatasetItemChangesPublicSchema = Type.Object({}, { ref: 'DatasetItemChanges_Public' })

export type DatasetItemChangesPublic = Static<typeof DatasetItemChangesPublicSchema>

export const DatasetItemFilterSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('in'),
        Type.Literal('not_in'),
      ]),
    ),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  {
    ref: 'DatasetItemFilter',
    description:
      "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
  },
)

export type DatasetItemFilter = Static<typeof DatasetItemFilterSchema>

export const EvaluatorItemSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: Type.Union([Type.Literal('llm_judge'), Type.Literal('code_metric')]),
    config: JsonNodeSchema,
  },
  { ref: 'EvaluatorItem' },
)

export type EvaluatorItem = Static<typeof EvaluatorItemSchema>

export const ExecutionPolicySchema = Type.Object(
  {
    runs_per_item: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
    pass_threshold: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
  },
  { ref: 'ExecutionPolicy', readOnly: true },
)

export type ExecutionPolicy = Static<typeof ExecutionPolicySchema>

export const DatasetItemUpdateSchema = Type.Object(
  {
    input: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', description: 'Dataset item input' }),
    ),
    expected_output: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        description: 'Dataset item expected output',
      }),
    ),
    metadata: Type.Optional(JsonNodeSchema),
    data: Type.Optional(JsonNodeSchema),
    description: Type.Optional(Type.String({ description: 'Dataset item description' })),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags',
      }),
    ),
    tags_to_add: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags to add' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to add',
      }),
    ),
    tags_to_remove: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags to remove' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to remove',
      }),
    ),
    evaluators: Type.Optional(Type.Array(EvaluatorItemSchema, { description: 'Evaluators' })),
    execution_policy: Type.Optional(ExecutionPolicySchema),
    clear_execution_policy: Type.Optional(
      Type.Boolean({
        description:
          'When true, clears the item-level execution policy (falls back to dataset-level)',
      }),
    ),
  },
  { ref: 'DatasetItemUpdate', description: 'Dataset item update request' },
)

export type DatasetItemUpdate = Static<typeof DatasetItemUpdateSchema>

export const DatasetItemBatchUpdateSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          description:
            "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
        }),
        {
          minItems: 1,
          maxItems: 1000,
          uniqueItems: true,
          description:
            "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
        },
      ),
    ),
    filters: Type.Optional(Type.Array(DatasetItemFilterSchema)),
    dataset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: "Dataset ID. Required when using 'filters', optional when using 'ids'.",
      }),
    ),
    update: DatasetItemUpdateSchema,
    merge_tags: Type.Optional(
      Type.Boolean({
        description:
          "If true, merge tags with existing tags instead of replacing them. Default: false. When using 'filters', this is automatically set to true.",
      }),
    ),
  },
  { ref: 'DatasetItemBatchUpdate', description: 'Request to batch update multiple dataset items' },
)

export type DatasetItemBatchUpdate = Static<typeof DatasetItemBatchUpdateSchema>

export const DatasetVersionSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier of the version' }),
    ),
    version_hash: Type.Optional(Type.String({ description: 'Hash of the version content' })),
    version_name: Type.Optional(
      Type.String({ description: "Sequential version name formatted as 'v1', 'v2', etc." }),
    ),
    change_description: Type.Optional(
      Type.String({ description: 'Description of changes in this version' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'Tags associated with this version' }), {
        uniqueItems: true,
        description: 'Tags associated with this version',
      }),
    ),
  },
  {
    ref: 'DatasetVersionSummary',
    description: 'Summary of the latest dataset version',
    readOnly: true,
  },
)

export type DatasetVersionSummary = Static<typeof DatasetVersionSummarySchema>

export const DatasetSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
      }),
    ),
    type: Type.Optional(Type.Union([Type.Literal('dataset'), Type.Literal('evaluation_suite')])),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    experiment_count: Type.Optional(Type.Integer({ readOnly: true })),
    dataset_items_count: Type.Optional(Type.Integer({ readOnly: true })),
    optimization_count: Type.Optional(Type.Integer({ readOnly: true })),
    most_recent_experiment_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_created_experiment_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    most_recent_optimization_at: Type.Optional(
      Type.String({ format: 'date-time', readOnly: true }),
    ),
    last_created_optimization_at: Type.Optional(
      Type.String({ format: 'date-time', readOnly: true }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('processing'),
          Type.Literal('completed'),
          Type.Literal('failed'),
        ],
        { readOnly: true },
      ),
    ),
    latest_version: Type.Optional(DatasetVersionSummarySchema),
  },
  { ref: 'Dataset' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
      }),
    ),
    type: Type.Optional(Type.Union([Type.Literal('dataset'), Type.Literal('evaluation_suite')])),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
  },
  { ref: 'Dataset_Write' },
)

export type DatasetWrite = Static<typeof DatasetWriteSchema>

export const AssertionResultSchema = Type.Object(
  {
    value: Type.Optional(Type.String()),
    passed: Type.Optional(Type.Boolean()),
    reason: Type.Optional(Type.String()),
  },
  { ref: 'AssertionResult', readOnly: true },
)

export type AssertionResult = Static<typeof AssertionResultSchema>

export const CommentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    text: Type.String({ minLength: 1 }),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const JsonListStringSchema = Type.Union(
  [Type.Object({}), Type.Array(Type.Object({})), Type.String()],
  { ref: 'JsonListString' },
)

export type JsonListString = Static<typeof JsonListStringSchema>

export const ValueEntrySchema = Type.Object(
  {
    value: Type.Optional(Type.Number()),
    reason: Type.Optional(Type.String()),
    category_name: Type.Optional(Type.String()),
    source: Type.Optional(
      Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    ),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    span_type: Type.Optional(Type.String()),
    span_id: Type.Optional(Type.String()),
    source_queue_id: Type.Optional(Type.String()),
    author: Type.Optional(Type.String()),
  },
  { ref: 'ValueEntry', readOnly: true },
)

export type ValueEntry = Static<typeof ValueEntrySchema>

export const FeedbackScoreSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    category_name: Type.Optional(Type.String()),
    value: Type.Number({ minimum: -1000000000, maximum: 1000000000 }),
    reason: Type.Optional(Type.String()),
    source: Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    value_by_author: Type.Optional(
      Type.Record(Type.String(), ValueEntrySchema, { readOnly: true }),
    ),
  },
  { ref: 'FeedbackScore' },
)

export type FeedbackScore = Static<typeof FeedbackScoreSchema>

export const ExperimentItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    experiment_id: Type.String({ format: 'uuid' }),
    dataset_item_id: Type.String({ format: 'uuid' }),
    trace_id: Type.String({ format: 'uuid' }),
    project_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_name: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
    ),
    input: Type.Optional(JsonListStringSchema),
    output: Type.Optional(JsonListStringSchema),
    trace_metadata: Type.Optional(JsonListStringSchema),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreSchema, { readOnly: true })),
    comments: Type.Optional(Type.Array(CommentSchema, { readOnly: true })),
    total_estimated_cost: Type.Optional(Type.Number({ readOnly: true })),
    duration: Type.Optional(Type.Number({ readOnly: true })),
    usage: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ readOnly: true }), { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    trace_visibility_mode: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('hidden')], { readOnly: true }),
    ),
    description: Type.Optional(Type.String({ readOnly: true })),
    execution_policy: Type.Optional(ExecutionPolicySchema),
    assertion_results: Type.Optional(Type.Array(AssertionResultSchema, { readOnly: true })),
    status: Type.Optional(
      Type.Union([Type.Literal('passed'), Type.Literal('failed')], { readOnly: true }),
    ),
    dataset_item_data: Type.Optional(JsonNodeSchema),
  },
  { ref: 'ExperimentItem' },
)

export type ExperimentItem = Static<typeof ExperimentItemSchema>

export const ExperimentRunSummarySchema = Type.Object(
  {
    passed_runs: Type.Optional(Type.Integer()),
    total_runs: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.Union([Type.Literal('passed'), Type.Literal('failed')])),
  },
  { ref: 'ExperimentRunSummary', readOnly: true },
)

export type ExperimentRunSummary = Static<typeof ExperimentRunSummarySchema>

export const DatasetItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      }),
    ),
    dataset_item_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
        readOnly: true,
      }),
    ),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    span_id: Type.Optional(Type.String({ format: 'uuid' })),
    source: Type.Union([
      Type.Literal('manual'),
      Type.Literal('trace'),
      Type.Literal('span'),
      Type.Literal('sdk'),
    ]),
    data: JsonNodeSchema,
    description: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    evaluators: Type.Optional(Type.Array(EvaluatorItemSchema)),
    execution_policy: Type.Optional(ExecutionPolicySchema),
    experiment_items: Type.Optional(Type.Array(ExperimentItemSchema, { readOnly: true })),
    run_summaries_by_experiment: Type.Optional(
      Type.Record(Type.String(), ExperimentRunSummarySchema, { readOnly: true }),
    ),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'DatasetItem' },
)

export type DatasetItem = Static<typeof DatasetItemSchema>

export const DatasetItemBatchSchema = Type.Object(
  {
    dataset_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        description: 'If null, dataset_id must be provided',
      }),
    ),
    dataset_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'If null, dataset_name must be provided' }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
      }),
    ),
    items: Type.Array(DatasetItemSchema, { minItems: 1, maxItems: 1000 }),
    batch_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      }),
    ),
    copy_from_dataset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
      }),
    ),
    copy_from_version_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
      }),
    ),
  },
  { ref: 'DatasetItemBatch' },
)

export type DatasetItemBatch = Static<typeof DatasetItemBatchSchema>

export const EvaluatorItemWriteSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: Type.Union([Type.Literal('llm_judge'), Type.Literal('code_metric')]),
    config: JsonNodeWriteSchema,
  },
  { ref: 'EvaluatorItem_Write' },
)

export type EvaluatorItemWrite = Static<typeof EvaluatorItemWriteSchema>

export const ExecutionPolicyWriteSchema = Type.Object(
  {
    runs_per_item: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
    pass_threshold: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
  },
  { ref: 'ExecutionPolicy_Write' },
)

export type ExecutionPolicyWrite = Static<typeof ExecutionPolicyWriteSchema>

export const DatasetItemWriteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      }),
    ),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    span_id: Type.Optional(Type.String({ format: 'uuid' })),
    source: Type.Union([
      Type.Literal('manual'),
      Type.Literal('trace'),
      Type.Literal('span'),
      Type.Literal('sdk'),
    ]),
    data: JsonNodeSchema,
    description: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    evaluators: Type.Optional(Type.Array(EvaluatorItemWriteSchema)),
    execution_policy: Type.Optional(ExecutionPolicyWriteSchema),
  },
  { ref: 'DatasetItem_Write' },
)

export type DatasetItemWrite = Static<typeof DatasetItemWriteSchema>

export const DatasetItemBatchWriteSchema = Type.Object(
  {
    dataset_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        description: 'If null, dataset_id must be provided',
      }),
    ),
    dataset_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'If null, dataset_name must be provided' }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
      }),
    ),
    items: Type.Array(DatasetItemWriteSchema, { minItems: 1, maxItems: 1000 }),
    batch_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      }),
    ),
    copy_from_dataset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
      }),
    ),
    copy_from_version_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
      }),
    ),
  },
  { ref: 'DatasetItemBatch_Write' },
)

export type DatasetItemBatchWrite = Static<typeof DatasetItemBatchWriteSchema>

export const SpanEnrichmentOptionsSchema = Type.Object(
  {
    includeTags: Type.Optional(Type.Boolean()),
    includeFeedbackScores: Type.Optional(Type.Boolean()),
    includeComments: Type.Optional(Type.Boolean()),
    includeUsage: Type.Optional(Type.Boolean()),
    includeMetadata: Type.Optional(Type.Boolean()),
  },
  { ref: 'SpanEnrichmentOptions', description: 'Options for enriching span data' },
)

export type SpanEnrichmentOptions = Static<typeof SpanEnrichmentOptionsSchema>

export const CreateDatasetItemsFromSpansRequestSchema = Type.Object(
  {
    span_ids: Type.Array(
      Type.String({ format: 'uuid', description: 'Set of span IDs to add to the dataset' }),
      { minItems: 1, uniqueItems: true, description: 'Set of span IDs to add to the dataset' },
    ),
    enrichment_options: SpanEnrichmentOptionsSchema,
    evaluators: Type.Optional(
      Type.Array(EvaluatorItemSchema, {
        description: 'Optional evaluators to apply to the created items',
      }),
    ),
    execution_policy: Type.Optional(ExecutionPolicySchema),
    field_mappings: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
        }),
        {
          description:
            "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
        },
      ),
    ),
  },
  { ref: 'CreateDatasetItemsFromSpansRequest' },
)

export type CreateDatasetItemsFromSpansRequest = Static<
  typeof CreateDatasetItemsFromSpansRequestSchema
>

export const TraceEnrichmentOptionsSchema = Type.Object(
  {
    includeSpans: Type.Optional(Type.Boolean()),
    includeTags: Type.Optional(Type.Boolean()),
    includeFeedbackScores: Type.Optional(Type.Boolean()),
    includeComments: Type.Optional(Type.Boolean()),
    includeUsage: Type.Optional(Type.Boolean()),
    includeMetadata: Type.Optional(Type.Boolean()),
  },
  { ref: 'TraceEnrichmentOptions', description: 'Options for enriching trace data' },
)

export type TraceEnrichmentOptions = Static<typeof TraceEnrichmentOptionsSchema>

export const CreateDatasetItemsFromTracesRequestSchema = Type.Object(
  {
    trace_ids: Type.Array(
      Type.String({ format: 'uuid', description: 'Set of trace IDs to add to the dataset' }),
      { minItems: 1, uniqueItems: true, description: 'Set of trace IDs to add to the dataset' },
    ),
    enrichment_options: TraceEnrichmentOptionsSchema,
    evaluators: Type.Optional(
      Type.Array(EvaluatorItemSchema, {
        description: 'Optional evaluators to apply to the created items',
      }),
    ),
    execution_policy: Type.Optional(ExecutionPolicySchema),
    field_mappings: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
        }),
        {
          description:
            "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
        },
      ),
    ),
  },
  { ref: 'CreateDatasetItemsFromTracesRequest' },
)

export type CreateDatasetItemsFromTracesRequest = Static<
  typeof CreateDatasetItemsFromTracesRequestSchema
>

export const DatasetIdentifierSchema = Type.Object(
  { dataset_name: Type.String({ minLength: 1 }), project_name: Type.Optional(Type.String()) },
  { ref: 'DatasetIdentifier' },
)

export type DatasetIdentifier = Static<typeof DatasetIdentifierSchema>

export const DatasetItemsDeleteSchema = Type.Object(
  {
    item_ids: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          description:
            "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
        }),
        {
          minItems: 1,
          maxItems: 1000,
          uniqueItems: true,
          description:
            "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
        },
      ),
    ),
    dataset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Dataset ID to scope the deletion. Required when using 'filters'. Mutually exclusive with 'item_ids'.",
      }),
    ),
    filters: Type.Optional(
      Type.Array(DatasetItemFilterSchema, {
        description:
          "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
      }),
    ),
    batch_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional batch group ID to group multiple delete operations into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      }),
    ),
  },
  { ref: 'DatasetItemsDelete', description: 'Request to delete multiple dataset items' },
)

export type DatasetItemsDelete = Static<typeof DatasetItemsDeleteSchema>

export const DatasetExpansionResponseSchema = Type.Object(
  {
    generated_samples: Type.Optional(
      Type.Array(DatasetItemSchema, { description: 'List of generated synthetic dataset items' }),
    ),
    model: Type.Optional(
      Type.String({ description: 'Model used for generation', examples: ['gpt-4'] }),
    ),
    total_generated: Type.Optional(
      Type.Integer({ description: 'Total number of samples generated', examples: [10] }),
    ),
    generation_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Generation timestamp', readOnly: true }),
    ),
  },
  { ref: 'DatasetExpansionResponse' },
)

export type DatasetExpansionResponse = Static<typeof DatasetExpansionResponseSchema>

export const DatasetExpansionSchema = Type.Object(
  {
    model: Type.String({
      minLength: 1,
      description: 'The model to use for synthetic data generation',
      examples: ['gpt-4'],
    }),
    sample_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 200,
        description: 'Number of synthetic samples to generate',
        examples: [10],
      }),
    ),
    preserve_fields: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Fields to preserve patterns from original data',
          examples: ['["input","expected_output"]'],
        }),
        {
          description: 'Fields to preserve patterns from original data',
          examples: [['input', 'expected_output']],
        },
      ),
    ),
    variation_instructions: Type.Optional(
      Type.String({
        description: 'Additional instructions for data variation',
        examples: ['Create variations that test edge cases'],
      }),
    ),
    custom_prompt: Type.Optional(
      Type.String({
        description: 'Custom prompt to use for generation instead of auto-generated one',
      }),
    ),
    max_completion_tokens: Type.Optional(
      Type.Integer({
        minimum: 100,
        description:
          'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
      }),
    ),
  },
  { ref: 'DatasetExpansion' },
)

export type DatasetExpansion = Static<typeof DatasetExpansionSchema>

export const DatasetExpansionWriteSchema = Type.Object(
  {
    model: Type.String({
      minLength: 1,
      description: 'The model to use for synthetic data generation',
      examples: ['gpt-4'],
    }),
    sample_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 200,
        description: 'Number of synthetic samples to generate',
        examples: [10],
      }),
    ),
    preserve_fields: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Fields to preserve patterns from original data',
          examples: ['["input","expected_output"]'],
        }),
        {
          description: 'Fields to preserve patterns from original data',
          examples: [['input', 'expected_output']],
        },
      ),
    ),
    variation_instructions: Type.Optional(
      Type.String({
        description: 'Additional instructions for data variation',
        examples: ['Create variations that test edge cases'],
      }),
    ),
    custom_prompt: Type.Optional(
      Type.String({
        description: 'Custom prompt to use for generation instead of auto-generated one',
      }),
    ),
    max_completion_tokens: Type.Optional(
      Type.Integer({
        minimum: 100,
        description:
          'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
      }),
    ),
  },
  { ref: 'DatasetExpansion_Write' },
)

export type DatasetExpansionWrite = Static<typeof DatasetExpansionWriteSchema>

export const AssertionResultCompareSchema = Type.Object(
  {
    value: Type.Optional(Type.String()),
    passed: Type.Optional(Type.Boolean()),
    reason: Type.Optional(Type.String()),
  },
  { ref: 'AssertionResult_Compare', readOnly: true },
)

export type AssertionResultCompare = Static<typeof AssertionResultCompareSchema>

export const ColumnCompareSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('string'),
          Type.Literal('number'),
          Type.Literal('object'),
          Type.Literal('boolean'),
          Type.Literal('array'),
          Type.Literal('null'),
        ]),
        { uniqueItems: true },
      ),
    ),
    filter_field_prefix: Type.Optional(Type.String()),
    filterField: Type.Optional(
      Type.String({ description: 'The field to use for filtering', readOnly: true }),
    ),
  },
  { ref: 'Column_Compare' },
)

export type ColumnCompare = Static<typeof ColumnCompareSchema>

export const CommentCompareSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    text: Type.String({ minLength: 1 }),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Comment_Compare', readOnly: true },
)

export type CommentCompare = Static<typeof CommentCompareSchema>

export const JsonNodeCompareSchema = Type.Object({}, { ref: 'JsonNode_Compare' })

export type JsonNodeCompare = Static<typeof JsonNodeCompareSchema>

export const EvaluatorItemCompareSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: Type.Union([Type.Literal('llm_judge'), Type.Literal('code_metric')]),
    config: JsonNodeCompareSchema,
  },
  { ref: 'EvaluatorItem_Compare' },
)

export type EvaluatorItemCompare = Static<typeof EvaluatorItemCompareSchema>

export const ExecutionPolicyCompareSchema = Type.Object(
  {
    runs_per_item: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
    pass_threshold: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
  },
  { ref: 'ExecutionPolicy_Compare', readOnly: true },
)

export type ExecutionPolicyCompare = Static<typeof ExecutionPolicyCompareSchema>

export const JsonListStringCompareSchema = Type.Union(
  [Type.Object({}), Type.Array(Type.Object({})), Type.String()],
  { ref: 'JsonListString_Compare', readOnly: true },
)

export type JsonListStringCompare = Static<typeof JsonListStringCompareSchema>

export const ValueEntryCompareSchema = Type.Object(
  {
    value: Type.Optional(Type.Number()),
    reason: Type.Optional(Type.String()),
    category_name: Type.Optional(Type.String()),
    source: Type.Optional(
      Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    ),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    span_type: Type.Optional(Type.String()),
    span_id: Type.Optional(Type.String()),
    source_queue_id: Type.Optional(Type.String()),
    author: Type.Optional(Type.String()),
  },
  { ref: 'ValueEntry_Compare', readOnly: true },
)

export type ValueEntryCompare = Static<typeof ValueEntryCompareSchema>

export const FeedbackScoreCompareSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    category_name: Type.Optional(Type.String()),
    value: Type.Number({ minimum: -1000000000, maximum: 1000000000 }),
    reason: Type.Optional(Type.String()),
    source: Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    value_by_author: Type.Optional(
      Type.Record(Type.String(), ValueEntryCompareSchema, { readOnly: true }),
    ),
  },
  { ref: 'FeedbackScore_Compare', readOnly: true },
)

export type FeedbackScoreCompare = Static<typeof FeedbackScoreCompareSchema>

export const ExperimentItemCompareSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    experiment_id: Type.String({ format: 'uuid' }),
    dataset_item_id: Type.String({ format: 'uuid' }),
    trace_id: Type.String({ format: 'uuid' }),
    project_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    input: Type.Optional(JsonListStringCompareSchema),
    output: Type.Optional(JsonListStringCompareSchema),
    trace_metadata: Type.Optional(JsonListStringCompareSchema),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreCompareSchema, { readOnly: true })),
    comments: Type.Optional(Type.Array(CommentCompareSchema, { readOnly: true })),
    total_estimated_cost: Type.Optional(Type.Number({ readOnly: true })),
    duration: Type.Optional(Type.Number({ readOnly: true })),
    usage: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ readOnly: true }), { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    trace_visibility_mode: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('hidden')], { readOnly: true }),
    ),
    description: Type.Optional(Type.String({ readOnly: true })),
    execution_policy: Type.Optional(ExecutionPolicyCompareSchema),
    assertion_results: Type.Optional(Type.Array(AssertionResultCompareSchema, { readOnly: true })),
    status: Type.Optional(
      Type.Union([Type.Literal('passed'), Type.Literal('failed')], { readOnly: true }),
    ),
    dataset_item_data: Type.Optional(JsonNodeSchema),
  },
  { ref: 'ExperimentItem_Compare', readOnly: true },
)

export type ExperimentItemCompare = Static<typeof ExperimentItemCompareSchema>

export const ExperimentRunSummaryCompareSchema = Type.Object(
  {
    passed_runs: Type.Optional(Type.Integer()),
    total_runs: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.Union([Type.Literal('passed'), Type.Literal('failed')])),
  },
  { ref: 'ExperimentRunSummary_Compare', readOnly: true },
)

export type ExperimentRunSummaryCompare = Static<typeof ExperimentRunSummaryCompareSchema>

export const DatasetItemCompareSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      }),
    ),
    dataset_item_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
        readOnly: true,
      }),
    ),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    span_id: Type.Optional(Type.String({ format: 'uuid' })),
    source: Type.Union([
      Type.Literal('manual'),
      Type.Literal('trace'),
      Type.Literal('span'),
      Type.Literal('sdk'),
    ]),
    data: JsonNodeSchema,
    description: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    evaluators: Type.Optional(Type.Array(EvaluatorItemCompareSchema)),
    execution_policy: Type.Optional(ExecutionPolicyCompareSchema),
    experiment_items: Type.Optional(Type.Array(ExperimentItemCompareSchema, { readOnly: true })),
    run_summaries_by_experiment: Type.Optional(
      Type.Record(Type.String(), ExperimentRunSummaryCompareSchema, { readOnly: true }),
    ),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'DatasetItem_Compare' },
)

export type DatasetItemCompare = Static<typeof DatasetItemCompareSchema>

export const DatasetItemPageCompareSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(DatasetItemCompareSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    columns: Type.Optional(Type.Array(ColumnCompareSchema, { uniqueItems: true })),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DatasetItemPage_Compare' },
)

export type DatasetItemPageCompare = Static<typeof DatasetItemPageCompareSchema>

export const DatasetVersionSummaryPublicSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier of the version' }),
    ),
    version_hash: Type.Optional(Type.String({ description: 'Hash of the version content' })),
    version_name: Type.Optional(
      Type.String({ description: "Sequential version name formatted as 'v1', 'v2', etc." }),
    ),
    change_description: Type.Optional(
      Type.String({ description: 'Description of changes in this version' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'Tags associated with this version' }), {
        uniqueItems: true,
        description: 'Tags associated with this version',
      }),
    ),
  },
  {
    ref: 'DatasetVersionSummary_Public',
    description: 'Summary of the latest dataset version',
    readOnly: true,
  },
)

export type DatasetVersionSummaryPublic = Static<typeof DatasetVersionSummaryPublicSchema>

export const DatasetPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    type: Type.Optional(Type.Union([Type.Literal('dataset'), Type.Literal('evaluation_suite')])),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    experiment_count: Type.Optional(Type.Integer({ readOnly: true })),
    dataset_items_count: Type.Optional(Type.Integer({ readOnly: true })),
    optimization_count: Type.Optional(Type.Integer({ readOnly: true })),
    most_recent_experiment_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_created_experiment_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    most_recent_optimization_at: Type.Optional(
      Type.String({ format: 'date-time', readOnly: true }),
    ),
    last_created_optimization_at: Type.Optional(
      Type.String({ format: 'date-time', readOnly: true }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('processing'),
          Type.Literal('completed'),
          Type.Literal('failed'),
        ],
        { readOnly: true },
      ),
    ),
    latest_version: Type.Optional(DatasetVersionSummaryPublicSchema),
  },
  { ref: 'Dataset_Public' },
)

export type DatasetPublic = Static<typeof DatasetPublicSchema>

export const DatasetPagePublicSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(DatasetPublicSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DatasetPage_Public' },
)

export type DatasetPagePublic = Static<typeof DatasetPagePublicSchema>

export const DatasetIdentifierPublicSchema = Type.Object(
  { dataset_name: Type.String({ minLength: 1 }), project_name: Type.Optional(Type.String()) },
  { ref: 'DatasetIdentifier_Public' },
)

export type DatasetIdentifierPublic = Static<typeof DatasetIdentifierPublicSchema>

export const ProjectStatItemObjectPublicSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('COUNT'), Type.Literal('PERCENTAGE'), Type.Literal('AVG')]),
    ),
  },
  { ref: 'ProjectStatItemObject_Public' },
)

export type ProjectStatItemObjectPublic = Static<typeof ProjectStatItemObjectPublicSchema>

export const AvgValueStatPublicSchema = Type.Intersect(
  [ProjectStatItemObjectPublicSchema, Type.Object({ value: Type.Optional(Type.Number()) })],
  { ref: 'AvgValueStat_Public' },
)

export type AvgValueStatPublic = Static<typeof AvgValueStatPublicSchema>

export const CountValueStatPublicSchema = Type.Intersect(
  [ProjectStatItemObjectPublicSchema, Type.Object({ value: Type.Optional(Type.Integer()) })],
  { ref: 'CountValueStat_Public' },
)

export type CountValueStatPublic = Static<typeof CountValueStatPublicSchema>

export const PercentageValuesPublicSchema = Type.Object(
  {
    p50: Type.Optional(Type.Number()),
    p90: Type.Optional(Type.Number()),
    p99: Type.Optional(Type.Number()),
  },
  { ref: 'PercentageValues_Public' },
)

export type PercentageValuesPublic = Static<typeof PercentageValuesPublicSchema>

export const PercentageValueStatPublicSchema = Type.Intersect(
  [
    ProjectStatItemObjectPublicSchema,
    Type.Object({ value: Type.Optional(PercentageValuesPublicSchema) }),
  ],
  { ref: 'PercentageValueStat_Public' },
)

export type PercentageValueStatPublic = Static<typeof PercentageValueStatPublicSchema>

export const ProjectStatsPublicSchema = Type.Object(
  { stats: Type.Optional(Type.Array(ProjectStatItemObjectPublicSchema)) },
  { ref: 'ProjectStats_Public' },
)

export type ProjectStatsPublic = Static<typeof ProjectStatsPublicSchema>

export const DatasetExportJobPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    dataset_name: Type.Optional(Type.String({ readOnly: true })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING'),
          Type.Literal('PROCESSING'),
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
        ],
        { readOnly: true },
      ),
    ),
    file_path: Type.Optional(Type.String({ readOnly: true })),
    error_message: Type.Optional(Type.String({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    expires_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    viewed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'DatasetExportJob_Public' },
)

export type DatasetExportJobPublic = Static<typeof DatasetExportJobPublicSchema>

export const ExperimentItemPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    experiment_id: Type.String({ format: 'uuid' }),
    dataset_item_id: Type.String({ format: 'uuid' }),
    trace_id: Type.String({ format: 'uuid' }),
    project_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    trace_visibility_mode: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('hidden')], { readOnly: true }),
    ),
  },
  { ref: 'ExperimentItem_Public' },
)

export type ExperimentItemPublic = Static<typeof ExperimentItemPublicSchema>

export const ExperimentRunSummaryPublicSchema = Type.Object(
  {
    passed_runs: Type.Optional(Type.Integer()),
    total_runs: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.Union([Type.Literal('passed'), Type.Literal('failed')])),
  },
  { ref: 'ExperimentRunSummary_Public', readOnly: true },
)

export type ExperimentRunSummaryPublic = Static<typeof ExperimentRunSummaryPublicSchema>

export const DatasetItemPublicSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      }),
    ),
    dataset_item_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
        readOnly: true,
      }),
    ),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    span_id: Type.Optional(Type.String({ format: 'uuid' })),
    source: Type.Union([
      Type.Literal('manual'),
      Type.Literal('trace'),
      Type.Literal('span'),
      Type.Literal('sdk'),
    ]),
    data: JsonNodeSchema,
    description: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    evaluators: Type.Optional(Type.Array(EvaluatorItemPublicSchema)),
    execution_policy: Type.Optional(ExecutionPolicyPublicSchema),
    experiment_items: Type.Optional(Type.Array(ExperimentItemPublicSchema, { readOnly: true })),
    run_summaries_by_experiment: Type.Optional(
      Type.Record(Type.String(), ExperimentRunSummaryPublicSchema, { readOnly: true }),
    ),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'DatasetItem_Public' },
)

export type DatasetItemPublic = Static<typeof DatasetItemPublicSchema>

export const ColumnPublicSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('string'),
          Type.Literal('number'),
          Type.Literal('object'),
          Type.Literal('boolean'),
          Type.Literal('array'),
          Type.Literal('null'),
        ]),
        { uniqueItems: true },
      ),
    ),
    filter_field_prefix: Type.Optional(Type.String()),
    filterField: Type.Optional(
      Type.String({ description: 'The field to use for filtering', readOnly: true }),
    ),
  },
  { ref: 'Column_Public' },
)

export type ColumnPublic = Static<typeof ColumnPublicSchema>

export const DatasetItemPagePublicSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(DatasetItemPublicSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    columns: Type.Optional(Type.Array(ColumnPublicSchema, { uniqueItems: true })),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DatasetItemPage_Public' },
)

export type DatasetItemPagePublic = Static<typeof DatasetItemPagePublicSchema>

export const ColumnSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('string'),
          Type.Literal('number'),
          Type.Literal('object'),
          Type.Literal('boolean'),
          Type.Literal('array'),
          Type.Literal('null'),
        ]),
        { uniqueItems: true },
      ),
    ),
    filter_field_prefix: Type.Optional(Type.String()),
    filterField: Type.Optional(
      Type.String({ description: 'The field to use for filtering', readOnly: true }),
    ),
  },
  { ref: 'Column' },
)

export type Column = Static<typeof ColumnSchema>

export const PageColumnsSchema = Type.Object(
  { columns: Type.Optional(Type.Array(ColumnSchema)) },
  { ref: 'PageColumns' },
)

export type PageColumns = Static<typeof PageColumnsSchema>

export const ChunkedOutputJsonNodeSchema = Type.Object(
  {
    type: Type.Optional(Type.Object({ typeName: Type.Optional(Type.String()) })),
    closed: Type.Optional(Type.Boolean()),
  },
  { ref: 'ChunkedOutputJsonNode' },
)

export type ChunkedOutputJsonNode = Static<typeof ChunkedOutputJsonNodeSchema>

export const DatasetExperimentItemStreamRequestSchema = Type.Object(
  {
    dataset_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Dataset ID. Set this or dataset_name' }),
    ),
    dataset_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        description: 'Dataset name. Set this or dataset_id',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        description: 'Project of the dataset, used with dataset_name',
      }),
    ),
    dataset_versions: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          description:
            "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
        }),
        {
          minItems: 1,
          maxItems: 20,
          uniqueItems: true,
          description:
            "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
        },
      ),
    ),
    filters: Type.Optional(
      Type.String({
        description:
          'JSON array of dataset item filters, evaluated against the newest version of each item that the experiments reference',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2000,
        description: 'Maximum number of experiment items to return',
        default: 2000,
      }),
    ),
    last_retrieved_experiment_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional hint: experiment_id of the last experiment item received. Used only if that item was deleted, to resume from the start of its experiment instead of from the start of the stream. Requires last_retrieved_id',
      }),
    ),
    last_retrieved_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'id of the last experiment item received' }),
    ),
    truncate: Type.Optional(
      Type.Boolean({
        description: 'Truncate image included in either input, output or metadata',
        default: true,
      }),
    ),
  },
  { ref: 'DatasetExperimentItemStreamRequest' },
)

export type DatasetExperimentItemStreamRequest = Static<
  typeof DatasetExperimentItemStreamRequestSchema
>

export const DatasetItemStreamRequestSchema = Type.Object(
  {
    dataset_name: Type.String({ minLength: 1 }),
    last_retrieved_id: Type.Optional(Type.String({ format: 'uuid' })),
    steam_limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 2000 })),
    dataset_version: Type.Optional(Type.String()),
    project_name: Type.Optional(Type.String()),
    filters: Type.Optional(Type.String()),
  },
  { ref: 'DatasetItemStreamRequest' },
)

export type DatasetItemStreamRequest = Static<typeof DatasetItemStreamRequestSchema>

export const DatasetUpdateSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'DatasetUpdate' },
)

export type DatasetUpdate = Static<typeof DatasetUpdateSchema>

export const DatasetVersionDiffStatsSchema = Type.Object(
  {
    itemsAdded: Type.Optional(Type.Integer()),
    itemsModified: Type.Optional(Type.Integer()),
    itemsDeleted: Type.Optional(Type.Integer()),
    itemsUnchanged: Type.Optional(Type.Integer()),
  },
  { ref: 'DatasetVersionDiffStats' },
)

export type DatasetVersionDiffStats = Static<typeof DatasetVersionDiffStatsSchema>

export const DatasetVersionDiffSchema = Type.Object(
  {
    from_version: Type.Optional(Type.String()),
    to_version: Type.Optional(Type.String()),
    statistics: Type.Optional(DatasetVersionDiffStatsSchema),
  },
  { ref: 'DatasetVersionDiff' },
)

export type DatasetVersionDiff = Static<typeof DatasetVersionDiffSchema>

export const DatasetVersionTagSchema = Type.Object(
  { tag: Type.String({ minLength: 0, maxLength: 100 }) },
  { ref: 'DatasetVersionTag' },
)

export type DatasetVersionTag = Static<typeof DatasetVersionTagSchema>

export const DatasetVersionPagePublicSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(DatasetVersionPublicSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'DatasetVersionPage_Public' },
)

export type DatasetVersionPagePublic = Static<typeof DatasetVersionPagePublicSchema>

export const DatasetVersionRestorePublicSchema = Type.Object(
  {
    version_ref: Type.String({ minLength: 1, description: 'Version hash or tag to restore from' }),
  },
  { ref: 'DatasetVersionRestore_Public' },
)

export type DatasetVersionRestorePublic = Static<typeof DatasetVersionRestorePublicSchema>

export const DatasetVersionRetrieveRequestPublicSchema = Type.Object(
  {
    version_name: Type.String({
      pattern: '^v\\d+$',
      minLength: 1,
      description: "Version name in format 'vN' (e.g., 'v1', 'v373')",
      examples: ['v1'],
    }),
  },
  { ref: 'DatasetVersionRetrieveRequest_Public' },
)

export type DatasetVersionRetrieveRequestPublic = Static<
  typeof DatasetVersionRetrieveRequestPublicSchema
>

export const DatasetVersionUpdatePublicSchema = Type.Object(
  {
    change_description: Type.Optional(
      Type.String({
        description: 'Optional description of changes in this version',
        examples: ['Updated baseline version'],
      }),
    ),
    tags_to_add: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 0,
          maxLength: 100,
          description: 'Optional list of tags to add to this version',
          examples: ['["production","reviewed"]'],
        }),
        {
          minItems: 0,
          maxItems: 100,
          description: 'Optional list of tags to add to this version',
          examples: [['production', 'reviewed']],
        },
      ),
    ),
  },
  { ref: 'DatasetVersionUpdate_Public' },
)

export type DatasetVersionUpdatePublic = Static<typeof DatasetVersionUpdatePublicSchema>

export const EnvironmentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 500 })),
    color: Type.Optional(Type.String({ minLength: 0, maxLength: 20 })),
    position: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Environment' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const EnvironmentWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 500 })),
    color: Type.Optional(Type.String({ minLength: 0, maxLength: 20 })),
    position: Type.Optional(Type.Integer()),
  },
  { ref: 'Environment_Write' },
)

export type EnvironmentWrite = Static<typeof EnvironmentWriteSchema>

export const EnvironmentPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 500 })),
    color: Type.Optional(Type.String({ minLength: 0, maxLength: 20 })),
    position: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Environment_Public' },
)

export type EnvironmentPublic = Static<typeof EnvironmentPublicSchema>

export const EnvironmentPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(EnvironmentPublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'EnvironmentPage_Public' },
)

export type EnvironmentPagePublic = Static<typeof EnvironmentPagePublicSchema>

export const EnvironmentUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 })),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 500 })),
    color: Type.Optional(Type.String({ minLength: 0, maxLength: 20 })),
    position: Type.Optional(Type.Integer()),
  },
  { ref: 'EnvironmentUpdate' },
)

export type EnvironmentUpdate = Static<typeof EnvironmentUpdateSchema>

export const ExperimentScoreSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), value: Type.Number() },
  { ref: 'ExperimentScore' },
)

export type ExperimentScore = Static<typeof ExperimentScoreSchema>

export const ExperimentUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    metadata: Type.Optional(JsonNodeSchema),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags',
      }),
    ),
    tags_to_add: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags to add' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to add',
      }),
    ),
    tags_to_remove: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags to remove' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to remove',
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('regular'),
        Type.Literal('trial'),
        Type.Literal('mini-batch'),
        Type.Literal('mutation'),
      ]),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('running'),
          Type.Literal('completed'),
          Type.Literal('cancelled'),
          Type.Literal('failed'),
        ],
        { description: 'The status of the experiment' },
      ),
    ),
    experiment_scores: Type.Optional(Type.Array(ExperimentScoreSchema)),
  },
  { ref: 'ExperimentUpdate' },
)

export type ExperimentUpdate = Static<typeof ExperimentUpdateSchema>

export const ExperimentBatchUpdateSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({ format: 'uuid', description: 'List of experiment IDs to update (max 1000)' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'List of experiment IDs to update (max 1000)',
      },
    ),
    update: ExperimentUpdateSchema,
    merge_tags: Type.Optional(
      Type.Boolean({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      }),
    ),
  },
  { ref: 'ExperimentBatchUpdate', description: 'Request to batch update multiple experiments' },
)

export type ExperimentBatchUpdate = Static<typeof ExperimentBatchUpdateSchema>

export const IdsHolderSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
  },
  { ref: 'IdsHolder' },
)

export type IdsHolder = Static<typeof IdsHolderSchema>

export const AssertionScoreAverageSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), value: Type.Number() },
  {
    ref: 'AssertionScoreAverage',
    description:
      'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
    readOnly: true,
  },
)

export type AssertionScoreAverage = Static<typeof AssertionScoreAverageSchema>

export const PercentageValuesSchema = Type.Object(
  {
    p50: Type.Optional(Type.Number()),
    p90: Type.Optional(Type.Number()),
    p99: Type.Optional(Type.Number()),
  },
  { ref: 'PercentageValues' },
)

export type PercentageValues = Static<typeof PercentageValuesSchema>

export const PromptVersionLinkSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    commit: Type.Optional(Type.String({ readOnly: true })),
    version_number: Type.Optional(
      Type.String({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      }),
    ),
    prompt_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    prompt_name: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'PromptVersionLink' },
)

export type PromptVersionLink = Static<typeof PromptVersionLinkSchema>

export const ExperimentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    dataset_name: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      }),
    ),
    name: Type.Optional(Type.String()),
    metadata: Type.Optional(JsonListStringSchema),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100 }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('regular'),
        Type.Literal('trial'),
        Type.Literal('mini-batch'),
        Type.Literal('mutation'),
      ]),
    ),
    evaluation_method: Type.Optional(
      Type.Union([Type.Literal('dataset'), Type.Literal('evaluation_suite')]),
    ),
    optimization_id: Type.Optional(Type.String({ format: 'uuid' })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreAverageSchema, { readOnly: true })),
    comments: Type.Optional(Type.Array(CommentSchema, { readOnly: true })),
    trace_count: Type.Optional(Type.Integer({ readOnly: true })),
    dataset_item_count: Type.Optional(Type.Integer({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    duration: Type.Optional(PercentageValuesSchema),
    total_estimated_cost: Type.Optional(Type.Number({ readOnly: true })),
    total_estimated_cost_avg: Type.Optional(Type.Number({ readOnly: true })),
    usage: Type.Optional(
      Type.Record(Type.String(), Type.Number({ readOnly: true }), { readOnly: true }),
    ),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('cancelled'),
        Type.Literal('failed'),
      ]),
    ),
    finished_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the run stopped producing items. Unset while it may still produce more, whatever its status',
        readOnly: true,
      }),
    ),
    experiment_scores: Type.Optional(Type.Array(ExperimentScoreSchema)),
    prompt_version: Type.Optional(PromptVersionLinkSchema),
    prompt_versions: Type.Optional(Type.Array(PromptVersionLinkSchema)),
    dataset_version_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      }),
    ),
    dataset_version_summary: Type.Optional(DatasetVersionSummarySchema),
    pass_rate: Type.Optional(
      Type.Number({
        description:
          'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
        readOnly: true,
      }),
    ),
    passed_count: Type.Optional(
      Type.Integer({
        description:
          'Number of items that passed for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description:
          'Total number of items for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
    ),
    assertion_scores: Type.Optional(
      Type.Array(AssertionScoreAverageSchema, {
        description:
          'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Experiment' },
)

export type Experiment = Static<typeof ExperimentSchema>

export const ExperimentScoreWriteSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), value: Type.Number() },
  { ref: 'ExperimentScore_Write' },
)

export type ExperimentScoreWrite = Static<typeof ExperimentScoreWriteSchema>

export const JsonListStringWriteSchema = Type.Union(
  [Type.Object({}), Type.Array(Type.Object({})), Type.String()],
  { ref: 'JsonListString_Write' },
)

export type JsonListStringWrite = Static<typeof JsonListStringWriteSchema>

export const PromptVersionLinkWriteSchema = Type.Object(
  { id: Type.String({ format: 'uuid' }) },
  { ref: 'PromptVersionLink_Write' },
)

export type PromptVersionLinkWrite = Static<typeof PromptVersionLinkWriteSchema>

export const ExperimentWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    dataset_name: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      }),
    ),
    name: Type.Optional(Type.String()),
    metadata: Type.Optional(JsonListStringWriteSchema),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100 }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('regular'),
        Type.Literal('trial'),
        Type.Literal('mini-batch'),
        Type.Literal('mutation'),
      ]),
    ),
    evaluation_method: Type.Optional(
      Type.Union([Type.Literal('dataset'), Type.Literal('evaluation_suite')]),
    ),
    optimization_id: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('cancelled'),
        Type.Literal('failed'),
      ]),
    ),
    experiment_scores: Type.Optional(Type.Array(ExperimentScoreWriteSchema)),
    prompt_version: Type.Optional(PromptVersionLinkWriteSchema),
    prompt_versions: Type.Optional(Type.Array(PromptVersionLinkWriteSchema)),
    dataset_version_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      }),
    ),
  },
  { ref: 'Experiment_Write' },
)

export type ExperimentWrite = Static<typeof ExperimentWriteSchema>

export const ExperimentItemsBatchSchema = Type.Object(
  {
    experiment_items: Type.Array(ExperimentItemSchema, {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
  },
  { ref: 'ExperimentItemsBatch' },
)

export type ExperimentItemsBatch = Static<typeof ExperimentItemsBatchSchema>

export const ExperimentItemsDeleteSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
  },
  { ref: 'ExperimentItemsDelete' },
)

export type ExperimentItemsDelete = Static<typeof ExperimentItemsDeleteSchema>

export const DeleteIdsHolderSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
  },
  { ref: 'DeleteIdsHolder' },
)

export type DeleteIdsHolder = Static<typeof DeleteIdsHolderSchema>

export const ExperimentInfoSchema = Type.Object(
  {
    experiment_id: Type.Optional(Type.String({ format: 'uuid' })),
    prompt_index: Type.Optional(Type.Integer()),
    total_items: Type.Optional(Type.Integer()),
  },
  { ref: 'ExperimentInfo' },
)

export type ExperimentInfo = Static<typeof ExperimentInfoSchema>

export const ExperimentExecutionResponseSchema = Type.Object(
  {
    experiments: Type.Optional(Type.Array(ExperimentInfoSchema)),
    total_items: Type.Optional(Type.Integer()),
  },
  { ref: 'ExperimentExecutionResponse' },
)

export type ExperimentExecutionResponse = Static<typeof ExperimentExecutionResponseSchema>

export const PromptVariantSchema = Type.Object(
  {
    model: Type.String({ minLength: 1 }),
    messages: Type.Array(MessageSchema, { minItems: 1 }),
    configs: Type.Optional(Type.Record(Type.String(), JsonNodeSchema)),
    prompt_versions: Type.Optional(Type.Array(PromptVersionLinkSchema)),
    experiment_name: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  },
  { ref: 'PromptVariant' },
)

export type PromptVariant = Static<typeof PromptVariantSchema>

export const ExperimentExecutionRequestSchema = Type.Object(
  {
    dataset_name: Type.String({ minLength: 1 }),
    dataset_version_id: Type.Optional(Type.String({ format: 'uuid' })),
    prompts: Type.Array(PromptVariantSchema, { minItems: 1 }),
    project_name: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    dataset_id: Type.String({ format: 'uuid' }),
    version_hash: Type.Optional(Type.String()),
    prompt_versions: Type.Optional(Type.Array(PromptVersionLinkSchema)),
    selected_rule_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    filters: Type.Optional(Type.String()),
  },
  { ref: 'ExperimentExecutionRequest' },
)

export type ExperimentExecutionRequest = Static<typeof ExperimentExecutionRequestSchema>

export const AnnotationQueueReferenceSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Annotation queue ID' }),
    name: Type.String({ description: 'Annotation queue name' }),
  },
  {
    ref: 'AnnotationQueueReference',
    description: 'Annotation queue reference with ID and name',
    readOnly: true,
  },
)

export type AnnotationQueueReference = Static<typeof AnnotationQueueReferenceSchema>

export const CheckSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.Literal('TOPIC'),
        Type.Literal('PII'),
        Type.Literal('LLM_JUDGE'),
        Type.Literal('PROMPT_INJECTION'),
        Type.Literal('CUSTOM_CLASSIFIER'),
      ]),
    ),
    result: Type.Optional(Type.Union([Type.Literal('passed'), Type.Literal('failed')])),
  },
  { ref: 'Check' },
)

export type Check = Static<typeof CheckSchema>

export const ErrorInfoSchema = Type.Object(
  {
    exception_type: Type.String({ minLength: 1 }),
    message: Type.Optional(Type.String()),
    traceback: Type.String({ minLength: 1 }),
  },
  { ref: 'ErrorInfo' },
)

export type ErrorInfo = Static<typeof ErrorInfoSchema>

export const GuardrailsValidationSchema = Type.Object(
  {
    span_id: Type.Optional(Type.String({ format: 'uuid' })),
    checks: Type.Optional(Type.Array(CheckSchema)),
  },
  { ref: 'GuardrailsValidation', readOnly: true },
)

export type GuardrailsValidation = Static<typeof GuardrailsValidationSchema>

export const ExperimentItemReferenceSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Experiment ID' }),
    name: Type.String({ description: 'Experiment name' }),
    dataset_id: Type.String({ format: 'uuid', description: 'Dataset ID' }),
    dataset_item_id: Type.String({ format: 'uuid', description: 'Dataset Item ID' }),
  },
  {
    ref: 'ExperimentItemReference',
    description: 'Experiment reference with ID, name, dataset ID, and dataset item ID',
    readOnly: true,
  },
)

export type ExperimentItemReference = Static<typeof ExperimentItemReferenceSchema>

export const TraceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.Optional(Type.String()),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringSchema),
    output: Type.Optional(JsonListStringSchema),
    metadata: Type.Optional(JsonListStringSchema),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    error_info: Type.Optional(ErrorInfoSchema),
    usage: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ readOnly: true }), { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreSchema, { readOnly: true })),
    span_feedback_scores: Type.Optional(
      Type.Array(FeedbackScoreSchema, {
        description:
          'Aggregated feedback scores from all spans in this trace, averaged by score name',
        readOnly: true,
      }),
    ),
    comments: Type.Optional(Type.Array(CommentSchema, { readOnly: true })),
    guardrails_validations: Type.Optional(
      Type.Array(GuardrailsValidationSchema, { readOnly: true }),
    ),
    total_estimated_cost: Type.Optional(Type.Number({ readOnly: true })),
    span_count: Type.Optional(Type.Integer({ readOnly: true })),
    duration: Type.Optional(
      Type.Number({
        description:
          'Duration in milliseconds as a decimal number to support sub-millisecond precision',
        readOnly: true,
      }),
    ),
    ttft: Type.Optional(Type.Number({ description: 'Time to first token in milliseconds' })),
    thread_id: Type.Optional(Type.String()),
    visibility_mode: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('hidden')], { readOnly: true }),
    ),
    llm_span_count: Type.Optional(Type.Integer({ readOnly: true })),
    has_tool_spans: Type.Optional(Type.Boolean({ readOnly: true })),
    providers: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'List of unique provider names from all spans in this trace, sorted alphabetically',
          readOnly: true,
        }),
        {
          description:
            'List of unique provider names from all spans in this trace, sorted alphabetically',
          readOnly: true,
        },
      ),
    ),
    experiment: Type.Optional(ExperimentItemReferenceSchema),
    annotation_queues: Type.Optional(
      Type.Array(AnnotationQueueReferenceSchema, {
        description: 'Annotation queues this trace is currently an item of',
        readOnly: true,
      }),
    ),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'Trace' },
)

export type Trace = Static<typeof TraceSchema>

export const SpanSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    parent_span_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('general'),
        Type.Literal('tool'),
        Type.Literal('llm'),
        Type.Literal('guardrail'),
      ]),
    ),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringSchema),
    output: Type.Optional(JsonListStringSchema),
    metadata: Type.Optional(JsonListStringSchema),
    model: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    usage: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    error_info: Type.Optional(ErrorInfoSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreSchema, { readOnly: true })),
    comments: Type.Optional(Type.Array(CommentSchema, { readOnly: true })),
    total_estimated_cost: Type.Optional(Type.Number({ minimum: 0 })),
    total_estimated_cost_version: Type.Optional(Type.String()),
    duration: Type.Optional(
      Type.Number({
        description:
          'Duration in milliseconds as a decimal number to support sub-millisecond precision',
        readOnly: true,
      }),
    ),
    ttft: Type.Optional(Type.Number({ description: 'Time to first token in milliseconds' })),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'Span' },
)

export type Span = Static<typeof SpanSchema>

export const ExperimentItemBulkRecordSchema = Type.Object(
  {
    dataset_item_id: Type.String({ format: 'uuid' }),
    evaluate_task_result: Type.Optional(JsonListStringSchema),
    trace: Type.Optional(TraceSchema),
    spans: Type.Optional(Type.Array(SpanSchema, { minItems: 0, maxItems: 100 })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreSchema, { minItems: 0, maxItems: 100 })),
  },
  { ref: 'ExperimentItemBulkRecord' },
)

export type ExperimentItemBulkRecord = Static<typeof ExperimentItemBulkRecordSchema>

export const ExperimentItemBulkUploadSchema = Type.Object(
  {
    experiment_name: Type.String({ minLength: 1 }),
    dataset_name: Type.String({ minLength: 1 }),
    experiment_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
      }),
    ),
    items: Type.Array(ExperimentItemBulkRecordSchema, { minItems: 1, maxItems: 1000 }),
  },
  { ref: 'ExperimentItemBulkUpload' },
)

export type ExperimentItemBulkUpload = Static<typeof ExperimentItemBulkUploadSchema>

export const ErrorInfoExperimentItemBulkWriteViewSchema = Type.Object(
  {
    exception_type: Type.String({ minLength: 1 }),
    message: Type.Optional(Type.String()),
    traceback: Type.String({ minLength: 1 }),
  },
  { ref: 'ErrorInfo_ExperimentItemBulkWriteView' },
)

export type ErrorInfoExperimentItemBulkWriteView = Static<
  typeof ErrorInfoExperimentItemBulkWriteViewSchema
>

export const JsonListStringExperimentItemBulkWriteViewSchema = Type.Union(
  [Type.Object({}), Type.Array(Type.Object({})), Type.String()],
  { ref: 'JsonListString_ExperimentItemBulkWriteView' },
)

export type JsonListStringExperimentItemBulkWriteView = Static<
  typeof JsonListStringExperimentItemBulkWriteViewSchema
>

export const TraceExperimentItemBulkWriteViewSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    name: Type.Optional(Type.String()),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    output: Type.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    metadata: Type.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    error_info: Type.Optional(ErrorInfoExperimentItemBulkWriteViewSchema),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    ttft: Type.Optional(Type.Number({ description: 'Time to first token in milliseconds' })),
    thread_id: Type.Optional(Type.String()),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  {
    ref: 'Trace_ExperimentItemBulkWriteView',
    description:
      'Please provide either none, only one of evaluate_task_result or trace, but never both',
  },
)

export type TraceExperimentItemBulkWriteView = Static<typeof TraceExperimentItemBulkWriteViewSchema>

export const SpanExperimentItemBulkWriteViewSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    parent_span_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('general'),
        Type.Literal('tool'),
        Type.Literal('llm'),
        Type.Literal('guardrail'),
      ]),
    ),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    output: Type.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    metadata: Type.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    model: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    usage: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    error_info: Type.Optional(ErrorInfoExperimentItemBulkWriteViewSchema),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    total_estimated_cost: Type.Optional(Type.Number({ minimum: 0 })),
    total_estimated_cost_version: Type.Optional(Type.String()),
    ttft: Type.Optional(Type.Number({ description: 'Time to first token in milliseconds' })),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'Span_ExperimentItemBulkWriteView' },
)

export type SpanExperimentItemBulkWriteView = Static<typeof SpanExperimentItemBulkWriteViewSchema>

export const ValueEntryExperimentItemBulkWriteViewSchema = Type.Object(
  {
    value: Type.Optional(Type.Number()),
    reason: Type.Optional(Type.String()),
    category_name: Type.Optional(Type.String()),
    source: Type.Optional(
      Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    ),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    span_type: Type.Optional(Type.String()),
    span_id: Type.Optional(Type.String()),
    source_queue_id: Type.Optional(Type.String()),
    author: Type.Optional(Type.String()),
  },
  { ref: 'ValueEntry_ExperimentItemBulkWriteView', readOnly: true },
)

export type ValueEntryExperimentItemBulkWriteView = Static<
  typeof ValueEntryExperimentItemBulkWriteViewSchema
>

export const FeedbackScoreExperimentItemBulkWriteViewSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    category_name: Type.Optional(Type.String()),
    value: Type.Number({ minimum: -1000000000, maximum: 1000000000 }),
    reason: Type.Optional(Type.String()),
    source: Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    value_by_author: Type.Optional(
      Type.Record(Type.String(), ValueEntryExperimentItemBulkWriteViewSchema, { readOnly: true }),
    ),
  },
  { ref: 'FeedbackScore_ExperimentItemBulkWriteView' },
)

export type FeedbackScoreExperimentItemBulkWriteView = Static<
  typeof FeedbackScoreExperimentItemBulkWriteViewSchema
>

export const ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema = Type.Object(
  {
    dataset_item_id: Type.String({ format: 'uuid' }),
    evaluate_task_result: Type.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    trace: Type.Optional(TraceExperimentItemBulkWriteViewSchema),
    spans: Type.Optional(
      Type.Array(SpanExperimentItemBulkWriteViewSchema, { minItems: 0, maxItems: 100 }),
    ),
    feedback_scores: Type.Optional(
      Type.Array(FeedbackScoreExperimentItemBulkWriteViewSchema, { minItems: 0, maxItems: 100 }),
    ),
  },
  { ref: 'ExperimentItemBulkRecord_ExperimentItemBulkWriteView' },
)

export type ExperimentItemBulkRecordExperimentItemBulkWriteView = Static<
  typeof ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema
>

export const ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema = Type.Object(
  {
    experiment_name: Type.String({ minLength: 1 }),
    dataset_name: Type.String({ minLength: 1 }),
    experiment_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
      }),
    ),
    items: Type.Array(ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema, {
      minItems: 1,
      maxItems: 1000,
    }),
  },
  { ref: 'ExperimentItemBulkUpload_ExperimentItemBulkWriteView' },
)

export type ExperimentItemBulkUploadExperimentItemBulkWriteView = Static<
  typeof ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema
>

export const AssertionScoreAveragePublicSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), value: Type.Number() },
  {
    ref: 'AssertionScoreAverage_Public',
    description:
      'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
    readOnly: true,
  },
)

export type AssertionScoreAveragePublic = Static<typeof AssertionScoreAveragePublicSchema>

export const CommentPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    text: Type.String({ minLength: 1 }),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Comment_Public', readOnly: true },
)

export type CommentPublic = Static<typeof CommentPublicSchema>

export const JsonListStringPublicSchema = Type.Union(
  [Type.Object({}), Type.Array(Type.Object({})), Type.String()],
  { ref: 'JsonListString_Public' },
)

export type JsonListStringPublic = Static<typeof JsonListStringPublicSchema>

export const ExperimentScorePublicSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), value: Type.Number() },
  { ref: 'ExperimentScore_Public' },
)

export type ExperimentScorePublic = Static<typeof ExperimentScorePublicSchema>

export const PromptVersionLinkPublicSchema = Type.Object(
  {
    prompt_version_id: Type.Optional(Type.String({ format: 'uuid' })),
    commit: Type.Optional(Type.String()),
    prompt_id: Type.Optional(Type.String({ format: 'uuid' })),
    prompt_name: Type.Optional(Type.String()),
  },
  { ref: 'PromptVersionLink_Public' },
)

export type PromptVersionLinkPublic = Static<typeof PromptVersionLinkPublicSchema>

export const ExperimentPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    dataset_name: Type.Union([Type.String({ minLength: 1 }), Type.Null()]),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      }),
    ),
    name: Type.Optional(Type.String()),
    metadata: Type.Optional(JsonListStringPublicSchema),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100 }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('regular'),
        Type.Literal('trial'),
        Type.Literal('mini-batch'),
        Type.Literal('mutation'),
      ]),
    ),
    evaluation_method: Type.Optional(
      Type.Union([Type.Literal('dataset'), Type.Literal('evaluation_suite')]),
    ),
    optimization_id: Type.Optional(Type.String({ format: 'uuid' })),
    feedback_scores: Type.Optional(
      Type.Array(FeedbackScoreAveragePublicSchema, { readOnly: true }),
    ),
    comments: Type.Optional(Type.Array(CommentPublicSchema, { readOnly: true })),
    trace_count: Type.Optional(Type.Integer({ readOnly: true })),
    dataset_item_count: Type.Optional(Type.Integer({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    duration: Type.Optional(PercentageValuesPublicSchema),
    total_estimated_cost: Type.Optional(Type.Number({ readOnly: true })),
    total_estimated_cost_avg: Type.Optional(Type.Number({ readOnly: true })),
    usage: Type.Optional(
      Type.Record(Type.String(), Type.Number({ readOnly: true }), { readOnly: true }),
    ),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('cancelled'),
        Type.Literal('failed'),
      ]),
    ),
    finished_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the run stopped producing items. Unset while it may still produce more, whatever its status',
        readOnly: true,
      }),
    ),
    experiment_scores: Type.Optional(Type.Array(ExperimentScorePublicSchema)),
    prompt_version: Type.Optional(PromptVersionLinkPublicSchema),
    prompt_versions: Type.Optional(Type.Array(PromptVersionLinkPublicSchema)),
    dataset_version_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      }),
    ),
    dataset_version_summary: Type.Optional(DatasetVersionSummaryPublicSchema),
    pass_rate: Type.Optional(
      Type.Number({
        description:
          'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
        readOnly: true,
      }),
    ),
    passed_count: Type.Optional(
      Type.Integer({
        description:
          'Number of items that passed for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description:
          'Total number of items for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
    ),
    assertion_scores: Type.Optional(
      Type.Array(AssertionScoreAveragePublicSchema, {
        description:
          'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Experiment_Public' },
)

export type ExperimentPublic = Static<typeof ExperimentPublicSchema>

export const ExperimentPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(ExperimentPublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ExperimentPage_Public' },
)

export type ExperimentPagePublic = Static<typeof ExperimentPagePublicSchema>

export const ScoreNamePublicSchema = Type.Object(
  { name: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'ScoreName_Public' },
)

export type ScoreNamePublic = Static<typeof ScoreNamePublicSchema>

export const FeedbackScoreNamesPublicSchema = Type.Object(
  { scores: Type.Optional(Type.Array(ScoreNamePublicSchema)) },
  { ref: 'FeedbackScoreNames_Public' },
)

export type FeedbackScoreNamesPublic = Static<typeof FeedbackScoreNamesPublicSchema>

export const GroupContentSchema = Type.Object(
  { label: Type.Optional(Type.String()) },
  { ref: 'GroupContent' },
)

export type GroupContent = Static<typeof GroupContentSchema>

export const GroupDetailSchema = Type.Object(
  { group_sorting: Type.Optional(Type.Array(Type.String())) },
  { ref: 'GroupDetail' },
)

export type GroupDetail = Static<typeof GroupDetailSchema>

export const GroupDetailsSchema = Type.Object(
  { groups_details: Type.Optional(Type.Array(GroupDetailSchema)) },
  { ref: 'GroupDetails' },
)

export type GroupDetails = Static<typeof GroupDetailsSchema>

export const ExperimentGroupResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.Record(Type.String(), GroupContentSchema)),
    details: Type.Optional(GroupDetailsSchema),
  },
  { ref: 'ExperimentGroupResponse' },
)

export type ExperimentGroupResponse = Static<typeof ExperimentGroupResponseSchema>

export const AggregationDataSchema = Type.Object(
  {
    experiment_count: Type.Optional(Type.Integer()),
    trace_count: Type.Optional(Type.Integer()),
    total_estimated_cost: Type.Optional(Type.Number()),
    total_estimated_cost_avg: Type.Optional(Type.Number()),
    duration: Type.Optional(PercentageValuesSchema),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreAverageSchema)),
    experiment_scores: Type.Optional(Type.Array(FeedbackScoreAverageSchema)),
    pass_rate_avg: Type.Optional(Type.Number()),
    passed_count_sum: Type.Optional(Type.Integer()),
    total_count_sum: Type.Optional(Type.Integer()),
  },
  { ref: 'AggregationData' },
)

export type AggregationData = Static<typeof AggregationDataSchema>

export const GroupContentWithAggregationsSchema = Type.Object(
  { label: Type.Optional(Type.String()), aggregations: Type.Optional(AggregationDataSchema) },
  { ref: 'GroupContentWithAggregations' },
)

export type GroupContentWithAggregations = Static<typeof GroupContentWithAggregationsSchema>

export const ExperimentGroupAggregationsResponseSchema = Type.Object(
  { content: Type.Optional(Type.Record(Type.String(), GroupContentWithAggregationsSchema)) },
  { ref: 'ExperimentGroupAggregationsResponse' },
)

export type ExperimentGroupAggregationsResponse = Static<
  typeof ExperimentGroupAggregationsResponseSchema
>

export const ExperimentItemStreamRequestSchema = Type.Object(
  {
    experiment_name: Type.String({ minLength: 1 }),
    limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 2000 })),
    last_retrieved_id: Type.Optional(Type.String({ format: 'uuid' })),
    truncate: Type.Optional(
      Type.Boolean({
        description: 'Truncate image included in either input, output or metadata',
        default: true,
      }),
    ),
    project_name: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
    ),
  },
  { ref: 'ExperimentItemStreamRequest' },
)

export type ExperimentItemStreamRequest = Static<typeof ExperimentItemStreamRequestSchema>

export const ChunkedOutputJsonNodePublicSchema = Type.Object(
  {
    type: Type.Optional(Type.Object({ typeName: Type.Optional(Type.String()) })),
    closed: Type.Optional(Type.Boolean()),
  },
  { ref: 'ChunkedOutputJsonNode_Public' },
)

export type ChunkedOutputJsonNodePublic = Static<typeof ChunkedOutputJsonNodePublicSchema>

export const ExperimentStreamRequestPublicSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 2000 })),
    last_retrieved_id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
    ),
  },
  { ref: 'ExperimentStreamRequest_Public' },
)

export type ExperimentStreamRequestPublic = Static<typeof ExperimentStreamRequestPublicSchema>

export const FeedbackSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    createdBy: Type.Optional(Type.String({ readOnly: true })),
    lastUpdatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    lastUpdatedBy: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Union([
      Type.Literal('numerical'),
      Type.Literal('categorical'),
      Type.Literal('boolean'),
    ]),
  },
  { ref: 'Feedback' },
)

export type Feedback = Static<typeof FeedbackSchema>

export const BooleanFeedbackDetailSchema = Type.Object(
  {
    trueLabel: Type.String({
      minLength: 1,
      description: 'Label for true/1 value',
      examples: ['Pass'],
    }),
    falseLabel: Type.String({
      minLength: 1,
      description: 'Label for false/0 value',
      examples: ['Fail'],
    }),
  },
  { ref: 'BooleanFeedbackDetail' },
)

export type BooleanFeedbackDetail = Static<typeof BooleanFeedbackDetailSchema>

export const BooleanFeedbackDefinitionSchema = Type.Intersect(
  [
    FeedbackSchema,
    Type.Object({
      details: Type.Optional(BooleanFeedbackDetailSchema),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      created_by: Type.Optional(Type.String({ readOnly: true })),
      last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    }),
  ],
  { ref: 'BooleanFeedbackDefinition' },
)

export type BooleanFeedbackDefinition = Static<typeof BooleanFeedbackDefinitionSchema>

export const CategoricalFeedbackDetailSchema = Type.Object(
  { categories: Type.Record(Type.String(), Type.Number()) },
  { ref: 'CategoricalFeedbackDetail' },
)

export type CategoricalFeedbackDetail = Static<typeof CategoricalFeedbackDetailSchema>

export const CategoricalFeedbackDefinitionSchema = Type.Intersect(
  [
    FeedbackSchema,
    Type.Object({
      details: Type.Optional(CategoricalFeedbackDetailSchema),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      created_by: Type.Optional(Type.String({ readOnly: true })),
      last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    }),
  ],
  { ref: 'CategoricalFeedbackDefinition' },
)

export type CategoricalFeedbackDefinition = Static<typeof CategoricalFeedbackDefinitionSchema>

export const NumericalFeedbackDetailSchema = Type.Object(
  { max: Type.Number(), min: Type.Number() },
  { ref: 'NumericalFeedbackDetail' },
)

export type NumericalFeedbackDetail = Static<typeof NumericalFeedbackDetailSchema>

export const NumericalFeedbackDefinitionSchema = Type.Intersect(
  [
    FeedbackSchema,
    Type.Object({
      details: Type.Optional(NumericalFeedbackDetailSchema),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      created_by: Type.Optional(Type.String({ readOnly: true })),
      last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    }),
  ],
  { ref: 'NumericalFeedbackDefinition' },
)

export type NumericalFeedbackDefinition = Static<typeof NumericalFeedbackDefinitionSchema>

export const FeedbackCreateSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      }),
    ),
    type: Type.Union([
      Type.Literal('numerical'),
      Type.Literal('categorical'),
      Type.Literal('boolean'),
    ]),
  },
  { ref: 'Feedback_Create' },
)

export type FeedbackCreate = Static<typeof FeedbackCreateSchema>

export const BooleanFeedbackDetailCreateSchema = Type.Object(
  {
    trueLabel: Type.String({
      minLength: 1,
      description: 'Label for true/1 value',
      examples: ['Pass'],
    }),
    falseLabel: Type.String({
      minLength: 1,
      description: 'Label for false/0 value',
      examples: ['Fail'],
    }),
  },
  { ref: 'BooleanFeedbackDetail_Create' },
)

export type BooleanFeedbackDetailCreate = Static<typeof BooleanFeedbackDetailCreateSchema>

export const BooleanFeedbackDefinitionCreateSchema = Type.Intersect(
  [
    FeedbackCreateSchema,
    Type.Object({ details: Type.Optional(BooleanFeedbackDetailCreateSchema) }),
  ],
  { ref: 'BooleanFeedbackDefinition_Create' },
)

export type BooleanFeedbackDefinitionCreate = Static<typeof BooleanFeedbackDefinitionCreateSchema>

export const CategoricalFeedbackDetailCreateSchema = Type.Object(
  { categories: Type.Record(Type.String(), Type.Number()) },
  { ref: 'CategoricalFeedbackDetail_Create' },
)

export type CategoricalFeedbackDetailCreate = Static<typeof CategoricalFeedbackDetailCreateSchema>

export const CategoricalFeedbackDefinitionCreateSchema = Type.Intersect(
  [
    FeedbackCreateSchema,
    Type.Object({ details: Type.Optional(CategoricalFeedbackDetailCreateSchema) }),
  ],
  { ref: 'CategoricalFeedbackDefinition_Create' },
)

export type CategoricalFeedbackDefinitionCreate = Static<
  typeof CategoricalFeedbackDefinitionCreateSchema
>

export const NumericalFeedbackDetailCreateSchema = Type.Object(
  { max: Type.Number(), min: Type.Number() },
  { ref: 'NumericalFeedbackDetail_Create' },
)

export type NumericalFeedbackDetailCreate = Static<typeof NumericalFeedbackDetailCreateSchema>

export const NumericalFeedbackDefinitionCreateSchema = Type.Intersect(
  [
    FeedbackCreateSchema,
    Type.Object({ details: Type.Optional(NumericalFeedbackDetailCreateSchema) }),
  ],
  { ref: 'NumericalFeedbackDefinition_Create' },
)

export type NumericalFeedbackDefinitionCreate = Static<
  typeof NumericalFeedbackDefinitionCreateSchema
>

export const FeedbackPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    createdBy: Type.Optional(Type.String({ readOnly: true })),
    lastUpdatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    lastUpdatedBy: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Union([
      Type.Literal('numerical'),
      Type.Literal('categorical'),
      Type.Literal('boolean'),
    ]),
  },
  { ref: 'Feedback_Public' },
)

export type FeedbackPublic = Static<typeof FeedbackPublicSchema>

export const BooleanFeedbackDetailPublicSchema = Type.Object(
  {
    trueLabel: Type.String({
      minLength: 1,
      description: 'Label for true/1 value',
      examples: ['Pass'],
    }),
    falseLabel: Type.String({
      minLength: 1,
      description: 'Label for false/0 value',
      examples: ['Fail'],
    }),
  },
  { ref: 'BooleanFeedbackDetail_Public' },
)

export type BooleanFeedbackDetailPublic = Static<typeof BooleanFeedbackDetailPublicSchema>

export const BooleanFeedbackDefinitionPublicSchema = Type.Intersect(
  [
    FeedbackPublicSchema,
    Type.Object({
      details: Type.Optional(BooleanFeedbackDetailPublicSchema),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      created_by: Type.Optional(Type.String({ readOnly: true })),
      last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    }),
  ],
  { ref: 'BooleanFeedbackDefinition_Public' },
)

export type BooleanFeedbackDefinitionPublic = Static<typeof BooleanFeedbackDefinitionPublicSchema>

export const CategoricalFeedbackDetailPublicSchema = Type.Object(
  { categories: Type.Record(Type.String(), Type.Number()) },
  { ref: 'CategoricalFeedbackDetail_Public' },
)

export type CategoricalFeedbackDetailPublic = Static<typeof CategoricalFeedbackDetailPublicSchema>

export const CategoricalFeedbackDefinitionPublicSchema = Type.Intersect(
  [
    FeedbackPublicSchema,
    Type.Object({
      details: Type.Optional(CategoricalFeedbackDetailPublicSchema),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      created_by: Type.Optional(Type.String({ readOnly: true })),
      last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    }),
  ],
  { ref: 'CategoricalFeedbackDefinition_Public' },
)

export type CategoricalFeedbackDefinitionPublic = Static<
  typeof CategoricalFeedbackDefinitionPublicSchema
>

export const FeedbackObjectPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    createdBy: Type.Optional(Type.String({ readOnly: true })),
    lastUpdatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    lastUpdatedBy: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Union([
      Type.Literal('numerical'),
      Type.Literal('categorical'),
      Type.Literal('boolean'),
    ]),
  },
  { ref: 'FeedbackObject_Public' },
)

export type FeedbackObjectPublic = Static<typeof FeedbackObjectPublicSchema>

export const FeedbackDefinitionPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(FeedbackObjectPublicSchema)),
  },
  { ref: 'FeedbackDefinitionPage_Public' },
)

export type FeedbackDefinitionPagePublic = Static<typeof FeedbackDefinitionPagePublicSchema>

export const NumericalFeedbackDetailPublicSchema = Type.Object(
  { max: Type.Number(), min: Type.Number() },
  { ref: 'NumericalFeedbackDetail_Public' },
)

export type NumericalFeedbackDetailPublic = Static<typeof NumericalFeedbackDetailPublicSchema>

export const NumericalFeedbackDefinitionPublicSchema = Type.Intersect(
  [
    FeedbackPublicSchema,
    Type.Object({
      details: Type.Optional(NumericalFeedbackDetailPublicSchema),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      created_by: Type.Optional(Type.String({ readOnly: true })),
      last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    }),
  ],
  { ref: 'NumericalFeedbackDefinition_Public' },
)

export type NumericalFeedbackDefinitionPublic = Static<
  typeof NumericalFeedbackDefinitionPublicSchema
>

export const FeedbackUpdateSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      }),
    ),
    type: Type.Union([
      Type.Literal('numerical'),
      Type.Literal('categorical'),
      Type.Literal('boolean'),
    ]),
  },
  { ref: 'Feedback_Update' },
)

export type FeedbackUpdate = Static<typeof FeedbackUpdateSchema>

export const BooleanFeedbackDetailUpdateSchema = Type.Object(
  {
    trueLabel: Type.String({
      minLength: 1,
      description: 'Label for true/1 value',
      examples: ['Pass'],
    }),
    falseLabel: Type.String({
      minLength: 1,
      description: 'Label for false/0 value',
      examples: ['Fail'],
    }),
  },
  { ref: 'BooleanFeedbackDetail_Update' },
)

export type BooleanFeedbackDetailUpdate = Static<typeof BooleanFeedbackDetailUpdateSchema>

export const BooleanFeedbackDefinitionUpdateSchema = Type.Intersect(
  [
    FeedbackUpdateSchema,
    Type.Object({ details: Type.Optional(BooleanFeedbackDetailUpdateSchema) }),
  ],
  { ref: 'BooleanFeedbackDefinition_Update' },
)

export type BooleanFeedbackDefinitionUpdate = Static<typeof BooleanFeedbackDefinitionUpdateSchema>

export const CategoricalFeedbackDetailUpdateSchema = Type.Object(
  { categories: Type.Record(Type.String(), Type.Number()) },
  { ref: 'CategoricalFeedbackDetail_Update' },
)

export type CategoricalFeedbackDetailUpdate = Static<typeof CategoricalFeedbackDetailUpdateSchema>

export const CategoricalFeedbackDefinitionUpdateSchema = Type.Intersect(
  [
    FeedbackUpdateSchema,
    Type.Object({ details: Type.Optional(CategoricalFeedbackDetailUpdateSchema) }),
  ],
  { ref: 'CategoricalFeedbackDefinition_Update' },
)

export type CategoricalFeedbackDefinitionUpdate = Static<
  typeof CategoricalFeedbackDefinitionUpdateSchema
>

export const NumericalFeedbackDetailUpdateSchema = Type.Object(
  { max: Type.Number(), min: Type.Number() },
  { ref: 'NumericalFeedbackDetail_Update' },
)

export type NumericalFeedbackDetailUpdate = Static<typeof NumericalFeedbackDetailUpdateSchema>

export const NumericalFeedbackDefinitionUpdateSchema = Type.Intersect(
  [
    FeedbackUpdateSchema,
    Type.Object({ details: Type.Optional(NumericalFeedbackDetailUpdateSchema) }),
  ],
  { ref: 'NumericalFeedbackDefinition_Update' },
)

export type NumericalFeedbackDefinitionUpdate = Static<
  typeof NumericalFeedbackDefinitionUpdateSchema
>

export const GuardrailModelConfigSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Integer({
        description: 'The shape of this config, which the server sets',
        readOnly: true,
      }),
    ),
    prompt: Type.String({
      minLength: 0,
      maxLength: 10000,
      description:
        'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
    }),
  },
  {
    ref: 'GuardrailModelConfig',
    description:
      'A new config, replacing the current one whole; it applies from the next check, with no retrain',
  },
)

export type GuardrailModelConfig = Static<typeof GuardrailModelConfigSchema>

export const GuardrailTrainingRunSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    model_id: Type.String({ format: 'uuid', readOnly: true }),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
      ],
      { readOnly: true },
    ),
    status_message: Type.Optional(
      Type.String({
        description: 'Why the run ended failed or cancelled; null otherwise',
        readOnly: true,
      }),
    ),
    attempt: Type.Integer({
      description: 'Which attempt of one training the run is, 1 for the first',
      readOnly: true,
    }),
    finished_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the run reached completed, failed or cancelled; null while it is in flight',
        readOnly: true,
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ readOnly: true }),
    last_updated_at: Type.String({ format: 'date-time', readOnly: true }),
    last_updated_by: Type.String({ readOnly: true }),
  },
  { ref: 'GuardrailTrainingRun' },
)

export type GuardrailTrainingRun = Static<typeof GuardrailTrainingRunSchema>

export const GuardrailModelSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: 'Unique in the workspace, ignoring case; never changes' }),
    description: Type.Optional(
      Type.String({
        description: 'A note for people on what the model is for; the classifier never sees it',
      }),
    ),
    config: GuardrailModelConfigSchema,
    serving_run: Type.Optional(GuardrailTrainingRunSchema),
    latest_run: Type.Optional(GuardrailTrainingRunSchema),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ readOnly: true }),
    last_updated_at: Type.String({ format: 'date-time', readOnly: true }),
    last_updated_by: Type.String({ readOnly: true }),
  },
  { ref: 'GuardrailModel' },
)

export type GuardrailModel = Static<typeof GuardrailModelSchema>

export const GuardrailModelPageSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(GuardrailModelSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    sortable_by: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'GuardrailModelPage' },
)

export type GuardrailModelPage = Static<typeof GuardrailModelPageSchema>

export const GuardrailTrainingRunPageSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(GuardrailTrainingRunSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'GuardrailTrainingRunPage' },
)

export type GuardrailTrainingRunPage = Static<typeof GuardrailTrainingRunPageSchema>

export const GuardrailModelUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1000,
        description: 'A new note for people; a blank one removes the note',
      }),
    ),
    config: Type.Optional(GuardrailModelConfigSchema),
  },
  { ref: 'GuardrailModelUpdate' },
)

export type GuardrailModelUpdate = Static<typeof GuardrailModelUpdateSchema>

export const GuardrailPolicyRuleSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('TOPIC'),
      Type.Literal('PII'),
      Type.Literal('LLM_JUDGE'),
      Type.Literal('PROMPT_INJECTION'),
      Type.Literal('CUSTOM_CLASSIFIER'),
    ]),
    config: JsonNodeSchema,
  },
  { ref: 'GuardrailPolicyRule', description: 'At most one rule per type' },
)

export type GuardrailPolicyRule = Static<typeof GuardrailPolicyRuleSchema>

export const GuardrailPolicySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      }),
    ),
    name: Type.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The SDK names policies by name, so it is unique in the workspace, ignoring case',
    }),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1000 })),
    execution_scope: Type.Optional(
      Type.Union([Type.Literal('on_request'), Type.Literal('global')], {
        description:
          'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
        default: 'on_request',
      }),
    ),
    rules: Type.Array(GuardrailPolicyRuleSchema, {
      minItems: 1,
      description: 'At most one rule per type',
    }),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'GuardrailPolicy' },
)

export type GuardrailPolicy = Static<typeof GuardrailPolicySchema>

export const GuardrailPolicyRuleWriteSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('TOPIC'),
      Type.Literal('PII'),
      Type.Literal('LLM_JUDGE'),
      Type.Literal('PROMPT_INJECTION'),
      Type.Literal('CUSTOM_CLASSIFIER'),
    ]),
    config: JsonNodeSchema,
  },
  { ref: 'GuardrailPolicyRule_Write', description: 'At most one rule per type' },
)

export type GuardrailPolicyRuleWrite = Static<typeof GuardrailPolicyRuleWriteSchema>

export const GuardrailPolicyWriteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      }),
    ),
    name: Type.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The SDK names policies by name, so it is unique in the workspace, ignoring case',
    }),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1000 })),
    execution_scope: Type.Optional(
      Type.Union([Type.Literal('on_request'), Type.Literal('global')], {
        description:
          'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
        default: 'on_request',
      }),
    ),
    rules: Type.Array(GuardrailPolicyRuleWriteSchema, {
      minItems: 1,
      description: 'At most one rule per type',
    }),
  },
  { ref: 'GuardrailPolicy_Write' },
)

export type GuardrailPolicyWrite = Static<typeof GuardrailPolicyWriteSchema>

export const GuardrailPolicyRulePublicSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('TOPIC'),
      Type.Literal('PII'),
      Type.Literal('LLM_JUDGE'),
      Type.Literal('PROMPT_INJECTION'),
      Type.Literal('CUSTOM_CLASSIFIER'),
    ]),
    config: JsonNodeSchema,
  },
  { ref: 'GuardrailPolicyRule_Public', description: 'At most one rule per type' },
)

export type GuardrailPolicyRulePublic = Static<typeof GuardrailPolicyRulePublicSchema>

export const GuardrailPolicyPublicSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      }),
    ),
    name: Type.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The SDK names policies by name, so it is unique in the workspace, ignoring case',
    }),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1000 })),
    execution_scope: Type.Optional(
      Type.Union([Type.Literal('on_request'), Type.Literal('global')], {
        description:
          'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
        default: 'on_request',
      }),
    ),
    rules: Type.Array(GuardrailPolicyRulePublicSchema, {
      minItems: 1,
      description: 'At most one rule per type',
    }),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'GuardrailPolicy_Public' },
)

export type GuardrailPolicyPublic = Static<typeof GuardrailPolicyPublicSchema>

export const GuardrailPolicyPagePublicSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(GuardrailPolicyPublicSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    sortable_by: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'GuardrailPolicyPage_Public' },
)

export type GuardrailPolicyPagePublic = Static<typeof GuardrailPolicyPagePublicSchema>

export const GuardrailSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    entity_id: Type.String({ format: 'uuid' }),
    secondary_id: Type.String({ format: 'uuid' }),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Union([
      Type.Literal('TOPIC'),
      Type.Literal('PII'),
      Type.Literal('LLM_JUDGE'),
      Type.Literal('PROMPT_INJECTION'),
      Type.Literal('CUSTOM_CLASSIFIER'),
    ]),
    result: Type.Union([Type.Literal('passed'), Type.Literal('failed')]),
    config: JsonNodeSchema,
    details: JsonNodeSchema,
  },
  { ref: 'Guardrail' },
)

export type Guardrail = Static<typeof GuardrailSchema>

export const GuardrailBatchSchema = Type.Object(
  { guardrails: Type.Array(GuardrailSchema, { minItems: 1, maxItems: 1000 }) },
  { ref: 'GuardrailBatch' },
)

export type GuardrailBatch = Static<typeof GuardrailBatchSchema>

export const GuardrailWriteSchema = Type.Object(
  {
    entity_id: Type.String({ format: 'uuid' }),
    secondary_id: Type.String({ format: 'uuid' }),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Union([
      Type.Literal('TOPIC'),
      Type.Literal('PII'),
      Type.Literal('LLM_JUDGE'),
      Type.Literal('PROMPT_INJECTION'),
      Type.Literal('CUSTOM_CLASSIFIER'),
    ]),
    result: Type.Union([Type.Literal('passed'), Type.Literal('failed')]),
    config: JsonNodeSchema,
    details: JsonNodeSchema,
  },
  { ref: 'Guardrail_Write' },
)

export type GuardrailWrite = Static<typeof GuardrailWriteSchema>

export const GuardrailBatchWriteSchema = Type.Object(
  { guardrails: Type.Array(GuardrailWriteSchema, { minItems: 1, maxItems: 1000 }) },
  { ref: 'GuardrailBatch_Write' },
)

export type GuardrailBatchWrite = Static<typeof GuardrailBatchWriteSchema>

export const ValidationResultSchema = Type.Object(
  {
    validation_passed: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('TOPIC'),
      Type.Literal('PII'),
      Type.Literal('LLM_JUDGE'),
      Type.Literal('PROMPT_INJECTION'),
      Type.Literal('CUSTOM_CLASSIFIER'),
    ]),
    validation_config: JsonNodeSchema,
    validation_details: JsonNodeSchema,
    error: Type.Optional(
      Type.String({ description: 'Set when the check could not run; the entry then passes' }),
    ),
  },
  { ref: 'ValidationResult' },
)

export type ValidationResult = Static<typeof ValidationResultSchema>

export const GuardrailsValidationResponseSchema = Type.Object(
  {
    validation_passed: Type.Optional(Type.Boolean()),
    validations: Type.Array(ValidationResultSchema),
  },
  { ref: 'GuardrailsValidationResponse' },
)

export type GuardrailsValidationResponse = Static<typeof GuardrailsValidationResponseSchema>

export const ValidationDescriptorSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('TOPIC'),
      Type.Literal('PII'),
      Type.Literal('LLM_JUDGE'),
      Type.Literal('PROMPT_INJECTION'),
      Type.Literal('CUSTOM_CLASSIFIER'),
    ]),
    config: JsonNodeSchema,
  },
  {
    ref: 'ValidationDescriptor',
    description:
      'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
  },
)

export type ValidationDescriptor = Static<typeof ValidationDescriptorSchema>

export const GuardrailsValidationRequestSchema = Type.Object(
  {
    text: Type.String({
      minLength: 1,
      description:
        "The text to check, at most 16384 characters as the decision service counts them: on the text's JSON encoding, so the two quotes count, a quote, backslash or line break counts as 2, and any other control or non-ASCII character as 6 (an emoji as 12). In practice about 16,380 characters of English text fit, about 2,730 of text in Cyrillic, Greek, Hebrew, Arabic, Chinese or Japanese, and about 1,365 emoji. A longer text is rejected rather than cut.",
    }),
    validations: Type.Array(ValidationDescriptorSchema, {
      minItems: 1,
      maxItems: 32,
      description:
        'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
    }),
  },
  { ref: 'GuardrailsValidationRequest' },
)

export type GuardrailsValidationRequest = Static<typeof GuardrailsValidationRequestSchema>

export const EffortParamSchema = Type.Object(
  {
    accepted: Type.Optional(Type.Boolean()),
    levels: Type.Optional(Type.Array(Type.String())),
    default: Type.Optional(Type.String()),
  },
  { ref: 'EffortParam' },
)

export type EffortParam = Static<typeof EffortParamSchema>

export const FlagParamSchema = Type.Object(
  { accepted: Type.Optional(Type.Boolean()) },
  { ref: 'FlagParam' },
)

export type FlagParam = Static<typeof FlagParamSchema>

export const NumberParamSchema = Type.Object(
  {
    accepted: Type.Optional(Type.Boolean()),
    min: Type.Optional(Type.Number()),
    max: Type.Optional(Type.Number()),
    default: Type.Optional(Type.Number()),
  },
  { ref: 'NumberParam' },
)

export type NumberParam = Static<typeof NumberParamSchema>

export const ToolsParamSchema = Type.Object(
  {
    chatCompletions: Type.Optional(
      Type.Union([Type.Literal('effortNoneOnly'), Type.Literal('refused')]),
    ),
    forcedChoice: Type.Optional(FlagParamSchema),
  },
  { ref: 'ToolsParam' },
)

export type ToolsParam = Static<typeof ToolsParamSchema>

export const ModelParamsSchema = Type.Cyclic(
  {
    ModelParamsSchema: Type.Object({
      temperature: Type.Optional(NumberParamSchema),
      topP: Type.Optional(NumberParamSchema),
      topK: Type.Optional(NumberParamSchema),
      frequencyPenalty: Type.Optional(NumberParamSchema),
      presencePenalty: Type.Optional(NumberParamSchema),
      maxOutputTokens: Type.Optional(NumberParamSchema),
      stop: Type.Optional(FlagParamSchema),
      seed: Type.Optional(FlagParamSchema),
      effort: Type.Optional(EffortParamSchema),
      tools: Type.Optional(ToolsParamSchema),
      samplingExclusive: Type.Optional(Type.Boolean()),
      thinksByDefault: Type.Optional(Type.Boolean()),
      onlyRoute: Type.Optional(Type.String()),
      routes: Type.Optional(Type.Record(Type.String(), Type.Ref('ModelParamsSchema'))),
    }),
  },
  'ModelParamsSchema',
  { ref: 'ModelParams' },
)

export type ModelParams = Static<typeof ModelParamsSchema>

export const CredentialPublicSchema = Type.Object(
  {
    key: Type.String({ minLength: 0, maxLength: 250 }),
    value: Type.Optional(Type.String({ minLength: 0, maxLength: 2000 })),
    secret: Type.Optional(
      Type.Boolean({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      }),
    ),
  },
  {
    ref: 'Credential_Public',
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  },
)

export type CredentialPublic = Static<typeof CredentialPublicSchema>

export const ProviderAuthConfigPublicSchema = Type.Object(
  {
    token_url: Type.Optional(
      Type.String({
        description: 'Auth service URL the credentials are sent to',
        examples: ['https://developer.api.example.com/authentication/v1/token'],
      }),
    ),
    send_as: Type.Optional(
      Type.Union([Type.Literal('form'), Type.Literal('json'), Type.Literal('basic')], {
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
      }),
    ),
    credentials: Type.Optional(
      Type.Array(CredentialPublicSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
    ),
    token_field: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        examples: ['access_token'],
      }),
    ),
    expires_field: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        examples: ['expires_in'],
      }),
    ),
    fallback_ttl_seconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 31536000,
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
    ),
  },
  {
    ref: 'ProviderAuthConfig_Public',
    description:
      'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
  },
)

export type ProviderAuthConfigPublic = Static<typeof ProviderAuthConfigPublicSchema>

export const ProviderApiKeyPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    provider: Type.Union([
      Type.Literal('openai'),
      Type.Literal('anthropic'),
      Type.Literal('gemini'),
      Type.Literal('openrouter'),
      Type.Literal('vertex-ai'),
      Type.Literal('bedrock'),
      Type.Literal('ollama'),
      Type.Literal('custom-llm'),
      Type.Literal('opik-free'),
    ]),
    api_key: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
    provider_name: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 150,
        description:
          "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
        examples: ['ollama'],
      }),
    ),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    configuration: Type.Optional(Type.Record(Type.String(), Type.String())),
    base_url: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    auth_config: Type.Optional(ProviderAuthConfigPublicSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    read_only: Type.Optional(
      Type.Boolean({
        description: 'If true, this provider is system-managed and cannot be edited or deleted',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ProviderApiKey_Public' },
)

export type ProviderApiKeyPublic = Static<typeof ProviderApiKeyPublicSchema>

export const ProviderApiKeyPagePublicSchema = Type.Object(
  {
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(ProviderApiKeyPublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ProviderApiKeyPage_Public' },
)

export type ProviderApiKeyPagePublic = Static<typeof ProviderApiKeyPagePublicSchema>

export const UnavailableDecisionModelSchema = Type.Object(
  {
    model: Type.Optional(Type.String()),
    region: Type.Optional(
      Type.Union([
        Type.Literal('global'),
        Type.Literal('eu'),
        Type.Literal('us'),
        Type.Literal('unknown'),
      ]),
    ),
  },
  {
    ref: 'UnavailableDecisionModel',
    description:
      "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
  },
)

export type UnavailableDecisionModel = Static<typeof UnavailableDecisionModelSchema>

export const OpenRouterRegionResponseSchema = Type.Object(
  {
    region: Type.Optional(
      Type.Union(
        [Type.Literal('global'), Type.Literal('eu'), Type.Literal('us'), Type.Literal('unknown')],
        {
          description:
            "Where the workspace's OpenRouter requests go: the host of its OpenRouter provider's base_url, or of the server's default OpenRouter URL when it has none. unknown for a host other than openrouter.ai, eu.openrouter.ai or us.openrouter.ai",
        },
      ),
    ),
    unavailable_decision_models: Type.Optional(
      Type.Array(UnavailableDecisionModelSchema, {
        description:
          "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
      }),
    ),
  },
  { ref: 'OpenRouterRegionResponse' },
)

export type OpenRouterRegionResponse = Static<typeof OpenRouterRegionResponseSchema>

export const CredentialSchema = Type.Object(
  {
    key: Type.String({ minLength: 0, maxLength: 250 }),
    value: Type.Optional(Type.String({ minLength: 0, maxLength: 2000 })),
    secret: Type.Optional(
      Type.Boolean({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      }),
    ),
  },
  {
    ref: 'Credential',
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  },
)

export type Credential = Static<typeof CredentialSchema>

export const ProviderAuthConfigSchema = Type.Object(
  {
    token_url: Type.Optional(
      Type.String({
        description: 'Auth service URL the credentials are sent to',
        examples: ['https://developer.api.example.com/authentication/v1/token'],
      }),
    ),
    send_as: Type.Optional(
      Type.Union([Type.Literal('form'), Type.Literal('json'), Type.Literal('basic')], {
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
      }),
    ),
    credentials: Type.Optional(
      Type.Array(CredentialSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
    ),
    token_field: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        examples: ['access_token'],
      }),
    ),
    expires_field: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        examples: ['expires_in'],
      }),
    ),
    fallback_ttl_seconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 31536000,
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
    ),
  },
  {
    ref: 'ProviderAuthConfig',
    description:
      "Dynamic token auth recipe. Send the '__SECRET__' sentinel as a credential value to keep the stored secret; send an empty object to clear the auth config.",
  },
)

export type ProviderAuthConfig = Static<typeof ProviderAuthConfigSchema>

export const ProviderApiKeySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    provider: Type.Union([
      Type.Literal('openai'),
      Type.Literal('anthropic'),
      Type.Literal('gemini'),
      Type.Literal('openrouter'),
      Type.Literal('vertex-ai'),
      Type.Literal('bedrock'),
      Type.Literal('ollama'),
      Type.Literal('custom-llm'),
      Type.Literal('opik-free'),
    ]),
    api_key: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
    provider_name: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 150,
        description:
          "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
        examples: ['ollama'],
      }),
    ),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    configuration: Type.Optional(Type.Record(Type.String(), Type.String())),
    base_url: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    auth_config: Type.Optional(ProviderAuthConfigSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    read_only: Type.Optional(
      Type.Boolean({
        description: 'If true, this provider is system-managed and cannot be edited or deleted',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ProviderApiKey' },
)

export type ProviderApiKey = Static<typeof ProviderApiKeySchema>

export const CredentialWriteSchema = Type.Object(
  {
    key: Type.String({ minLength: 0, maxLength: 250 }),
    value: Type.Optional(Type.String({ minLength: 0, maxLength: 2000 })),
    secret: Type.Optional(
      Type.Boolean({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      }),
    ),
  },
  {
    ref: 'Credential_Write',
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  },
)

export type CredentialWrite = Static<typeof CredentialWriteSchema>

export const ProviderAuthConfigWriteSchema = Type.Object(
  {
    token_url: Type.Optional(
      Type.String({
        description: 'Auth service URL the credentials are sent to',
        examples: ['https://developer.api.example.com/authentication/v1/token'],
      }),
    ),
    send_as: Type.Optional(
      Type.Union([Type.Literal('form'), Type.Literal('json'), Type.Literal('basic')], {
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
      }),
    ),
    credentials: Type.Optional(
      Type.Array(CredentialWriteSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
    ),
    token_field: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        examples: ['access_token'],
      }),
    ),
    expires_field: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        examples: ['expires_in'],
      }),
    ),
    fallback_ttl_seconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 31536000,
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
    ),
  },
  {
    ref: 'ProviderAuthConfig_Write',
    description:
      'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
  },
)

export type ProviderAuthConfigWrite = Static<typeof ProviderAuthConfigWriteSchema>

export const ProviderApiKeyWriteSchema = Type.Object(
  {
    provider: Type.Union([
      Type.Literal('openai'),
      Type.Literal('anthropic'),
      Type.Literal('gemini'),
      Type.Literal('openrouter'),
      Type.Literal('vertex-ai'),
      Type.Literal('bedrock'),
      Type.Literal('ollama'),
      Type.Literal('custom-llm'),
      Type.Literal('opik-free'),
    ]),
    api_key: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
    provider_name: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 150,
        description:
          "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
        examples: ['ollama'],
      }),
    ),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    configuration: Type.Optional(Type.Record(Type.String(), Type.String())),
    base_url: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    auth_config: Type.Optional(ProviderAuthConfigWriteSchema),
  },
  { ref: 'ProviderApiKey_Write' },
)

export type ProviderApiKeyWrite = Static<typeof ProviderApiKeyWriteSchema>

export const ResultSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    current: Type.Optional(Type.Number()),
    previous: Type.Optional(Type.Number()),
  },
  { ref: 'Result' },
)

export type Result = Static<typeof ResultSchema>

export const ProviderAuthCheckSchema = Type.Object(
  {
    provider_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Test the stored auth config of this provider; also the sentinel-resolution target when auth_config is sent',
      }),
    ),
    auth_config: Type.Optional(ProviderAuthConfigSchema),
  },
  { ref: 'ProviderAuthCheck' },
)

export type ProviderAuthCheck = Static<typeof ProviderAuthCheckSchema>

export const ProviderApiKeyUpdateSchema = Type.Object(
  {
    api_key: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
    provider_name: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 150,
        description:
          'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
        examples: ['ollama'],
      }),
    ),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    configuration: Type.Optional(Type.Record(Type.String(), Type.String())),
    base_url: Type.Optional(Type.String()),
    auth_config: Type.Optional(ProviderAuthConfigSchema),
  },
  { ref: 'ProviderApiKeyUpdate' },
)

export type ProviderApiKeyUpdate = Static<typeof ProviderApiKeyUpdateSchema>

export const LocalRunnerLogEntrySchema = Type.Object(
  { stream: Type.String({ minLength: 1 }), text: Type.String({ minLength: 1 }) },
  { ref: 'LocalRunnerLogEntry' },
)

export type LocalRunnerLogEntry = Static<typeof LocalRunnerLogEntrySchema>

export const BridgeCommandSubmitResponseSchema = Type.Object(
  { command_id: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'BridgeCommandSubmitResponse' },
)

export type BridgeCommandSubmitResponse = Static<typeof BridgeCommandSubmitResponseSchema>

export const BridgeCommandSubmitRequestSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('ReadFile'),
      Type.Literal('WriteFile'),
      Type.Literal('EditFile'),
      Type.Literal('ListFiles'),
      Type.Literal('SearchFiles'),
      Type.Literal('Exec'),
    ]),
    args: JsonNodeSchema,
    timeout_seconds: Type.Optional(Type.Integer()),
  },
  { ref: 'BridgeCommandSubmitRequest' },
)

export type BridgeCommandSubmitRequest = Static<typeof BridgeCommandSubmitRequestSchema>

export const LocalRunnerJobMetadataSchema = Type.Object(
  {
    dataset_id: Type.Optional(Type.String({ format: 'uuid' })),
    dataset_version_id: Type.Optional(Type.String({ format: 'uuid' })),
    dataset_item_version_id: Type.Optional(Type.String({ format: 'uuid' })),
    dataset_item_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'LocalRunnerJobMetadata' },
)

export type LocalRunnerJobMetadata = Static<typeof LocalRunnerJobMetadataSchema>

export const CreateLocalRunnerJobRequestSchema = Type.Object(
  {
    agent_name: Type.String({ minLength: 1 }),
    inputs: Type.Optional(JsonNodeSchema),
    project_id: Type.String({ format: 'uuid' }),
    mask_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Deprecated. Use prompt_masks to pass one or more mask overlays keyed by prompt id.',
        deprecated: true,
      }),
    ),
    prompt_masks: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          format: 'uuid',
          description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
        }),
        { description: 'Mask overlays to apply during agent execution, keyed by prompt id.' },
      ),
    ),
    blueprint_name: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    metadata: Type.Optional(LocalRunnerJobMetadataSchema),
  },
  { ref: 'CreateLocalRunnerJobRequest' },
)

export type CreateLocalRunnerJobRequest = Static<typeof CreateLocalRunnerJobRequestSchema>

export const BridgeCommandSchema = Type.Object(
  {
    command_id: Type.Optional(Type.String({ format: 'uuid' })),
    runner_id: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(
      Type.Union([
        Type.Literal('ReadFile'),
        Type.Literal('WriteFile'),
        Type.Literal('EditFile'),
        Type.Literal('ListFiles'),
        Type.Literal('SearchFiles'),
        Type.Literal('Exec'),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('pending'),
        Type.Literal('picked_up'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('timed_out'),
      ]),
    ),
    args: Type.Optional(JsonNodeSchema),
    result: Type.Optional(JsonNodeSchema),
    error: Type.Optional(JsonNodeSchema),
    timeout_seconds: Type.Optional(Type.Integer()),
    submitted_at: Type.Optional(Type.String({ format: 'date-time' })),
    picked_up_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    duration_ms: Type.Optional(Type.Integer()),
  },
  { ref: 'BridgeCommand' },
)

export type BridgeCommand = Static<typeof BridgeCommandSchema>

export const LocalRunnerJobSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    runner_id: Type.Optional(Type.String({ format: 'uuid' })),
    agent_name: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('pending'),
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
      ]),
    ),
    inputs: Type.Optional(JsonNodeSchema),
    result: Type.Optional(JsonNodeSchema),
    error: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    mask_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Deprecated. Use prompt_masks to read one or more mask overlays keyed by prompt id.',
        deprecated: true,
      }),
    ),
    prompt_masks: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          format: 'uuid',
          description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
        }),
        { description: 'Mask overlays to apply during agent execution, keyed by prompt id.' },
      ),
    ),
    blueprint_name: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    metadata: Type.Optional(LocalRunnerJobMetadataSchema),
    timeout: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'LocalRunnerJob' },
)

export type LocalRunnerJob = Static<typeof LocalRunnerJobSchema>

export const ParamSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: Type.String({ minLength: 1 }),
    presence: Type.Optional(Type.Union([Type.Literal('required'), Type.Literal('optional')])),
  },
  { ref: 'Param' },
)

export type Param = Static<typeof ParamSchema>

export const AgentSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    language: Type.Optional(Type.String()),
    executable: Type.Optional(Type.String()),
    source_file: Type.Optional(Type.String()),
    params: Type.Optional(Type.Array(ParamSchema)),
    timeout: Type.Optional(Type.Integer()),
  },
  { ref: 'Agent' },
)

export type Agent = Static<typeof AgentSchema>

export const LocalRunnerSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('pairing'),
        Type.Literal('connected'),
        Type.Literal('disconnected'),
      ]),
    ),
    connected_at: Type.Optional(Type.String({ format: 'date-time' })),
    agents: Type.Optional(Type.Array(AgentSchema)),
    capabilities: Type.Optional(Type.Array(Type.String())),
    checklist: Type.Optional(JsonNodeSchema),
    type: Type.Optional(Type.Union([Type.Literal('connect'), Type.Literal('endpoint')])),
  },
  { ref: 'LocalRunner' },
)

export type LocalRunner = Static<typeof LocalRunnerSchema>

export const LocalRunnerHeartbeatResponseSchema = Type.Object(
  { cancelled_job_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) },
  { ref: 'LocalRunnerHeartbeatResponse' },
)

export type LocalRunnerHeartbeatResponse = Static<typeof LocalRunnerHeartbeatResponseSchema>

export const LocalRunnerHeartbeatRequestSchema = Type.Object(
  { capabilities: Type.Optional(Type.Array(Type.String())) },
  { ref: 'LocalRunnerHeartbeatRequest' },
)

export type LocalRunnerHeartbeatRequest = Static<typeof LocalRunnerHeartbeatRequestSchema>

export const LocalRunnerJobPageSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(LocalRunnerJobSchema)),
  },
  { ref: 'LocalRunnerJobPage' },
)

export type LocalRunnerJobPage = Static<typeof LocalRunnerJobPageSchema>

export const LocalRunnerPageSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(LocalRunnerSchema)),
  },
  { ref: 'LocalRunnerPage' },
)

export type LocalRunnerPage = Static<typeof LocalRunnerPageSchema>

export const BridgeCommandItemSchema = Type.Object(
  {
    command_id: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(
      Type.Union([
        Type.Literal('ReadFile'),
        Type.Literal('WriteFile'),
        Type.Literal('EditFile'),
        Type.Literal('ListFiles'),
        Type.Literal('SearchFiles'),
        Type.Literal('Exec'),
      ]),
    ),
    args: Type.Optional(JsonNodeSchema),
    timeout_seconds: Type.Optional(Type.Integer()),
    submitted_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BridgeCommandItem' },
)

export type BridgeCommandItem = Static<typeof BridgeCommandItemSchema>

export const BridgeCommandBatchResponseSchema = Type.Object(
  { commands: Type.Optional(Type.Array(BridgeCommandItemSchema)) },
  { ref: 'BridgeCommandBatchResponse' },
)

export type BridgeCommandBatchResponse = Static<typeof BridgeCommandBatchResponseSchema>

export const BridgeCommandNextRequestSchema = Type.Object(
  { max_commands: Type.Optional(Type.Integer()) },
  { ref: 'BridgeCommandNextRequest' },
)

export type BridgeCommandNextRequest = Static<typeof BridgeCommandNextRequestSchema>

export const BridgeCommandResultRequestSchema = Type.Object(
  {
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('picked_up'),
      Type.Literal('completed'),
      Type.Literal('failed'),
      Type.Literal('timed_out'),
    ]),
    result: Type.Optional(JsonNodeSchema),
    error: Type.Optional(JsonNodeSchema),
    duration_ms: Type.Optional(Type.Integer()),
  },
  { ref: 'BridgeCommandResultRequest' },
)

export type BridgeCommandResultRequest = Static<typeof BridgeCommandResultRequestSchema>

export const LocalRunnerJobResultRequestSchema = Type.Object(
  {
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('running'),
      Type.Literal('completed'),
      Type.Literal('failed'),
      Type.Literal('cancelled'),
    ]),
    result: Type.Optional(JsonNodeSchema),
    error: Type.Optional(Type.String()),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'LocalRunnerJobResultRequest' },
)

export type LocalRunnerJobResultRequest = Static<typeof LocalRunnerJobResultRequestSchema>

export const ManualEvaluationResponseSchema = Type.Object(
  {
    entities_queued: Type.Optional(
      Type.Integer({ description: 'Number of entities queued for evaluation', examples: [5] }),
    ),
    rules_applied: Type.Optional(
      Type.Integer({ description: 'Number of rules that will be applied', examples: [2] }),
    ),
  },
  { ref: 'ManualEvaluationResponse' },
)

export type ManualEvaluationResponse = Static<typeof ManualEvaluationResponseSchema>

export const ManualEvaluationRequestSchema = Type.Object(
  {
    project_id: Type.String({
      format: 'uuid',
      description: 'Project ID',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
    entity_ids: Type.Array(
      Type.String({
        format: 'uuid',
        description: 'List of entity IDs (trace IDs or thread IDs) to evaluate',
      }),
      {
        minItems: 1,
        description: 'List of entity IDs (trace IDs or thread IDs) to evaluate',
        examples: [
          ['550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440001'],
        ],
      },
    ),
    rule_ids: Type.Array(
      Type.String({ format: 'uuid', description: 'List of automation rule IDs to apply' }),
      {
        minItems: 1,
        description: 'List of automation rule IDs to apply',
        examples: [['660e8400-e29b-41d4-a716-446655440000']],
      },
    ),
    entity_type: Type.Union([Type.Literal('trace'), Type.Literal('thread'), Type.Literal('span')], {
      description: 'Type of entity to evaluate (trace or thread)',
      examples: ['trace'],
    }),
  },
  { ref: 'ManualEvaluationRequest' },
)

export type ManualEvaluationRequest = Static<typeof ManualEvaluationRequestSchema>

export const OllamaModelSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'Model name', examples: ['llama2'] }),
    size: Type.Optional(Type.Integer({ description: 'Model size in bytes' })),
    digest: Type.Optional(Type.String({ description: 'Model digest/hash' })),
    modified_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Model modification date' }),
    ),
  },
  { ref: 'OllamaModel', description: 'Ollama model information' },
)

export type OllamaModel = Static<typeof OllamaModelSchema>

export const OllamaInstanceBaseUrlRequestSchema = Type.Object(
  {
    base_url: Type.String({
      minLength: 1,
      description:
        'Base URL of the Ollama instance. May include /v1 suffix which will be automatically removed for connection testing. For inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
      examples: ['http://localhost:11434/v1'],
    }),
    api_key: Type.Optional(
      Type.String({
        description:
          'Optional API key for authenticated Ollama instances. If provided, will be sent as Bearer token in Authorization header.',
      }),
    ),
  },
  {
    ref: 'OllamaInstanceBaseUrlRequest',
    description: 'Request with Ollama instance base URL for connection testing or model discovery.',
  },
)

export type OllamaInstanceBaseUrlRequest = Static<typeof OllamaInstanceBaseUrlRequestSchema>

export const OllamaConnectionTestResponseSchema = Type.Object(
  {
    connected: Type.Optional(
      Type.Boolean({ description: 'Whether the connection was successful' }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Server version (returned even if connection failed or version is incompatible)',
      }),
    ),
    error_message: Type.Optional(
      Type.String({ description: 'Error message if connection failed' }),
    ),
  },
  { ref: 'OllamaConnectionTestResponse', description: 'Response from Ollama connection test.' },
)

export type OllamaConnectionTestResponse = Static<typeof OllamaConnectionTestResponseSchema>

export const ExportTraceServiceRequestSchema = JsonNodeSchema

export type ExportTraceServiceRequest = Static<typeof ExportTraceServiceRequestSchema>

export const StudioMessageSchema = Type.Object(
  { role: Type.String({ minLength: 1 }), content: Type.String({ minLength: 1 }) },
  { ref: 'StudioMessage' },
)

export type StudioMessage = Static<typeof StudioMessageSchema>

export const StudioPromptSchema = Type.Object(
  { messages: Type.Array(StudioMessageSchema, { minItems: 1 }) },
  { ref: 'StudioPrompt' },
)

export type StudioPrompt = Static<typeof StudioPromptSchema>

export const StudioLlmModelSchema = Type.Object(
  { model: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodeSchema) },
  { ref: 'StudioLlmModel' },
)

export type StudioLlmModel = Static<typeof StudioLlmModelSchema>

export const StudioMetricSchema = Type.Object(
  { type: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodeSchema) },
  { ref: 'StudioMetric' },
)

export type StudioMetric = Static<typeof StudioMetricSchema>

export const StudioEvaluationSchema = Type.Object(
  { metrics: Type.Array(StudioMetricSchema, { minItems: 1 }) },
  { ref: 'StudioEvaluation' },
)

export type StudioEvaluation = Static<typeof StudioEvaluationSchema>

export const StudioOptimizerSchema = Type.Object(
  { type: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodeSchema) },
  { ref: 'StudioOptimizer' },
)

export type StudioOptimizer = Static<typeof StudioOptimizerSchema>

export const OptimizationStudioConfigSchema = Type.Object(
  {
    dataset_name: Type.String({ minLength: 1 }),
    prompt: StudioPromptSchema,
    llm_model: StudioLlmModelSchema,
    evaluation: StudioEvaluationSchema,
    optimizer: StudioOptimizerSchema,
  },
  { ref: 'OptimizationStudioConfig' },
)

export type OptimizationStudioConfig = Static<typeof OptimizationStudioConfigSchema>

export const OptimizationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    dataset_name: Type.String({ minLength: 1 }),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    objective_name: Type.String({ minLength: 1 }),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('completed'),
      Type.Literal('cancelled'),
      Type.Literal('initialized'),
      Type.Literal('error'),
    ]),
    metadata: Type.Optional(JsonListStringSchema),
    studio_config: Type.Optional(OptimizationStudioConfigSchema),
    error_info: Type.Optional(ErrorInfoSchema),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    num_trials: Type.Optional(Type.Integer({ readOnly: true })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreAverageSchema, { readOnly: true })),
    experiment_scores: Type.Optional(Type.Array(FeedbackScoreAverageSchema, { readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    baseline_objective_score: Type.Optional(Type.Number({ readOnly: true })),
    best_objective_score: Type.Optional(Type.Number({ readOnly: true })),
    baseline_duration: Type.Optional(Type.Number({ readOnly: true })),
    best_duration: Type.Optional(Type.Number({ readOnly: true })),
    baseline_cost: Type.Optional(Type.Number({ readOnly: true })),
    best_cost: Type.Optional(Type.Number({ readOnly: true })),
    total_optimization_cost: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'Optimization' },
)

export type Optimization = Static<typeof OptimizationSchema>

export const ErrorInfoWriteSchema = Type.Object(
  {
    exception_type: Type.String({ minLength: 1 }),
    message: Type.Optional(Type.String()),
    traceback: Type.String({ minLength: 1 }),
  },
  { ref: 'ErrorInfo_Write' },
)

export type ErrorInfoWrite = Static<typeof ErrorInfoWriteSchema>

export const StudioMessageWriteSchema = Type.Object(
  { role: Type.String({ minLength: 1 }), content: Type.String({ minLength: 1 }) },
  { ref: 'StudioMessage_Write' },
)

export type StudioMessageWrite = Static<typeof StudioMessageWriteSchema>

export const StudioPromptWriteSchema = Type.Object(
  { messages: Type.Array(StudioMessageWriteSchema, { minItems: 1 }) },
  { ref: 'StudioPrompt_Write' },
)

export type StudioPromptWrite = Static<typeof StudioPromptWriteSchema>

export const StudioLlmModelWriteSchema = Type.Object(
  { model: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodeWriteSchema) },
  { ref: 'StudioLlmModel_Write' },
)

export type StudioLlmModelWrite = Static<typeof StudioLlmModelWriteSchema>

export const StudioMetricWriteSchema = Type.Object(
  { type: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodeWriteSchema) },
  { ref: 'StudioMetric_Write' },
)

export type StudioMetricWrite = Static<typeof StudioMetricWriteSchema>

export const StudioEvaluationWriteSchema = Type.Object(
  { metrics: Type.Array(StudioMetricWriteSchema, { minItems: 1 }) },
  { ref: 'StudioEvaluation_Write' },
)

export type StudioEvaluationWrite = Static<typeof StudioEvaluationWriteSchema>

export const StudioOptimizerWriteSchema = Type.Object(
  { type: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodeWriteSchema) },
  { ref: 'StudioOptimizer_Write' },
)

export type StudioOptimizerWrite = Static<typeof StudioOptimizerWriteSchema>

export const OptimizationStudioConfigWriteSchema = Type.Object(
  {
    dataset_name: Type.String({ minLength: 1 }),
    prompt: StudioPromptWriteSchema,
    llm_model: StudioLlmModelWriteSchema,
    evaluation: StudioEvaluationWriteSchema,
    optimizer: StudioOptimizerWriteSchema,
  },
  { ref: 'OptimizationStudioConfig_Write' },
)

export type OptimizationStudioConfigWrite = Static<typeof OptimizationStudioConfigWriteSchema>

export const OptimizationWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    dataset_name: Type.String({ minLength: 1 }),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    objective_name: Type.String({ minLength: 1 }),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('completed'),
      Type.Literal('cancelled'),
      Type.Literal('initialized'),
      Type.Literal('error'),
    ]),
    metadata: Type.Optional(JsonListStringWriteSchema),
    studio_config: Type.Optional(OptimizationStudioConfigWriteSchema),
    error_info: Type.Optional(ErrorInfoWriteSchema),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Optimization_Write' },
)

export type OptimizationWrite = Static<typeof OptimizationWriteSchema>

export const ErrorInfoPublicSchema = Type.Object(
  {
    exception_type: Type.String({ minLength: 1 }),
    message: Type.Optional(Type.String()),
    traceback: Type.String({ minLength: 1 }),
  },
  { ref: 'ErrorInfo_Public' },
)

export type ErrorInfoPublic = Static<typeof ErrorInfoPublicSchema>

export const StudioMessagePublicSchema = Type.Object(
  { role: Type.String({ minLength: 1 }), content: Type.String({ minLength: 1 }) },
  { ref: 'StudioMessage_Public' },
)

export type StudioMessagePublic = Static<typeof StudioMessagePublicSchema>

export const StudioPromptPublicSchema = Type.Object(
  { messages: Type.Array(StudioMessagePublicSchema, { minItems: 1 }) },
  { ref: 'StudioPrompt_Public' },
)

export type StudioPromptPublic = Static<typeof StudioPromptPublicSchema>

export const StudioLlmModelPublicSchema = Type.Object(
  { model: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodePublicSchema) },
  { ref: 'StudioLlmModel_Public' },
)

export type StudioLlmModelPublic = Static<typeof StudioLlmModelPublicSchema>

export const StudioMetricPublicSchema = Type.Object(
  { type: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodePublicSchema) },
  { ref: 'StudioMetric_Public' },
)

export type StudioMetricPublic = Static<typeof StudioMetricPublicSchema>

export const StudioEvaluationPublicSchema = Type.Object(
  { metrics: Type.Array(StudioMetricPublicSchema, { minItems: 1 }) },
  { ref: 'StudioEvaluation_Public' },
)

export type StudioEvaluationPublic = Static<typeof StudioEvaluationPublicSchema>

export const StudioOptimizerPublicSchema = Type.Object(
  { type: Type.String({ minLength: 1 }), parameters: Type.Optional(JsonNodePublicSchema) },
  { ref: 'StudioOptimizer_Public' },
)

export type StudioOptimizerPublic = Static<typeof StudioOptimizerPublicSchema>

export const OptimizationStudioConfigPublicSchema = Type.Object(
  {
    dataset_name: Type.String({ minLength: 1 }),
    prompt: StudioPromptPublicSchema,
    llm_model: StudioLlmModelPublicSchema,
    evaluation: StudioEvaluationPublicSchema,
    optimizer: StudioOptimizerPublicSchema,
  },
  { ref: 'OptimizationStudioConfig_Public' },
)

export type OptimizationStudioConfigPublic = Static<typeof OptimizationStudioConfigPublicSchema>

export const OptimizationPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    dataset_name: Type.String({ minLength: 1 }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    objective_name: Type.String({ minLength: 1 }),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('completed'),
      Type.Literal('cancelled'),
      Type.Literal('initialized'),
      Type.Literal('error'),
    ]),
    metadata: Type.Optional(JsonListStringPublicSchema),
    studio_config: Type.Optional(OptimizationStudioConfigPublicSchema),
    error_info: Type.Optional(ErrorInfoPublicSchema),
    dataset_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    num_trials: Type.Optional(Type.Integer({ readOnly: true })),
    feedback_scores: Type.Optional(
      Type.Array(FeedbackScoreAveragePublicSchema, { readOnly: true }),
    ),
    experiment_scores: Type.Optional(
      Type.Array(FeedbackScoreAveragePublicSchema, { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    baseline_objective_score: Type.Optional(Type.Number({ readOnly: true })),
    best_objective_score: Type.Optional(Type.Number({ readOnly: true })),
    baseline_duration: Type.Optional(Type.Number({ readOnly: true })),
    best_duration: Type.Optional(Type.Number({ readOnly: true })),
    baseline_cost: Type.Optional(Type.Number({ readOnly: true })),
    best_cost: Type.Optional(Type.Number({ readOnly: true })),
    total_optimization_cost: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'Optimization_Public' },
)

export type OptimizationPublic = Static<typeof OptimizationPublicSchema>

export const OptimizationPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(OptimizationPublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'OptimizationPage_Public' },
)

export type OptimizationPagePublic = Static<typeof OptimizationPagePublicSchema>

export const OptimizationStudioLogSchema = Type.Object(
  {
    url: Type.Optional(Type.String()),
    last_modified: Type.Optional(Type.String({ format: 'date-time' })),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'OptimizationStudioLog' },
)

export type OptimizationStudioLog = Static<typeof OptimizationStudioLogSchema>

export const OptimizationUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('cancelled'),
        Type.Literal('initialized'),
        Type.Literal('error'),
      ]),
    ),
    error_info: Type.Optional(ErrorInfoSchema),
    metadata: Type.Optional(JsonListStringSchema),
  },
  { ref: 'OptimizationUpdate' },
)

export type OptimizationUpdate = Static<typeof OptimizationUpdateSchema>

export const ActivateRequestSchema = Type.Object(
  {
    runner_name: Type.String({ minLength: 0, maxLength: 128 }),
    hmac: Type.String({ minLength: 43, maxLength: 44 }),
  },
  { ref: 'ActivateRequest' },
)

export type ActivateRequest = Static<typeof ActivateRequestSchema>

export const CreateSessionResponseSchema = Type.Object(
  {
    session_id: Type.Optional(Type.String({ format: 'uuid' })),
    runner_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'CreateSessionResponse' },
)

export type CreateSessionResponse = Static<typeof CreateSessionResponseSchema>

export const CreateSessionRequestSchema = Type.Object(
  {
    project_id: Type.String({ format: 'uuid' }),
    activation_key: Type.String({ minLength: 43, maxLength: 44 }),
    ttl_seconds: Type.Optional(Type.Integer({ minimum: 60, maximum: 600 })),
    type: Type.Union([Type.Literal('connect'), Type.Literal('endpoint')]),
  },
  { ref: 'CreateSessionRequest' },
)

export type CreateSessionRequest = Static<typeof CreateSessionRequestSchema>

export const PromptPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
    template_structure: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('chat')], {
        description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
        default: 'text',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    version_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'Prompt_Public' },
)

export type PromptPublic = Static<typeof PromptPublicSchema>

export const PromptPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(PromptPublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'PromptPage_Public' },
)

export type PromptPagePublic = Static<typeof PromptPagePublicSchema>

export const ErrorCountWithDeviationSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    deviation: Type.Optional(Type.Integer()),
    deviation_percentage: Type.Optional(Type.Integer()),
  },
  { ref: 'ErrorCountWithDeviation' },
)

export type ErrorCountWithDeviation = Static<typeof ErrorCountWithDeviationSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ minLength: 0, maxLength: 150 }),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_trace_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreAverageSchema, { readOnly: true })),
    duration: Type.Optional(PercentageValuesSchema),
    total_estimated_cost: Type.Optional(Type.Number({ readOnly: true })),
    total_estimated_cost_sum: Type.Optional(Type.Number({ readOnly: true })),
    usage: Type.Optional(
      Type.Record(Type.String(), Type.Number({ readOnly: true }), { readOnly: true }),
    ),
    trace_count: Type.Optional(Type.Integer({ readOnly: true })),
    thread_count: Type.Optional(Type.Integer({ readOnly: true })),
    guardrails_failed_count: Type.Optional(Type.Integer({ readOnly: true })),
    error_count: Type.Optional(ErrorCountWithDeviationSchema),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectWriteSchema = Type.Object(
  {
    name: Type.String({ minLength: 0, maxLength: 150 }),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
  },
  { ref: 'Project_Write' },
)

export type ProjectWrite = Static<typeof ProjectWriteSchema>

export const ProjectPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ minLength: 0, maxLength: 150 }),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_trace_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Project_Public' },
)

export type ProjectPublic = Static<typeof ProjectPublicSchema>

export const ProjectPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(ProjectPublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ProjectPage_Public' },
)

export type ProjectPagePublic = Static<typeof ProjectPagePublicSchema>

export const ScoreNameSchema = Type.Object(
  { name: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'ScoreName' },
)

export type ScoreName = Static<typeof ScoreNameSchema>

export const FeedbackScoreNamesSchema = Type.Object(
  { scores: Type.Optional(Type.Array(ScoreNameSchema)) },
  { ref: 'FeedbackScoreNames' },
)

export type FeedbackScoreNames = Static<typeof FeedbackScoreNamesSchema>

export const TokenUsageNamesSchema = Type.Object(
  { names: Type.Optional(Type.Array(Type.String())) },
  { ref: 'TokenUsageNames' },
)

export type TokenUsageNames = Static<typeof TokenUsageNamesSchema>

export const KpiMetricSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('count'),
        Type.Literal('errors'),
        Type.Literal('avg_duration'),
        Type.Literal('total_cost'),
      ]),
    ),
    current_value: Type.Optional(
      Type.Number({
        description:
          'Metric value for the current period. Unit depends on `type`: `count` is an integer count; `errors` is a percentage in [0, 100]; `avg_duration` is milliseconds; `total_cost` is in USD.',
      }),
    ),
    previous_value: Type.Optional(
      Type.Number({
        description:
          'Metric value for the immediately preceding period of equal length. Same unit as `current_value`.',
      }),
    ),
  },
  { ref: 'KpiMetric' },
)

export type KpiMetric = Static<typeof KpiMetricSchema>

export const KpiCardResponseSchema = Type.Object(
  { stats: Type.Optional(Type.Array(KpiMetricSchema)) },
  { ref: 'KpiCardResponse' },
)

export type KpiCardResponse = Static<typeof KpiCardResponseSchema>

export const KpiCardRequestSchema = Type.Object(
  {
    entity_type: Type.Union([
      Type.Literal('traces'),
      Type.Literal('spans'),
      Type.Literal('threads'),
    ]),
    filters: Type.Optional(Type.String()),
    interval_start: Type.String({ format: 'date-time' }),
    interval_end: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'KpiCardRequest' },
)

export type KpiCardRequest = Static<typeof KpiCardRequestSchema>

export const DataPointNumberPublicSchema = Type.Object(
  { time: Type.String({ format: 'date-time' }), value: Type.Optional(Type.Number()) },
  { ref: 'DataPointNumber_Public' },
)

export type DataPointNumberPublic = Static<typeof DataPointNumberPublicSchema>

export const ResultsNumberPublicSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    data: Type.Optional(Type.Array(DataPointNumberPublicSchema)),
  },
  { ref: 'ResultsNumber_Public' },
)

export type ResultsNumberPublic = Static<typeof ResultsNumberPublicSchema>

export const ProjectMetricResponsePublicSchema = Type.Object(
  {
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    metric_type: Type.Optional(
      Type.Union([
        Type.Literal('FEEDBACK_SCORES'),
        Type.Literal('TRACE_COUNT'),
        Type.Literal('TOKEN_USAGE'),
        Type.Literal('DURATION'),
        Type.Literal('COST'),
        Type.Literal('GUARDRAILS_FAILED_COUNT'),
        Type.Literal('THREAD_COUNT'),
        Type.Literal('THREAD_DURATION'),
        Type.Literal('THREAD_FEEDBACK_SCORES'),
        Type.Literal('SPAN_FEEDBACK_SCORES'),
        Type.Literal('SPAN_COUNT'),
        Type.Literal('SPAN_DURATION'),
        Type.Literal('SPAN_TOKEN_USAGE'),
        Type.Literal('TRACE_AVERAGE_DURATION'),
        Type.Literal('TRACE_ERROR_RATE'),
        Type.Literal('SPAN_AVERAGE_DURATION'),
        Type.Literal('SPAN_COST'),
        Type.Literal('SPAN_ERROR_RATE'),
        Type.Literal('THREAD_AVERAGE_DURATION'),
        Type.Literal('THREAD_COST'),
      ]),
    ),
    interval: Type.Optional(
      Type.Union([
        Type.Literal('HOURLY'),
        Type.Literal('DAILY'),
        Type.Literal('WEEKLY'),
        Type.Literal('TOTAL'),
      ]),
    ),
    results: Type.Optional(Type.Array(ResultsNumberPublicSchema)),
  },
  { ref: 'ProjectMetricResponse_Public' },
)

export type ProjectMetricResponsePublic = Static<typeof ProjectMetricResponsePublicSchema>

export const BreakdownConfigPublicSchema = Type.Object(
  {
    field: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('tags'),
          Type.Literal('metadata'),
          Type.Literal('name'),
          Type.Literal('error_info'),
          Type.Literal('error_type'),
          Type.Literal('model'),
          Type.Literal('provider'),
          Type.Literal('type'),
          Type.Literal('guardrail_name'),
        ],
        {
          description:
            'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
        },
      ),
    ),
    metadata_key: Type.Optional(Type.String()),
    sub_metric: Type.Optional(Type.String()),
  },
  { ref: 'BreakdownConfig_Public' },
)

export type BreakdownConfigPublic = Static<typeof BreakdownConfigPublicSchema>

export const ProjectMetricRequestPublicSchema = Type.Object(
  {
    metric_type: Type.Optional(
      Type.Union([
        Type.Literal('FEEDBACK_SCORES'),
        Type.Literal('TRACE_COUNT'),
        Type.Literal('TOKEN_USAGE'),
        Type.Literal('DURATION'),
        Type.Literal('COST'),
        Type.Literal('GUARDRAILS_FAILED_COUNT'),
        Type.Literal('THREAD_COUNT'),
        Type.Literal('THREAD_DURATION'),
        Type.Literal('THREAD_FEEDBACK_SCORES'),
        Type.Literal('SPAN_FEEDBACK_SCORES'),
        Type.Literal('SPAN_COUNT'),
        Type.Literal('SPAN_DURATION'),
        Type.Literal('SPAN_TOKEN_USAGE'),
        Type.Literal('TRACE_AVERAGE_DURATION'),
        Type.Literal('TRACE_ERROR_RATE'),
        Type.Literal('SPAN_AVERAGE_DURATION'),
        Type.Literal('SPAN_COST'),
        Type.Literal('SPAN_ERROR_RATE'),
        Type.Literal('THREAD_AVERAGE_DURATION'),
        Type.Literal('THREAD_COST'),
      ]),
    ),
    interval: Type.Optional(
      Type.Union([
        Type.Literal('HOURLY'),
        Type.Literal('DAILY'),
        Type.Literal('WEEKLY'),
        Type.Literal('TOTAL'),
      ]),
    ),
    interval_start: Type.Optional(Type.String({ format: 'date-time' })),
    interval_end: Type.Optional(Type.String({ format: 'date-time' })),
    span_filters: Type.Optional(Type.Array(SpanFilterPublicSchema)),
    trace_filters: Type.Optional(Type.Array(TraceFilterPublicSchema)),
    thread_filters: Type.Optional(Type.Array(TraceThreadFilterPublicSchema)),
    breakdown: Type.Optional(BreakdownConfigPublicSchema),
  },
  { ref: 'ProjectMetricRequest_Public' },
)

export type ProjectMetricRequestPublic = Static<typeof ProjectMetricRequestPublicSchema>

export const ProjectStatsSummaryItemSchema = Type.Object(
  {
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreAverageSchema)),
    duration: Type.Optional(PercentageValuesSchema),
    total_estimated_cost: Type.Optional(Type.Number()),
    total_estimated_cost_sum: Type.Optional(Type.Number()),
    usage: Type.Optional(Type.Record(Type.String(), Type.Number())),
    trace_count: Type.Optional(Type.Integer()),
    thread_count: Type.Optional(Type.Integer()),
    guardrails_failed_count: Type.Optional(Type.Integer()),
    error_count: Type.Optional(ErrorCountWithDeviationSchema),
  },
  { ref: 'ProjectStatsSummaryItem' },
)

export type ProjectStatsSummaryItem = Static<typeof ProjectStatsSummaryItemSchema>

export const ProjectStatsSummarySchema = Type.Object(
  { content: Type.Optional(Type.Array(ProjectStatsSummaryItemSchema)) },
  { ref: 'ProjectStatsSummary' },
)

export type ProjectStatsSummary = Static<typeof ProjectStatsSummarySchema>

export const ErrorCountWithDeviationDetailedSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    deviation: Type.Optional(Type.Integer()),
    deviation_percentage: Type.Optional(Type.Integer()),
  },
  { ref: 'ErrorCountWithDeviation_Detailed', readOnly: true },
)

export type ErrorCountWithDeviationDetailed = Static<typeof ErrorCountWithDeviationDetailedSchema>

export const FeedbackScoreAverageDetailedSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), value: Type.Number() },
  { ref: 'FeedbackScoreAverage_Detailed', readOnly: true },
)

export type FeedbackScoreAverageDetailed = Static<typeof FeedbackScoreAverageDetailedSchema>

export const PercentageValuesDetailedSchema = Type.Object(
  {
    p50: Type.Optional(Type.Number()),
    p90: Type.Optional(Type.Number()),
    p99: Type.Optional(Type.Number()),
  },
  { ref: 'PercentageValues_Detailed', readOnly: true },
)

export type PercentageValuesDetailed = Static<typeof PercentageValuesDetailedSchema>

export const ProjectDetailedSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.String({ minLength: 0, maxLength: 150 }),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_trace_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    feedback_scores: Type.Optional(
      Type.Array(FeedbackScoreAverageDetailedSchema, { readOnly: true }),
    ),
    duration: Type.Optional(PercentageValuesDetailedSchema),
    total_estimated_cost: Type.Optional(Type.Number({ readOnly: true })),
    total_estimated_cost_sum: Type.Optional(Type.Number({ readOnly: true })),
    usage: Type.Optional(
      Type.Record(Type.String(), Type.Number({ readOnly: true }), { readOnly: true }),
    ),
    trace_count: Type.Optional(Type.Integer({ readOnly: true })),
    thread_count: Type.Optional(Type.Integer({ readOnly: true })),
    guardrails_failed_count: Type.Optional(Type.Integer({ readOnly: true })),
    error_count: Type.Optional(ErrorCountWithDeviationDetailedSchema),
  },
  { ref: 'Project_Detailed' },
)

export type ProjectDetailed = Static<typeof ProjectDetailedSchema>

export const ErrorMessageDetailedSchema = Type.Object(
  { errors: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ErrorMessage_Detailed' },
)

export type ErrorMessageDetailed = Static<typeof ErrorMessageDetailedSchema>

export const ProjectRetrieveDetailedSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), includeStats: Type.Optional(Type.Boolean()) },
  { ref: 'ProjectRetrieve_Detailed' },
)

export type ProjectRetrieveDetailed = Static<typeof ProjectRetrieveDetailedSchema>

export const ProjectUpdateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
    ),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
  },
  { ref: 'ProjectUpdate' },
)

export type ProjectUpdate = Static<typeof ProjectUpdateSchema>

export const PromptVersionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'version unique identifier, generated if absent',
      }),
    ),
    prompt_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    commit: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]{8}$',
        description:
          'version short unique identifier, generated if absent. it must be 8 characters long',
      }),
    ),
    version_number: Type.Optional(
      Type.String({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      }),
    ),
    template: Type.String({ minLength: 1 }),
    metadata: Type.Optional(JsonNodeSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('mustache'), Type.Literal('jinja2'), Type.Literal('python')]),
    ),
    version_type: Type.Optional(
      Type.Union([Type.Literal('prompt_version'), Type.Literal('mask')], {
        description: 'version type discriminator; defaults to prompt_version',
      }),
    ),
    environment: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9_-]+$',
        minLength: 0,
        maxLength: 150,
        description: "Deprecated: use 'environments' instead",
        deprecated: true,
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }), {
        minItems: 0,
        maxItems: 100,
        uniqueItems: true,
      }),
    ),
    change_description: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { uniqueItems: true })),
    variables: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), { uniqueItems: true, readOnly: true }),
    ),
    template_structure: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('chat')], { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'PromptVersion', readOnly: true },
)

export type PromptVersion = Static<typeof PromptVersionSchema>

export const PromptSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
      }),
    ),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
    template: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    metadata: Type.Optional(JsonNodeSchema),
    change_description: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('mustache'), Type.Literal('jinja2'), Type.Literal('python')]),
    ),
    template_structure: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('chat')], {
        description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
        default: 'text',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    version_count: Type.Optional(Type.Integer({ readOnly: true })),
    latest_version: Type.Optional(PromptVersionSchema),
    requested_version: Type.Optional(PromptVersionSchema),
  },
  { ref: 'Prompt' },
)

export type Prompt = Static<typeof PromptSchema>

export const PromptWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
      }),
    ),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
    template: Type.Optional(Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
    metadata: Type.Optional(JsonNodeWriteSchema),
    change_description: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('mustache'), Type.Literal('jinja2'), Type.Literal('python')]),
    ),
    template_structure: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('chat')], {
        description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
        default: 'text',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'Prompt_Write' },
)

export type PromptWrite = Static<typeof PromptWriteSchema>

export const JsonNodeDetailSchema = Type.Object({}, { ref: 'JsonNode_Detail' })

export type JsonNodeDetail = Static<typeof JsonNodeDetailSchema>

export const PromptVersionDetailSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'version unique identifier, generated if absent',
      }),
    ),
    prompt_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    commit: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]{8}$',
        description:
          'version short unique identifier, generated if absent. it must be 8 characters long',
      }),
    ),
    version_number: Type.Optional(
      Type.String({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      }),
    ),
    template: Type.String({ minLength: 1 }),
    metadata: Type.Optional(JsonNodeDetailSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('mustache'), Type.Literal('jinja2'), Type.Literal('python')]),
    ),
    version_type: Type.Optional(
      Type.Union([Type.Literal('prompt_version'), Type.Literal('mask')], {
        description: 'version type discriminator; defaults to prompt_version',
      }),
    ),
    environment: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9_-]+$',
        minLength: 0,
        maxLength: 150,
        description: "Deprecated: use 'environments' instead",
        deprecated: true,
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }), {
        minItems: 0,
        maxItems: 100,
        uniqueItems: true,
      }),
    ),
    change_description: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { uniqueItems: true })),
    variables: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), { uniqueItems: true, readOnly: true }),
    ),
    template_structure: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('chat')], { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'PromptVersion_Detail' },
)

export type PromptVersionDetail = Static<typeof PromptVersionDetailSchema>

export const ErrorMessageDetailSchema = Type.Object(
  { errors: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ErrorMessage_Detail' },
)

export type ErrorMessageDetail = Static<typeof ErrorMessageDetailSchema>

export const CreatePromptVersionDetailSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    version: PromptVersionDetailSchema,
    template_structure: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('chat')], {
        description:
          "Template structure for the prompt: 'text' or 'chat'. Note: This field is only used when creating a new prompt. If a prompt with the given name already exists, this field is ignored and the existing prompt's template structure is used. Template structure is immutable after prompt creation.",
        default: 'text',
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'If provided, scopes the prompt to the specified project. Ignored when project_id is provided.',
      }),
    ),
  },
  { ref: 'CreatePromptVersion_Detail' },
)

export type CreatePromptVersionDetail = Static<typeof CreatePromptVersionDetailSchema>

export const PromptDetailSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      }),
    ),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
    template_structure: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('chat')], {
        description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
        default: 'text',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    version_count: Type.Optional(Type.Integer({ readOnly: true })),
    latest_version: Type.Optional(PromptVersionDetailSchema),
    requested_version: Type.Optional(PromptVersionDetailSchema),
  },
  { ref: 'Prompt_Detail' },
)

export type PromptDetail = Static<typeof PromptDetailSchema>

export const PromptVersionPublicSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'version unique identifier, generated if absent',
      }),
    ),
    prompt_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    commit: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]{8}$',
        description:
          'version short unique identifier, generated if absent. it must be 8 characters long',
      }),
    ),
    version_number: Type.Optional(
      Type.String({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      }),
    ),
    template: Type.String({ minLength: 1 }),
    metadata: Type.Optional(JsonNodePublicSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('mustache'), Type.Literal('jinja2'), Type.Literal('python')]),
    ),
    version_type: Type.Optional(
      Type.Union([Type.Literal('prompt_version'), Type.Literal('mask')], {
        description: 'version type discriminator; defaults to prompt_version',
      }),
    ),
    environment: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9_-]+$',
        minLength: 0,
        maxLength: 150,
        description: "Deprecated: use 'environments' instead",
        deprecated: true,
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }), {
        minItems: 0,
        maxItems: 100,
        uniqueItems: true,
      }),
    ),
    change_description: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { uniqueItems: true })),
    template_structure: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('chat')], { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'PromptVersion_Public' },
)

export type PromptVersionPublic = Static<typeof PromptVersionPublicSchema>

export const PromptVersionPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(PromptVersionPublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'PromptVersionPage_Public' },
)

export type PromptVersionPagePublic = Static<typeof PromptVersionPagePublicSchema>

export const PromptVersionCommitsRequestPublicSchema = Type.Object(
  { commits: Type.Array(Type.String({ minLength: 1 }), { minItems: 1, maxItems: 1000 }) },
  { ref: 'PromptVersionCommitsRequest_Public' },
)

export type PromptVersionCommitsRequestPublic = Static<
  typeof PromptVersionCommitsRequestPublicSchema
>

export const PromptVersionRetrieveDetailSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    commit: Type.Optional(Type.String()),
    environment: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9_-]+$',
        minLength: 0,
        maxLength: 150,
        description:
          'If provided, resolves to the version mapped to this environment for the prompt; mutually exclusive with commit and version_number',
      }),
    ),
    version_number: Type.Optional(
      Type.String({
        pattern: 'v\\d+',
        minLength: 0,
        maxLength: 10,
        description:
          'If provided, resolves to the version with this sequential number (e.g. v3); mutually exclusive with commit and environment',
      }),
    ),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description:
          'If provided, scopes the search to the specified project; prompts belonging to other projects are never matched, and an unknown project name returns 404. Legacy prompts that are not scoped to any project are still matched as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
      }),
    ),
  },
  { ref: 'PromptVersionRetrieve_Detail' },
)

export type PromptVersionRetrieveDetail = Static<typeof PromptVersionRetrieveDetailSchema>

export const PromptVersionIdsRequestDetailSchema = Type.Object(
  { ids: Type.Array(Type.String({ format: 'uuid' }), { minItems: 1, maxItems: 1000 }) },
  { ref: 'PromptVersionIdsRequest_Detail' },
)

export type PromptVersionIdsRequestDetail = Static<typeof PromptVersionIdsRequestDetailSchema>

export const PromptVersionEnvironmentUpdateSchema = Type.Object(
  {
    environments: Type.Array(
      Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
      { minItems: 0, maxItems: 100, uniqueItems: true },
    ),
  },
  {
    ref: 'PromptVersionEnvironmentUpdate',
    description:
      'Replace the full set of environments assigned to a prompt version.\nThe provided set becomes the new complete set of environments for this version.\n- Non-empty set: assigns each environment to this version; if another version of the same prompt currently owns any of those environments, ownership is moved atomically.\n- Empty set: clears all environments from this version.\nAll environments must already exist in the workspace registry; unknown names return 404.\n',
  },
)

export type PromptVersionEnvironmentUpdate = Static<typeof PromptVersionEnvironmentUpdateSchema>

export const PromptUpdatableSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'Prompt_Updatable' },
)

export type PromptUpdatable = Static<typeof PromptUpdatableSchema>

export const PromptVersionUpdateSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 0,
          maxLength: 100,
          description:
            'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
        }),
        {
          minItems: 0,
          maxItems: 50,
          uniqueItems: true,
          description:
            'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
        },
      ),
    ),
  },
  {
    ref: 'PromptVersionUpdate',
    description:
      'Update to apply to prompt versions.\nNote: Prompt versions are immutable by design.\nOnly organizational properties (such as tags etc.) can be updated.\nCore properties like template, metadata etc. cannot be modified after creation.\n',
  },
)

export type PromptVersionUpdate = Static<typeof PromptVersionUpdateSchema>

export const PromptVersionBatchUpdateSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({ format: 'uuid', description: 'IDs of prompt versions to update' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'IDs of prompt versions to update',
      },
    ),
    update: PromptVersionUpdateSchema,
    merge_tags: Type.Optional(
      Type.Boolean({
        description:
          'Tag merge behavior:\n- true: Add new tags to existing tags (union)\n- false: Replace all existing tags with new tags (default behaviour if not provided)\n',
        default: false,
      }),
    ),
  },
  {
    ref: 'PromptVersionBatchUpdate',
    description:
      'Request to update one or more prompt versions.\nNote: Prompt versions are immutable by design - only organizational properties (such as tags etc.) can be updated.\n',
  },
)

export type PromptVersionBatchUpdate = Static<typeof PromptVersionBatchUpdateSchema>

export const RecentActivityItemPublicSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('trace_daily'),
        Type.Literal('experiment'),
        Type.Literal('dataset_version'),
        Type.Literal('test_suite_version'),
        Type.Literal('alert_event'),
        Type.Literal('optimization'),
        Type.Literal('prompt_version'),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    resource_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_by: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'RecentActivityItem_Public' },
)

export type RecentActivityItemPublic = Static<typeof RecentActivityItemPublicSchema>

export const RecentActivityPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(RecentActivityItemPublicSchema)),
  },
  { ref: 'RecentActivityPage_Public' },
)

export type RecentActivityPagePublic = Static<typeof RecentActivityPagePublicSchema>

export const ReportFailureSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    type: Type.Literal('agent_insights'),
    project_id: Type.String({ format: 'uuid' }),
    reason: Type.String({ minLength: 0, maxLength: 255 }),
    detail: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'ReportFailure' },
)

export type ReportFailure = Static<typeof ReportFailureSchema>

export const ReportFailurePageSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(ReportFailureSchema)),
  },
  { ref: 'ReportFailurePage' },
)

export type ReportFailurePage = Static<typeof ReportFailurePageSchema>

export const ReportCompleteRequestSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('completed'),
      Type.Literal('failed'),
    ]),
    session_id: Type.Optional(Type.String()),
    recommended_actions: Type.Optional(JsonNodeSchema),
    failure_reason: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description:
          "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
      }),
    ),
  },
  { ref: 'ReportCompleteRequest' },
)

export type ReportCompleteRequest = Static<typeof ReportCompleteRequestSchema>

export const GenerateReportResponseSchema = Type.Object(
  { reportId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'GenerateReportResponse', description: 'Response for report generation trigger' },
)

export type GenerateReportResponse = Static<typeof GenerateReportResponseSchema>

export const ReportPreferenceSchema = Type.Object(
  {
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    enabled: Type.Optional(Type.Boolean()),
    schedule_time: Type.Optional(Type.String({ pattern: '\\d{2}:\\d{2}:\\d{2}' })),
    custom_prompt: Type.Optional(Type.String({ minLength: 0, maxLength: 5000 })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'ReportPreference' },
)

export type ReportPreference = Static<typeof ReportPreferenceSchema>

export const OllieReportSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    session_id: Type.Optional(Type.String()),
    content: Type.Optional(Type.String()),
    recommended_actions: Type.Optional(JsonNodeSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('completed'), Type.Literal('failed')]),
    ),
    failure_reason: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'OllieReport' },
)

export type OllieReport = Static<typeof OllieReportSchema>

export const OllieReportPageSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(OllieReportSchema)),
  },
  { ref: 'OllieReportPage' },
)

export type OllieReportPage = Static<typeof OllieReportPageSchema>

export const RetentionRulePublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    workspace_id: Type.Optional(Type.String({ readOnly: true })),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    level: Type.Optional(
      Type.Union(
        [Type.Literal('organization'), Type.Literal('workspace'), Type.Literal('project')],
        { description: 'Computed from projectId and organizationLevel', readOnly: true },
      ),
    ),
    retention: Type.Union([
      Type.Literal('short_14d'),
      Type.Literal('base_60d'),
      Type.Literal('extended_400d'),
      Type.Literal('unlimited'),
    ]),
    apply_to_past: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean({ readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    catch_up_cursor: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Current position of historical data cleanup',
        readOnly: true,
      }),
    ),
    catch_up_done: Type.Optional(
      Type.Boolean({ description: 'Whether historical catch-up is complete', readOnly: true }),
    ),
  },
  { ref: 'RetentionRule_Public' },
)

export type RetentionRulePublic = Static<typeof RetentionRulePublicSchema>

export const RetentionRuleWriteSchema = Type.Object(
  {
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    organization_level: Type.Optional(
      Type.Boolean({
        description: 'Set to true to create an organization-level rule',
        writeOnly: true,
      }),
    ),
    retention: Type.Union([
      Type.Literal('short_14d'),
      Type.Literal('base_60d'),
      Type.Literal('extended_400d'),
      Type.Literal('unlimited'),
    ]),
    apply_to_past: Type.Optional(Type.Boolean()),
  },
  { ref: 'RetentionRule_Write' },
)

export type RetentionRuleWrite = Static<typeof RetentionRuleWriteSchema>

export const RetentionRulePagePublicSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(RetentionRulePublicSchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'RetentionRulePage_Public' },
)

export type RetentionRulePagePublic = Static<typeof RetentionRulePagePublicSchema>

export const ServiceTogglesConfigSchema = Type.Object(
  {
    pythonEvaluatorEnabled: Type.Boolean(),
    traceThreadPythonEvaluatorEnabled: Type.Boolean(),
    spanLlmAsJudgeEnabled: Type.Boolean(),
    spanUserDefinedMetricPythonEnabled: Type.Boolean(),
    guardrailsEnabled: Type.Boolean(),
    guardrailsValidationsEnabled: Type.Boolean(),
    guardrailsTrainingEnabled: Type.Boolean(),
    opikAIEnabled: Type.Boolean(),
    alertsEnabled: Type.Boolean(),
    welcomeWizardEnabled: Type.Boolean(),
    exportEnabled: Type.Boolean(),
    costIntelligenceEnabled: Type.Boolean(),
    modelPricesEnabled: Type.Boolean(),
    datasetVersioningEnabled: Type.Boolean(),
    datasetExportEnabled: Type.Boolean(),
    demoDataEnabled: Type.Boolean(),
    openaiProviderEnabled: Type.Boolean(),
    anthropicProviderEnabled: Type.Boolean(),
    geminiProviderEnabled: Type.Boolean(),
    openrouterProviderEnabled: Type.Boolean(),
    vertexaiProviderEnabled: Type.Boolean(),
    bedrockProviderEnabled: Type.Boolean(),
    customllmProviderEnabled: Type.Boolean(),
    ollamaProviderEnabled: Type.Boolean(),
    ollieEnabled: Type.Boolean(),
    agentInsightsEnabled: Type.Boolean(),
    agentInsightsGuidanceEnabled: Type.Boolean(),
    projectHomepageEnabled: Type.Boolean(),
    annotationQueueAutomationEnabled: Type.Boolean(),
    eventBridgeAlertsEnabled: Type.Boolean(),
    defaultPageSize: Type.Optional(Type.Integer({ minimum: 5, maximum: 100 })),
    customChartsEnabledForWorkspace: Type.Optional(Type.Boolean({ readOnly: true })),
    topicsEnabled: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'ServiceTogglesConfig' },
)

export type ServiceTogglesConfig = Static<typeof ServiceTogglesConfigSchema>

export const SpanUpdateSchema = Type.Object(
  {
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null and project_id not specified, Default Project is assumed',
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'If null and project_name not specified, Default Project is assumed',
      }),
    ),
    trace_id: Type.String({ format: 'uuid' }),
    parent_span_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('general'),
        Type.Literal('tool'),
        Type.Literal('llm'),
        Type.Literal('guardrail'),
      ]),
    ),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringSchema),
    output: Type.Optional(JsonListStringSchema),
    metadata: Type.Optional(JsonListStringSchema),
    model: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags',
      }),
    ),
    tags_to_add: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags to add' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to add',
      }),
    ),
    tags_to_remove: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags to remove' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to remove',
      }),
    ),
    usage: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    total_estimated_cost: Type.Optional(Type.Number({ minimum: 0 })),
    error_info: Type.Optional(ErrorInfoSchema),
    ttft: Type.Optional(Type.Number()),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'SpanUpdate' },
)

export type SpanUpdate = Static<typeof SpanUpdateSchema>

export const SpanBatchUpdateSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({ format: 'uuid', description: 'List of span IDs to update (max 1000)' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'List of span IDs to update (max 1000)',
      },
    ),
    update: SpanUpdateSchema,
    merge_tags: Type.Optional(
      Type.Boolean({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      }),
    ),
  },
  { ref: 'SpanBatchUpdate', description: 'Request to batch update multiple spans' },
)

export type SpanBatchUpdate = Static<typeof SpanBatchUpdateSchema>

export const SpanWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    parent_span_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('general'),
        Type.Literal('tool'),
        Type.Literal('llm'),
        Type.Literal('guardrail'),
      ]),
    ),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringWriteSchema),
    output: Type.Optional(JsonListStringWriteSchema),
    metadata: Type.Optional(JsonListStringWriteSchema),
    model: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    usage: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    error_info: Type.Optional(ErrorInfoWriteSchema),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    total_estimated_cost: Type.Optional(Type.Number({ minimum: 0 })),
    total_estimated_cost_version: Type.Optional(Type.String()),
    ttft: Type.Optional(Type.Number({ description: 'Time to first token in milliseconds' })),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'Span_Write' },
)

export type SpanWrite = Static<typeof SpanWriteSchema>

export const SpanBatchSchema = Type.Object(
  { spans: Type.Array(SpanSchema, { minItems: 1, maxItems: 1000 }) },
  { ref: 'SpanBatch' },
)

export type SpanBatch = Static<typeof SpanBatchSchema>

export const SpanBatchWriteSchema = Type.Object(
  { spans: Type.Array(SpanWriteSchema, { minItems: 1, maxItems: 1000 }) },
  { ref: 'SpanBatch_Write' },
)

export type SpanBatchWrite = Static<typeof SpanBatchWriteSchema>

export const DeleteFeedbackScoreSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    author: Type.Optional(Type.String()),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'DeleteFeedbackScore' },
)

export type DeleteFeedbackScore = Static<typeof DeleteFeedbackScoreSchema>

export const ValueEntryPublicSchema = Type.Object(
  {
    value: Type.Optional(Type.Number()),
    reason: Type.Optional(Type.String()),
    category_name: Type.Optional(Type.String()),
    source: Type.Optional(
      Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    ),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    span_type: Type.Optional(Type.String()),
    span_id: Type.Optional(Type.String()),
    source_queue_id: Type.Optional(Type.String()),
    author: Type.Optional(Type.String()),
  },
  { ref: 'ValueEntry_Public', readOnly: true },
)

export type ValueEntryPublic = Static<typeof ValueEntryPublicSchema>

export const FeedbackScorePublicSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    category_name: Type.Optional(Type.String()),
    value: Type.Number({ minimum: -1000000000, maximum: 1000000000 }),
    reason: Type.Optional(Type.String()),
    source: Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    value_by_author: Type.Optional(
      Type.Record(Type.String(), ValueEntryPublicSchema, { readOnly: true }),
    ),
  },
  {
    ref: 'FeedbackScore_Public',
    description: 'Aggregated feedback scores from all spans in this trace, averaged by score name',
    readOnly: true,
  },
)

export type FeedbackScorePublic = Static<typeof FeedbackScorePublicSchema>

export const SpanPublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    parent_span_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('general'),
        Type.Literal('tool'),
        Type.Literal('llm'),
        Type.Literal('guardrail'),
      ]),
    ),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringPublicSchema),
    output: Type.Optional(JsonListStringPublicSchema),
    metadata: Type.Optional(JsonListStringPublicSchema),
    model: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    usage: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    error_info: Type.Optional(ErrorInfoPublicSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScorePublicSchema, { readOnly: true })),
    comments: Type.Optional(Type.Array(CommentPublicSchema, { readOnly: true })),
    total_estimated_cost: Type.Optional(Type.Number({ minimum: 0 })),
    total_estimated_cost_version: Type.Optional(Type.String()),
    duration: Type.Optional(
      Type.Number({
        description:
          'Duration in milliseconds as a decimal number to support sub-millisecond precision',
        readOnly: true,
      }),
    ),
    ttft: Type.Optional(Type.Number({ description: 'Time to first token in milliseconds' })),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'Span_Public' },
)

export type SpanPublic = Static<typeof SpanPublicSchema>

export const SpanPagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(SpanPublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SpanPage_Public' },
)

export type SpanPagePublic = Static<typeof SpanPagePublicSchema>

export const FeedbackScoreBatchItemSchema = Type.Object(
  {
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    category_name: Type.Optional(Type.String()),
    value: Type.Number({ minimum: -1000000000, maximum: 1000000000 }),
    reason: Type.Optional(Type.String()),
    source: Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    author: Type.Optional(Type.String()),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    id: Type.String({ format: 'uuid' }),
  },
  { ref: 'FeedbackScoreBatchItem' },
)

export type FeedbackScoreBatchItem = Static<typeof FeedbackScoreBatchItemSchema>

export const FeedbackScoreBatchSchema = Type.Object(
  { scores: Type.Array(FeedbackScoreBatchItemSchema, { minItems: 1, maxItems: 1000 }) },
  { ref: 'FeedbackScoreBatch' },
)

export type FeedbackScoreBatch = Static<typeof FeedbackScoreBatchSchema>

export const SpanSearchStreamRequestPublicSchema = Type.Object(
  {
    trace_id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(
      Type.Union([
        Type.Literal('general'),
        Type.Literal('tool'),
        Type.Literal('llm'),
        Type.Literal('guardrail'),
      ]),
    ),
    filters: Type.Optional(Type.Array(SpanFilterPublicSchema)),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2000,
        description: 'Max number of spans to be streamed',
        default: 500,
      }),
    ),
    last_retrieved_id: Type.Optional(Type.String({ format: 'uuid' })),
    truncate: Type.Optional(
      Type.Boolean({
        description: 'Truncate image included in either input, output or metadata',
        default: true,
      }),
    ),
    exclude: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('name'),
            Type.Literal('type'),
            Type.Literal('start_time'),
            Type.Literal('end_time'),
            Type.Literal('input'),
            Type.Literal('output'),
            Type.Literal('metadata'),
            Type.Literal('model'),
            Type.Literal('provider'),
            Type.Literal('tags'),
            Type.Literal('usage'),
            Type.Literal('error_info'),
            Type.Literal('created_at'),
            Type.Literal('created_by'),
            Type.Literal('last_updated_by'),
            Type.Literal('feedback_scores'),
            Type.Literal('comments'),
            Type.Literal('total_estimated_cost'),
            Type.Literal('total_estimated_cost_version'),
            Type.Literal('duration'),
            Type.Literal('ttft'),
            Type.Literal('source'),
            Type.Literal('environment'),
          ],
          { description: 'Fields to exclude from the response' },
        ),
        { uniqueItems: true, description: 'Fields to exclude from the response' },
      ),
    ),
    from_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Filter spans created from this time (ISO-8601 format).',
      }),
    ),
    to_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
  },
  { ref: 'SpanSearchStreamRequest_Public' },
)

export type SpanSearchStreamRequestPublic = Static<typeof SpanSearchStreamRequestPublicSchema>

export const ExistenceResponseSchema = Type.Object(
  {
    exists: Type.Optional(
      Type.Boolean({
        description: 'Whether the project has at least one matching entity for the given scope',
      }),
    ),
  },
  { ref: 'ExistenceResponse' },
)

export type ExistenceResponse = Static<typeof ExistenceResponseSchema>

export const AttemptSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('running'), Type.Literal('failed')], {
        description: 'running: the run started and has not ended. failed: it ended without saving',
      }),
    ),
  },
  {
    ref: 'Attempt',
    description:
      "collecting only: the project's newest run when it is running or failed; omitted when it saved or there is none. The runbook's 'Reading topics' section tells the collecting cases apart",
  },
)

export type Attempt = Static<typeof AttemptSchema>

export const DayCountSchema = Type.Object(
  {
    day: Type.Optional(Type.String({ format: 'date', description: 'A UTC date' })),
    count: Type.Optional(Type.Integer({ description: 'Traces created on the day' })),
  },
  { ref: 'DayCount', description: 'One entry per day of the window, oldest first, today last' },
)

export type DayCount = Static<typeof DayCountSchema>

export const OtherStatsSchema = Type.Object(
  {
    series: Type.Optional(
      Type.Array(DayCountSchema, {
        description: 'One entry per day of the window, oldest first, today last',
      }),
    ),
  },
  {
    ref: 'OtherStats',
    description:
      "ready only: the traces per day with no topic, or with a topic that is no longer live. Add it to the topics' series for the project's total per day",
  },
)

export type OtherStats = Static<typeof OtherStatsSchema>

export const TopicStatsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The topic id, the value the traces filter uses',
      }),
    ),
    name: Type.Optional(Type.String({ description: "The topic's name" })),
    definition: Type.Optional(Type.String({ description: "What the topic's traces are about" })),
    born: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The UTC date the topic was made: for a discovery run's topics, the day the run started",
      }),
    ),
    is_new: Type.Optional(
      Type.Boolean({ description: "Born after the project's discovery run, in the last 7 days" }),
    ),
    count: Type.Optional(Type.Integer({ description: 'Traces of the topic in the window' })),
    share: Type.Optional(
      Type.Number({ description: 'count / total_traces, from 0 to 1, not rounded' }),
    ),
    rank: Type.Optional(
      Type.Integer({
        description: '1-based: topics by count, most first, then the earlier born, then the id',
      }),
    ),
    series: Type.Optional(
      Type.Array(DayCountSchema, {
        description: 'One entry per day of the window, oldest first, today last',
      }),
    ),
  },
  { ref: 'TopicStats', description: 'The live topics in rank order; empty unless ready' },
)

export type TopicStats = Static<typeof TopicStatsSchema>

export const ProjectTopicsSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('disabled'),
          Type.Literal('collecting'),
          Type.Literal('ready'),
          Type.Literal('too_large'),
        ],
        {
          description:
            'disabled: the workspace is not opted in to topics. collecting: the project has no topics yet. ready: topics with counts. too_large: the project has too many traces in the window to count; a retry answers the same',
        },
      ),
    ),
    today: Type.Optional(
      Type.String({
        format: 'date',
        description: "The UTC date of the request, the window's last day",
      }),
    ),
    window_from: Type.Optional(
      Type.String({ format: 'date', description: "The window's first UTC day, inclusive" }),
    ),
    last_run_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "When the project's last saved run (a discovery run or a nightly update) finished; omitted before the first one",
      }),
    ),
    attempt: Type.Optional(AttemptSchema),
    vectors_in_window: Type.Optional(
      Type.Integer({ description: 'collecting only: traces with a vector in the window' }),
    ),
    min_vectors: Type.Optional(
      Type.Integer({
        description: 'collecting only: traces with a vector the discovery run needs',
      }),
    ),
    total_traces: Type.Optional(
      Type.Integer({
        description: 'ready only: traces with a topic in the window, Other included',
      }),
    ),
    labelled_from: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'ready only: the first day in the window with a labelled trace; earlier days are 0 because nothing was labelled. Omitted when the window has none',
      }),
    ),
    topics: Type.Optional(
      Type.Array(TopicStatsSchema, {
        description: 'The live topics in rank order; empty unless ready',
      }),
    ),
    other: Type.Optional(OtherStatsSchema),
  },
  { ref: 'ProjectTopics' },
)

export type ProjectTopics = Static<typeof ProjectTopicsSchema>

export const TraceUpdateSchema = Type.Object(
  {
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null and project_id not specified, Default Project is assumed',
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'If null and project_name not specified, Default Project is assumed',
      }),
    ),
    name: Type.Optional(Type.String()),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringSchema),
    output: Type.Optional(JsonListStringSchema),
    metadata: Type.Optional(JsonListStringSchema),
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags',
      }),
    ),
    tags_to_add: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags to add' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to add',
      }),
    ),
    tags_to_remove: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100, description: 'Tags to remove' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to remove',
      }),
    ),
    error_info: Type.Optional(ErrorInfoSchema),
    thread_id: Type.Optional(Type.String()),
    ttft: Type.Optional(Type.Number()),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'TraceUpdate' },
)

export type TraceUpdate = Static<typeof TraceUpdateSchema>

export const TraceBatchUpdateSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({ format: 'uuid', description: 'List of trace IDs to update (max 1000)' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'List of trace IDs to update (max 1000)',
      },
    ),
    update: TraceUpdateSchema,
    merge_tags: Type.Optional(
      Type.Boolean({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      }),
    ),
  },
  { ref: 'TraceBatchUpdate', description: 'Request to batch update multiple traces' },
)

export type TraceBatchUpdate = Static<typeof TraceBatchUpdateSchema>

export const TraceThreadUpdateSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100 }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
      }),
    ),
    tags_to_add: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100 }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
      }),
    ),
    tags_to_remove: Type.Optional(
      Type.Array(Type.String({ minLength: 0, maxLength: 100 }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
      }),
    ),
  },
  { ref: 'TraceThreadUpdate' },
)

export type TraceThreadUpdate = Static<typeof TraceThreadUpdateSchema>

export const TraceThreadBatchUpdateSchema = Type.Object(
  {
    ids: Type.Array(
      Type.String({ format: 'uuid', description: 'List of thread model IDs to update (max 1000)' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'List of thread model IDs to update (max 1000)',
      },
    ),
    update: TraceThreadUpdateSchema,
    merge_tags: Type.Optional(
      Type.Boolean({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      }),
    ),
  },
  { ref: 'TraceThreadBatchUpdate', description: 'Request to batch update multiple trace threads' },
)

export type TraceThreadBatchUpdate = Static<typeof TraceThreadBatchUpdateSchema>

export const TraceThreadBatchIdentifierSchema = Type.Object(
  {
    project_name: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    thread_id: Type.Optional(Type.String()),
    thread_ids: Type.Optional(
      Type.Array(Type.String({ minLength: 1 }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
    ),
  },
  { ref: 'TraceThreadBatchIdentifier' },
)

export type TraceThreadBatchIdentifier = Static<typeof TraceThreadBatchIdentifierSchema>

export const TraceWriteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    name: Type.Optional(Type.String()),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringWriteSchema),
    output: Type.Optional(JsonListStringWriteSchema),
    metadata: Type.Optional(JsonListStringWriteSchema),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    error_info: Type.Optional(ErrorInfoWriteSchema),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    ttft: Type.Optional(Type.Number({ description: 'Time to first token in milliseconds' })),
    thread_id: Type.Optional(Type.String()),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'Trace_Write' },
)

export type TraceWrite = Static<typeof TraceWriteSchema>

export const TraceBatchSchema = Type.Object(
  { traces: Type.Array(TraceSchema, { minItems: 1, maxItems: 1000 }) },
  { ref: 'TraceBatch' },
)

export type TraceBatch = Static<typeof TraceBatchSchema>

export const TraceBatchWriteSchema = Type.Object(
  { traces: Type.Array(TraceWriteSchema, { minItems: 1, maxItems: 1000 }) },
  { ref: 'TraceBatch_Write' },
)

export type TraceBatchWrite = Static<typeof TraceBatchWriteSchema>

export const DeleteThreadFeedbackScoresSchema = Type.Object(
  {
    project_name: Type.String({ minLength: 1 }),
    thread_id: Type.String({ minLength: 1 }),
    names: Type.Array(Type.String({ minLength: 1 }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
    }),
    author: Type.Optional(Type.String()),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'DeleteThreadFeedbackScores' },
)

export type DeleteThreadFeedbackScores = Static<typeof DeleteThreadFeedbackScoresSchema>

export const DeleteTraceThreadsSchema = Type.Object(
  {
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, project_id must be provided',
      }),
    ),
    project_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'If null, project_name must be provided' }),
    ),
    thread_ids: Type.Array(Type.String({ minLength: 1 }), { minItems: 1, maxItems: 1000 }),
  },
  { ref: 'DeleteTraceThreads' },
)

export type DeleteTraceThreads = Static<typeof DeleteTraceThreadsSchema>

export const BatchDeleteByProjectSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ format: 'uuid', description: 'Ids of the traces to delete' }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
      description: 'Ids of the traces to delete',
    }),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional. Scopes the deletion to this project. When omitted, each trace's owning project is resolved automatically and the trace is deleted under its full key, so a trace can be deleted without knowing its project.",
      }),
    ),
  },
  { ref: 'BatchDeleteByProject' },
)

export type BatchDeleteByProject = Static<typeof BatchDeleteByProjectSchema>

export const AnnotationQueueReferencePublicSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Annotation queue ID' }),
    name: Type.String({ description: 'Annotation queue name' }),
  },
  {
    ref: 'AnnotationQueueReference_Public',
    description: 'Annotation queue reference with ID and name',
    readOnly: true,
  },
)

export type AnnotationQueueReferencePublic = Static<typeof AnnotationQueueReferencePublicSchema>

export const CheckPublicSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.Literal('TOPIC'),
        Type.Literal('PII'),
        Type.Literal('LLM_JUDGE'),
        Type.Literal('PROMPT_INJECTION'),
        Type.Literal('CUSTOM_CLASSIFIER'),
      ]),
    ),
    result: Type.Optional(Type.Union([Type.Literal('passed'), Type.Literal('failed')])),
  },
  { ref: 'Check_Public' },
)

export type CheckPublic = Static<typeof CheckPublicSchema>

export const ExperimentItemReferencePublicSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Experiment ID' }),
    name: Type.String({ description: 'Experiment name' }),
    dataset_id: Type.String({ format: 'uuid', description: 'Dataset ID' }),
    dataset_item_id: Type.String({ format: 'uuid', description: 'Dataset Item ID' }),
  },
  {
    ref: 'ExperimentItemReference_Public',
    description: 'Experiment reference with ID, name, dataset ID, and dataset item ID',
    readOnly: true,
  },
)

export type ExperimentItemReferencePublic = Static<typeof ExperimentItemReferencePublicSchema>

export const GuardrailsValidationPublicSchema = Type.Object(
  {
    span_id: Type.Optional(Type.String({ format: 'uuid' })),
    checks: Type.Optional(Type.Array(CheckPublicSchema)),
  },
  { ref: 'GuardrailsValidation_Public', readOnly: true },
)

export type GuardrailsValidationPublic = Static<typeof GuardrailsValidationPublicSchema>

export const TracePublicSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.Optional(Type.String()),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(JsonListStringPublicSchema),
    output: Type.Optional(JsonListStringPublicSchema),
    metadata: Type.Optional(JsonListStringPublicSchema),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    error_info: Type.Optional(ErrorInfoPublicSchema),
    usage: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ readOnly: true }), { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String({ readOnly: true })),
    last_updated_by: Type.Optional(Type.String({ readOnly: true })),
    feedback_scores: Type.Optional(Type.Array(FeedbackScorePublicSchema, { readOnly: true })),
    span_feedback_scores: Type.Optional(
      Type.Array(FeedbackScorePublicSchema, {
        description:
          'Aggregated feedback scores from all spans in this trace, averaged by score name',
        readOnly: true,
      }),
    ),
    comments: Type.Optional(Type.Array(CommentPublicSchema, { readOnly: true })),
    guardrails_validations: Type.Optional(
      Type.Array(GuardrailsValidationPublicSchema, { readOnly: true }),
    ),
    total_estimated_cost: Type.Optional(Type.Number({ readOnly: true })),
    span_count: Type.Optional(Type.Integer({ readOnly: true })),
    duration: Type.Optional(
      Type.Number({
        description:
          'Duration in milliseconds as a decimal number to support sub-millisecond precision',
        readOnly: true,
      }),
    ),
    ttft: Type.Optional(Type.Number({ description: 'Time to first token in milliseconds' })),
    thread_id: Type.Optional(Type.String()),
    visibility_mode: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('hidden')], { readOnly: true }),
    ),
    llm_span_count: Type.Optional(Type.Integer({ readOnly: true })),
    has_tool_spans: Type.Optional(Type.Boolean({ readOnly: true })),
    providers: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'List of unique provider names from all spans in this trace, sorted alphabetically',
          readOnly: true,
        }),
        {
          description:
            'List of unique provider names from all spans in this trace, sorted alphabetically',
          readOnly: true,
        },
      ),
    ),
    experiment: Type.Optional(ExperimentItemReferencePublicSchema),
    annotation_queues: Type.Optional(
      Type.Array(AnnotationQueueReferencePublicSchema, {
        description: 'Annotation queues this trace is currently an item of',
        readOnly: true,
      }),
    ),
    source: Type.Optional(
      Type.Union([
        Type.Literal('sdk'),
        Type.Literal('experiment'),
        Type.Literal('playground'),
        Type.Literal('optimization'),
        Type.Literal('evaluator'),
      ]),
    ),
    environment: Type.Optional(Type.String({ minLength: 0, maxLength: 150 })),
  },
  { ref: 'Trace_Public' },
)

export type TracePublic = Static<typeof TracePublicSchema>

export const TraceThreadSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    thread_model_id: Type.Optional(Type.String({ format: 'uuid' })),
    start_time: Type.Optional(Type.String({ format: 'date-time' })),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    duration: Type.Optional(Type.Number()),
    first_message: Type.Optional(JsonListStringSchema),
    last_message: Type.Optional(JsonListStringSchema),
    feedback_scores: Type.Optional(Type.Array(FeedbackScoreSchema)),
    status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
    number_of_messages: Type.Optional(Type.Integer()),
    total_estimated_cost: Type.Optional(Type.Number()),
    usage: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    comments: Type.Optional(Type.Array(CommentSchema)),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    annotation_queues: Type.Optional(
      Type.Array(AnnotationQueueReferenceSchema, {
        description: 'Annotation queues this thread is currently an item of',
        readOnly: true,
      }),
    ),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_updated_by: Type.Optional(Type.String()),
    created_by: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    environment: Type.Optional(Type.String()),
  },
  { ref: 'TraceThread' },
)

export type TraceThread = Static<typeof TraceThreadSchema>

export const TraceThreadIdentifierSchema = Type.Object(
  {
    project_name: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    thread_id: Type.String({ minLength: 1 }),
    truncate: Type.Optional(Type.Boolean()),
  },
  { ref: 'TraceThreadIdentifier' },
)

export type TraceThreadIdentifier = Static<typeof TraceThreadIdentifierSchema>

export const TraceThreadPageSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(TraceThreadSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'TraceThreadPage' },
)

export type TraceThreadPage = Static<typeof TraceThreadPageSchema>

export const TracePagePublicSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.Array(TracePublicSchema)),
    sortableBy: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'TracePage_Public' },
)

export type TracePagePublic = Static<typeof TracePagePublicSchema>

export const FeedbackScoreBatchItemThreadSchema = Type.Object(
  {
    project_name: Type.Optional(
      Type.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    category_name: Type.Optional(Type.String()),
    value: Type.Number({ minimum: -1000000000, maximum: 1000000000 }),
    reason: Type.Optional(Type.String()),
    source: Type.Union([Type.Literal('ui'), Type.Literal('sdk'), Type.Literal('online_scoring')]),
    author: Type.Optional(Type.String()),
    source_queue_id: Type.Optional(Type.String({ format: 'uuid' })),
    thread_id: Type.String({ minLength: 1 }),
  },
  { ref: 'FeedbackScoreBatchItemThread' },
)

export type FeedbackScoreBatchItemThread = Static<typeof FeedbackScoreBatchItemThreadSchema>

export const FeedbackScoreBatchThreadSchema = Type.Object(
  { scores: Type.Array(FeedbackScoreBatchItemThreadSchema, { minItems: 1, maxItems: 1000 }) },
  { ref: 'FeedbackScoreBatchThread' },
)

export type FeedbackScoreBatchThread = Static<typeof FeedbackScoreBatchThreadSchema>

export const TraceThreadSearchStreamRequestSchema = Type.Object(
  {
    project_name: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    filters: Type.Optional(Type.Array(TraceThreadFilterSchema)),
    last_retrieved_thread_model_id: Type.Optional(Type.String({ format: 'uuid' })),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2000,
        description: 'Max number of trace thread to be streamed',
        default: 500,
      }),
    ),
    truncate: Type.Optional(
      Type.Boolean({
        description: 'Truncate input, output and metadata to slim payloads',
        default: true,
      }),
    ),
    strip_attachments: Type.Optional(
      Type.Boolean({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        default: false,
      }),
    ),
    from_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Filter trace threads created from this time (ISO-8601 format).',
      }),
    ),
    to_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
  },
  { ref: 'TraceThreadSearchStreamRequest' },
)

export type TraceThreadSearchStreamRequest = Static<typeof TraceThreadSearchStreamRequestSchema>

export const TraceSearchStreamRequestPublicSchema = Type.Object(
  {
    project_name: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    filters: Type.Optional(Type.Array(TraceFilterPublicSchema)),
    last_retrieved_id: Type.Optional(Type.String({ format: 'uuid' })),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2000,
        description: 'Max number of traces to be streamed',
        default: 500,
      }),
    ),
    truncate: Type.Optional(
      Type.Boolean({
        description: 'Truncate input, output and metadata to slim payloads',
        default: true,
      }),
    ),
    strip_attachments: Type.Optional(
      Type.Boolean({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        default: false,
      }),
    ),
    exclude: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('name'),
            Type.Literal('start_time'),
            Type.Literal('end_time'),
            Type.Literal('input'),
            Type.Literal('output'),
            Type.Literal('metadata'),
            Type.Literal('tags'),
            Type.Literal('error_info'),
            Type.Literal('usage'),
            Type.Literal('created_at'),
            Type.Literal('created_by'),
            Type.Literal('last_updated_by'),
            Type.Literal('feedback_scores'),
            Type.Literal('span_feedback_scores'),
            Type.Literal('comments'),
            Type.Literal('guardrails_validations'),
            Type.Literal('total_estimated_cost'),
            Type.Literal('span_count'),
            Type.Literal('llm_span_count'),
            Type.Literal('has_tool_spans'),
            Type.Literal('duration'),
            Type.Literal('ttft'),
            Type.Literal('thread_id'),
            Type.Literal('visibility_mode'),
            Type.Literal('providers'),
            Type.Literal('experiment'),
            Type.Literal('annotation_queues'),
            Type.Literal('source'),
            Type.Literal('environment'),
          ],
          { description: 'Fields to exclude from the response' },
        ),
        { uniqueItems: true, description: 'Fields to exclude from the response' },
      ),
    ),
    from_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Filter traces created from this time (ISO-8601 format).',
      }),
    ),
    to_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
  },
  { ref: 'TraceSearchStreamRequest_Public' },
)

export type TraceSearchStreamRequestPublic = Static<typeof TraceSearchStreamRequestPublicSchema>

export const ViewInputSchema = Type.Object(
  {
    kind: Type.Literal('query', { description: 'Source type' }),
    query_id: Type.String({ minLength: 0, maxLength: 150, description: 'The saved query to run' }),
    columns: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'The columns the author saw when it ran the query, name to type. Informational',
        }),
        {
          description:
            'The columns the author saw when it ran the query, name to type. Informational',
        },
      ),
    ),
  },
  {
    ref: 'ViewInput',
    description:
      'A data source of a view; the host resolves it and passes the result under the input name',
  },
)

export type ViewInput = Static<typeof ViewInputSchema>

export const ViewVersionSchema = Type.Object(
  {
    view_id: Type.Optional(Type.String({ format: 'uuid' })),
    version: Type.Optional(Type.Integer()),
    author: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('ollie'), Type.Literal('agent')]),
    ),
    summary: Type.Optional(Type.String()),
    type: Type.Optional(Type.Literal('html')),
    engine_version: Type.Optional(
      Type.Integer({ description: 'HTML contract version the view was written against' }),
    ),
    inputs: Type.Optional(Type.Record(Type.String(), ViewInputSchema)),
    libraries: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Libraries the host loads before the view runs; omitted when it uses none',
        }),
        {
          uniqueItems: true,
          description: 'Libraries the host loads before the view runs; omitted when it uses none',
        },
      ),
    ),
    html: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String()),
  },
  { ref: 'ViewVersion', description: 'An immutable version of a view' },
)

export type ViewVersion = Static<typeof ViewVersionSchema>

export const ViewSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    area: Type.Optional(Type.Literal('widget')),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    current_version: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String()),
    last_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_updated_by: Type.Optional(Type.String()),
    version: Type.Optional(ViewVersionSchema),
  },
  { ref: 'View', description: 'A generated view and the version that renders' },
)

export type View = Static<typeof ViewSchema>

export const ViewCreateSchema = Type.Object(
  {
    area: Type.Literal('widget', {
      description: 'The content area the view is written for; fixed after creation',
    }),
    name: Type.String({ minLength: 0, maxLength: 150 }),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1000 })),
    summary: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 500,
        description: 'What the first version shows, one line',
      }),
    ),
    author: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('ollie'), Type.Literal('agent')], {
        description: 'Who produced the version: user (default), ollie or agent. Informational only',
      }),
    ),
    type: Type.Literal('html', { description: 'View type' }),
    engine_version: Type.Integer({
      minimum: 1,
      description: 'HTML contract version the view was written against',
    }),
    libraries: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[a-z][a-z0-9-]*$',
          minLength: 0,
          maxLength: 50,
          description: 'Libraries the host loads before the view runs; none when omitted',
        }),
        {
          minItems: 0,
          maxItems: 10,
          uniqueItems: true,
          description: 'Libraries the host loads before the view runs; none when omitted',
        },
      ),
    ),
    inputs: Type.Record(Type.String(), ViewInputSchema, {
      minProperties: 1,
      description:
        'Input name to data source, one or several; the view receives one data object with a key per input',
    }),
    html: Type.String({
      minLength: 0,
      maxLength: 1000000,
      description: 'The view: HTML, CSS and script rendered in a sandboxed iframe',
    }),
  },
  { ref: 'ViewCreate' },
)

export type ViewCreate = Static<typeof ViewCreateSchema>

export const ViewVersionCreateSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.String({ minLength: 0, maxLength: 500, description: 'What changed, one line' }),
    ),
    author: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('ollie'), Type.Literal('agent')], {
        description: 'Who produced the version: user (default), ollie or agent. Informational only',
      }),
    ),
    type: Type.Literal('html', { description: 'View type' }),
    engine_version: Type.Integer({
      minimum: 1,
      description: 'HTML contract version the view was written against',
    }),
    libraries: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[a-z][a-z0-9-]*$',
          minLength: 0,
          maxLength: 50,
          description: 'Libraries the host loads before the view runs; none when omitted',
        }),
        {
          minItems: 0,
          maxItems: 10,
          uniqueItems: true,
          description: 'Libraries the host loads before the view runs; none when omitted',
        },
      ),
    ),
    inputs: Type.Record(Type.String(), ViewInputSchema, {
      minProperties: 1,
      description:
        'Input name to data source, one or several; the view receives one data object with a key per input',
    }),
    html: Type.String({
      minLength: 0,
      maxLength: 1000000,
      description: 'The view: HTML, CSS and script rendered in a sandboxed iframe',
    }),
  },
  { ref: 'ViewVersionCreate' },
)

export type ViewVersionCreate = Static<typeof ViewVersionCreateSchema>

export const ViewVersionSummarySchema = Type.Object(
  {
    version: Type.Optional(Type.Integer()),
    author: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('ollie'), Type.Literal('agent')]),
    ),
    summary: Type.Optional(
      Type.String({ description: 'Change summary; omitted when the author gave none' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String()),
  },
  { ref: 'ViewVersionSummary', description: 'A version of a view without its HTML' },
)

export type ViewVersionSummary = Static<typeof ViewVersionSummarySchema>

export const ViewVersionPageSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(ViewVersionSummarySchema)),
    page: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer({ description: 'Number of versions in this page' })),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'ViewVersionPage', description: "A page of a view's versions, newest first" },
)

export type ViewVersionPage = Static<typeof ViewVersionPageSchema>

export const ViewCurrentVersionSchema = Type.Object(
  {
    version: Type.Integer({
      minimum: 1,
      description: 'An existing version number of the view, starting at 1',
    }),
  },
  { ref: 'ViewCurrentVersion', description: 'The version to make current' },
)

export type ViewCurrentVersion = Static<typeof ViewCurrentVersionSchema>

export const ViewUpdateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
    ),
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Omit to keep the description; an empty or blank string clears it',
      }),
    ),
  },
  { ref: 'ViewUpdate' },
)

export type ViewUpdate = Static<typeof ViewUpdateSchema>

export const WelcomeWizardTrackingSchema = Type.Object(
  {
    completed: Type.Optional(
      Type.Boolean({ description: 'Whether the welcome wizard has been completed' }),
    ),
  },
  { ref: 'WelcomeWizardTracking' },
)

export type WelcomeWizardTracking = Static<typeof WelcomeWizardTrackingSchema>

export const WelcomeWizardSubmissionSchema = Type.Object(
  {
    role: Type.Optional(
      Type.String({ minLength: 0, maxLength: 100, description: 'Optional user role' }),
    ),
    integrations: Type.Optional(
      Type.Array(Type.String({ description: 'List of integrations the user selected' }), {
        description: 'List of integrations the user selected',
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        minLength: 0,
        maxLength: 255,
        description: 'Optional user email',
      }),
    ),
    join_beta_program: Type.Optional(
      Type.Boolean({ description: 'Whether user wants to join beta programs' }),
    ),
  },
  { ref: 'WelcomeWizardSubmission' },
)

export type WelcomeWizardSubmission = Static<typeof WelcomeWizardSubmissionSchema>

export const PermissionSchema = Type.Object(
  { permissionName: Type.Optional(Type.String()), permissionValue: Type.Optional(Type.String()) },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const WorkspaceUserPermissionsSchema = Type.Object(
  {
    userName: Type.Optional(Type.String()),
    workspaceName: Type.Optional(Type.String()),
    permissions: Type.Optional(Type.Array(PermissionSchema)),
  },
  { ref: 'WorkspaceUserPermissions' },
)

export type WorkspaceUserPermissions = Static<typeof WorkspaceUserPermissionsSchema>

export const WorkspaceMetricsSummaryRequestSchema = Type.Object(
  {
    project_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
    interval_start: Type.String({ format: 'date-time' }),
    interval_end: Type.String({ format: 'date-time' }),
    start_before_end: Type.Optional(Type.Boolean()),
  },
  { ref: 'WorkspaceMetricsSummaryRequest' },
)

export type WorkspaceMetricsSummaryRequest = Static<typeof WorkspaceMetricsSummaryRequestSchema>

export const DataPointDoubleSchema = Type.Object(
  { time: Type.String({ format: 'date-time' }), value: Type.Optional(Type.Number()) },
  { ref: 'DataPointDouble' },
)

export type DataPointDouble = Static<typeof DataPointDoubleSchema>

export const WorkspaceMetricResponseSchema = Type.Object(
  { results: Type.Optional(Type.Array(ResultSchema)) },
  { ref: 'WorkspaceMetricResponse' },
)

export type WorkspaceMetricResponse = Static<typeof WorkspaceMetricResponseSchema>

export const WorkspaceMetricRequestSchema = Type.Object(
  {
    project_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
    name: Type.Optional(Type.String()),
    interval_start: Type.String({ format: 'date-time' }),
    interval_end: Type.String({ format: 'date-time' }),
    start_before_end: Type.Optional(Type.Boolean()),
  },
  { ref: 'WorkspaceMetricRequest' },
)

export type WorkspaceMetricRequest = Static<typeof WorkspaceMetricRequestSchema>

export const WorkspaceConfigurationSchema = Type.Object(
  {
    timeout_to_mark_thread_as_inactive: Type.Optional(
      Type.String({
        description:
          'Duration in ISO-8601 format (e.g., PT30M for 30 minutes, PT2H for 2 hours, P1D for 1 day). Minimum precision supported is seconds, please use a duration with seconds precision or higher. Also, the max duration allowed is 7 days.',
      }),
    ),
    truncation_on_tables: Type.Optional(
      Type.Boolean({
        description:
          'Enable or disable data truncation in table views. When disabled, the frontend will limit pagination to prevent performance issues. Default: true (truncation enabled).',
        examples: [true],
      }),
    ),
    color_map: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
        }),
        {
          description:
            'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
        },
      ),
    ),
  },
  { ref: 'WorkspaceConfiguration' },
)

export type WorkspaceConfiguration = Static<typeof WorkspaceConfigurationSchema>

export const BreakdownConfigSchema = Type.Object(
  {
    field: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('tags'),
          Type.Literal('metadata'),
          Type.Literal('name'),
          Type.Literal('error_info'),
          Type.Literal('error_type'),
          Type.Literal('model'),
          Type.Literal('provider'),
          Type.Literal('type'),
          Type.Literal('guardrail_name'),
        ],
        {
          description:
            'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
        },
      ),
    ),
    metadata_key: Type.Optional(Type.String()),
    sub_metric: Type.Optional(Type.String()),
  },
  { ref: 'BreakdownConfig' },
)

export type BreakdownConfig = Static<typeof BreakdownConfigSchema>

export const WorkspaceSpanMetricRequestSchema = Type.Object(
  {
    project_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
    metric_type: Type.Optional(
      Type.Union([
        Type.Literal('FEEDBACK_SCORES'),
        Type.Literal('TRACE_COUNT'),
        Type.Literal('TOKEN_USAGE'),
        Type.Literal('DURATION'),
        Type.Literal('COST'),
        Type.Literal('GUARDRAILS_FAILED_COUNT'),
        Type.Literal('THREAD_COUNT'),
        Type.Literal('THREAD_DURATION'),
        Type.Literal('THREAD_FEEDBACK_SCORES'),
        Type.Literal('SPAN_FEEDBACK_SCORES'),
        Type.Literal('SPAN_COUNT'),
        Type.Literal('SPAN_DURATION'),
        Type.Literal('SPAN_TOKEN_USAGE'),
        Type.Literal('TRACE_AVERAGE_DURATION'),
        Type.Literal('TRACE_ERROR_RATE'),
        Type.Literal('SPAN_AVERAGE_DURATION'),
        Type.Literal('SPAN_COST'),
        Type.Literal('SPAN_ERROR_RATE'),
        Type.Literal('THREAD_AVERAGE_DURATION'),
        Type.Literal('THREAD_COST'),
      ]),
    ),
    interval: Type.Optional(
      Type.Union([
        Type.Literal('HOURLY'),
        Type.Literal('DAILY'),
        Type.Literal('WEEKLY'),
        Type.Literal('TOTAL'),
      ]),
    ),
    breakdown: Type.Optional(BreakdownConfigSchema),
    filters: Type.Optional(Type.Array(SpanFilterSchema)),
    interval_start: Type.String({ format: 'date-time' }),
    interval_end: Type.Optional(Type.String({ format: 'date-time' })),
    start_before_end: Type.Optional(Type.Boolean()),
  },
  { ref: 'WorkspaceSpanMetricRequest' },
)

export type WorkspaceSpanMetricRequest = Static<typeof WorkspaceSpanMetricRequestSchema>

export const WorkspaceTokenUsageNamesRequestSchema = Type.Object(
  {
    project_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
  },
  { ref: 'WorkspaceTokenUsageNamesRequest' },
)

export type WorkspaceTokenUsageNamesRequest = Static<typeof WorkspaceTokenUsageNamesRequestSchema>

export const WorkspaceMetricsSummaryResponseSchema = Type.Object(
  { results: Type.Optional(Type.Array(ResultSchema)) },
  { ref: 'WorkspaceMetricsSummaryResponse' },
)

export type WorkspaceMetricsSummaryResponse = Static<typeof WorkspaceMetricsSummaryResponseSchema>
