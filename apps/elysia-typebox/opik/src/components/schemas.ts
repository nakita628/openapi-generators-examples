import { t } from 'elysia'

export const ConsentResponseSchema = t.Object({ redirect_to: t.Optional(t.String()) })

export const ConsentRequestSchema = t.Object({
  client_id: t.String({ minLength: 1 }),
  redirect_uri: t.String({ minLength: 1 }),
  code_challenge: t.String({ minLength: 1 }),
  code_challenge_method: t.String({ pattern: 'S256', minLength: 1 }),
  resource: t.String({ minLength: 1 }),
  state: t.Optional(t.String()),
  workspace_id: t.Optional(t.String()),
  workspace_name: t.Optional(t.String()),
  csrf: t.Optional(t.String()),
})

export const WorkspaceInfoSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  is_default: t.Optional(t.Boolean()),
})

export const AuthorizeContextSchema = t.Object({
  client_name: t.Optional(t.String()),
  client_logo_uri: t.Optional(t.String()),
  workspaces: t.Optional(t.Array(WorkspaceInfoSchema)),
  csrf_token: t.Optional(t.String()),
})

export const AuthorizationServerMetadataSchema = t.Object({
  issuer: t.Optional(t.String()),
  authorization_endpoint: t.Optional(t.String()),
  token_endpoint: t.Optional(t.String()),
  revocation_endpoint: t.Optional(t.String()),
  registration_endpoint: t.Optional(t.String()),
  response_types_supported: t.Optional(t.Array(t.String())),
  grant_types_supported: t.Optional(t.Array(t.String())),
  code_challenge_methods_supported: t.Optional(t.Array(t.String())),
  token_endpoint_auth_methods_supported: t.Optional(t.Array(t.String())),
})

export const ClientRegistrationResponseSchema = t.Object({
  client_id: t.Optional(t.String()),
  client_id_issued_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  client_name: t.Optional(t.String()),
  logo_uri: t.Optional(t.String()),
  software_id: t.Optional(t.String()),
  software_version: t.Optional(t.String()),
  client_uri: t.Optional(t.String()),
  redirect_uris: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  token_endpoint_auth_method: t.Optional(t.String()),
  grant_types: t.Optional(t.Array(t.String())),
  response_types: t.Optional(t.Array(t.String())),
})

export const ClientRegistrationRequestSchema = t.Object({
  client_name: t.String({ minLength: 0, maxLength: 255 }),
  redirect_uris: t.Array(t.String({ minLength: 0, maxLength: 2048 }), {
    minItems: 0,
    maxItems: 10,
    uniqueItems: true,
  }),
  logo_uri: t.Optional(t.String()),
  software_id: t.Optional(t.String()),
  software_version: t.Optional(t.String()),
  client_uri: t.Optional(t.String()),
})

export const TokenResponseSchema = t.Object({
  access_token: t.Optional(t.String()),
  refresh_token: t.Optional(t.String()),
  token_type: t.Optional(t.String()),
  expires_in: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  workspace_id: t.Optional(t.String()),
  workspace_name: t.Optional(t.String()),
})

export const OAuthErrorSchema = t.Object({
  error: t.Optional(t.String()),
  error_description: t.Optional(t.String()),
})

export const ValidatedTokenSchema = t.Object({
  user_name: t.Optional(t.String()),
  workspace_id: t.Optional(t.String()),
  workspace_name: t.Optional(t.String()),
  resource: t.Optional(t.String()),
  expires_at: t.Optional(t.Date()),
})

export const ResponseSchema = t.Object({
  enrolled: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  cleared: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  unknown_project_ids: t.Optional(
    t.Array(t.String({ format: 'uuid', description: 'Ids that match no project' }), {
      uniqueItems: true,
      description: 'Ids that match no project',
    }),
  ),
  already_run_project_ids: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        description: 'Ids whose automatic run already happened, so enrolling has no effect',
      }),
      {
        uniqueItems: true,
        description: 'Ids whose automatic run already happened, so enrolling has no effect',
      },
    ),
  ),
  reset_project_ids: t.Optional(
    t.Array(
      t.String({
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
})

export const RequestSchema = t.Object({
  enrolled: t.Boolean({
    description: 'True enrols the given projects, false clears their enrolment',
  }),
  project_ids: t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 500 }),
})

export const JsonNodeSchema = t.Object({})

export const AnalyticsQueryResponseSchema = t.Object({
  results: t.Optional(t.Array(JsonNodeSchema)),
})

export const ErrorMessageSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  message: t.Optional(t.String()),
  details: t.Optional(t.String()),
})

export const AnalyticsQueryRequestSchema = t.Object({
  query: t.String({
    minLength: 1,
    description:
      'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
  }),
})

export const ScopedAnalyticsQueryRequestSchema = t.Object({
  query: t.String({
    minLength: 0,
    maxLength: 65536,
    description:
      'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
  }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Restrict query to this project. Omit to query the whole workspace.',
    }),
  ),
})

export const DashboardSavedQuerySchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project the query is bounded to. Omit for every project in the workspace.',
    }),
  ),
  sql: t.String({ minLength: 0, maxLength: 65536 }),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const WorkspaceProjectNameSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
})

export const UsageProjectsResponseSchema = t.Object({
  projects: t.Optional(t.Array(WorkspaceProjectNameSchema)),
})

export const UsageProjectsRequestSchema = t.Object({
  workspace_ids: t.Array(t.String({ minLength: 1 }), {
    minItems: 1,
    maxItems: 1000,
    uniqueItems: true,
  }),
  project_ids: t.Optional(
    t.Array(t.String({ format: 'uuid' }), { minItems: 0, maxItems: 100, uniqueItems: true }),
  ),
  name: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
  limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000 })),
})

export const BiInformationSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  user: t.Optional(t.String()),
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const BiInformationResponseSchema = t.Object({
  bi_information: t.Optional(t.Array(BiInformationSchema)),
})

export const WorkspaceProjectUserCountSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  project_name: t.Optional(t.String()),
  user: t.Optional(t.String()),
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const UsageByWorkspaceProjectUserResponseSchema = t.Object({
  breakdown: t.Optional(t.Array(WorkspaceProjectUserCountSchema)),
})

export const WorkspaceSpansCountSchema = t.Object({
  workspace: t.Optional(t.String()),
  span_count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const SpansCountResponseSchema = t.Object({
  workspaces_spans_count: t.Optional(t.Array(WorkspaceSpansCountSchema)),
})

export const WorkspaceTraceCountSchema = t.Object({
  workspace: t.Optional(t.String()),
  trace_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const TraceCountResponseSchema = t.Object({
  workspaces_traces_count: t.Optional(t.Array(WorkspaceTraceCountSchema)),
})

export const ErrorMessageWriteSchema = t.Object({ errors: t.Optional(t.Array(t.String())) })

export const AgentConfigValueWriteSchema = t.Object({
  key: t.String({ minLength: 0, maxLength: 255 }),
  value: t.Optional(t.String()),
  type: t.UnionEnum(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit'], {
    default: undefined,
  }),
  description: t.Optional(t.String()),
})

export const AgentBlueprintWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  type: t.UnionEnum(['blueprint', 'mask'], { default: undefined }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  values: t.Array(AgentConfigValueWriteSchema, { minItems: 1, maxItems: 250 }),
})

export const AgentConfigCreateWriteSchema = t.Object({
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Either project_id or project_name must be provided',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'Project name. Either project_id or project_name must be provided',
    }),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Agent config ID. Generated automatically if not provided',
    }),
  ),
  blueprint: AgentBlueprintWriteSchema,
})

export const AgentConfigEnvSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  env_name: t.String({ minLength: 0, maxLength: 50 }),
  blueprint_id: t.String({ format: 'uuid' }),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  ended_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const AgentConfigEnvUpdateSchema = t.Object({
  project_id: t.String({ format: 'uuid' }),
  envs: t.Array(AgentConfigEnvSchema, { minItems: 1, maxItems: 100 }),
})

export const AgentConfigValuePublicSchema = t.Object({
  key: t.String({ minLength: 0, maxLength: 255 }),
  value: t.Optional(t.String()),
  type: t.UnionEnum(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit'], {
    default: undefined,
  }),
  description: t.Optional(t.String()),
})

export const AgentBlueprintPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.UnionEnum(['blueprint', 'mask'], { default: undefined }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  envs: t.ReadonlyOptional(t.Array(t.String({ readOnly: true }), { readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  values: t.Array(AgentConfigValuePublicSchema, { minItems: 1, maxItems: 250 }),
})

export const ErrorMessagePublicSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  message: t.Optional(t.String()),
  details: t.Optional(t.String()),
})

export const AgentConfigValueHistorySchema = t.Object({
  key: t.String({ minLength: 0, maxLength: 255 }),
  value: t.Optional(t.String()),
  type: t.UnionEnum(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit'], {
    default: undefined,
  }),
  description: t.Optional(t.String()),
})

export const AgentBlueprintHistorySchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.UnionEnum(['blueprint', 'mask'], { default: undefined }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  envs: t.ReadonlyOptional(t.Array(t.String({ readOnly: true }), { readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  values: t.Array(AgentConfigValueHistorySchema, { minItems: 1, maxItems: 250 }),
})

export const BlueprintPageHistorySchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(AgentBlueprintHistorySchema)),
})

export const ErrorMessageHistorySchema = t.Object({ errors: t.Optional(t.Array(t.String())) })

export const AgentConfigRemoveValuesSchema = t.Object({
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Either project_id or project_name must be provided',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'Project name. Either project_id or project_name must be provided',
    }),
  ),
  keys: t.Array(t.String({ minLength: 1 }), { minItems: 0, maxItems: 250, uniqueItems: true }),
})

export const AgentConfigEnvSetByNameSchema = t.Object({ blueprint_name: t.String() })

export const AgentInsightsJobSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  status: t.ReadonlyOptional(
    t.UnionEnum(['enabled', 'disabled'], { readOnly: true, default: undefined }),
  ),
  auto_first_run_enrolled: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  auto_first_run_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_scan_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_failure_reason: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_failure_detail: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_failed_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  guidance: t.ReadonlyOptional(
    t.String({ description: 'Project guidance sent to every run; null when none', readOnly: true }),
  ),
  guidance_updated_by: t.ReadonlyOptional(
    t.String({ description: 'Who last saved the guidance', readOnly: true }),
  ),
  guidance_updated_at: t.ReadonlyOptional(
    t.Date({ description: 'When the guidance was last saved', readOnly: true }),
  ),
  guidance_version: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Bumped each time the guidance text changes; 0 = never saved',
      readOnly: true,
    }),
  ),
  results_guidance_version: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Guidance version the current results were produced with; null = no run since guidance existed',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AgentInsightsJobUpdateSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'New status for the job',
    default: undefined,
  }),
})

export const AgentInsightsGuidanceUpdateSchema = t.Object({
  guidance: t.String({
    minLength: 0,
    maxLength: 5000,
    description: 'Project guidance for Agent Insights runs. Empty or whitespace-only clears it',
  }),
})

export const AgentInsightsIssueSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  cause: t.Optional(t.String()),
  suggested_fix: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['open', 'resolved', 'closed'], { default: undefined })),
  severity: t.Optional(t.UnionEnum(['critical', 'high', 'medium', 'low'], { default: undefined })),
  traces_query: t.Optional(t.String()),
  total_occurrences: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'SUM(count) over the requested window',
    }),
  ),
  latest_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Occurrences on the latest report day in the window only. The issue's description/cause narrate that most recent run, so this is the count consistent with them; totalOccurrences instead sums every day in the window.",
    }),
  ),
  total: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'SUM(total_count) over the requested window',
    }),
  ),
  users_impacted: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'SUM(users_impacted) over the requested window',
    }),
  ),
  total_users: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'SUM(total_users) over the requested window',
    }),
  ),
  first_seen: t.Optional(t.Date({ description: 'MIN(report_day) in the requested window' })),
  last_seen: t.Optional(t.Date({ description: 'MAX(report_day) in the requested window' })),
  days_reported: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'COUNT(DISTINCT report_day) in the requested window',
    }),
  ),
  close_note: t.Optional(
    t.String({
      description:
        "The team's reason for closing the issue as not useful; set only while status is closed",
    }),
  ),
  status_changed_by: t.Optional(t.String({ description: 'Who last changed the status' })),
  status_changed_at: t.Optional(t.Date({ description: 'When the status was last changed' })),
  created_by: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  last_updated_by: t.Optional(t.String()),
  last_updated_at: t.Optional(t.Date()),
})

export const AgentInsightsIssuePageSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(AgentInsightsIssueSchema)),
})

export const AgentInsightsIssueDetailSchema = t.Object(
  {
    report_day: t.Optional(t.Date()),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    total_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    users_impacted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    total_users: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    metadata: t.Optional(JsonNodeSchema),
  },
  { description: 'Per-day breakdown within the requested window, ordered by report_day ascending' },
)

export const AgentInsightsIssueWithDetailsSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  cause: t.Optional(t.String()),
  suggested_fix: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['open', 'resolved', 'closed'], { default: undefined })),
  severity: t.Optional(t.UnionEnum(['critical', 'high', 'medium', 'low'], { default: undefined })),
  traces_query: t.Optional(t.String()),
  close_note: t.Optional(
    t.String({
      description:
        "The team's reason for closing the issue as not useful; set only while status is closed",
    }),
  ),
  status_changed_by: t.Optional(t.String({ description: 'Who last changed the status' })),
  status_changed_at: t.Optional(t.Date({ description: 'When the status was last changed' })),
  created_by: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  last_updated_by: t.Optional(t.String()),
  last_updated_at: t.Optional(t.Date()),
  details: t.Optional(
    t.Array(AgentInsightsIssueDetailSchema, {
      description: 'Per-day breakdown within the requested window, ordered by report_day ascending',
    }),
  ),
})

export const ReportedIssueSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 0, maxLength: 255 }),
  description: t.Optional(t.String()),
  cause: t.Optional(t.String()),
  suggested_fix: t.Optional(t.String()),
  traces_query: t.Optional(t.String()),
  severity: t.UnionEnum(['critical', 'high', 'medium', 'low'], { default: undefined }),
  count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  total_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  users_impacted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  total_users: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  metadata: t.Optional(JsonNodeSchema),
})

export const AgentInsightsReportSchema = t.Object({
  project_id: t.String({ format: 'uuid' }),
  report_day: t.Date(),
  issues: t.Array(ReportedIssueSchema),
})

export const AgentInsightsIssueUpdateSchema = t.Object({
  project_id: t.String({ format: 'uuid' }),
  status: t.UnionEnum(['open', 'resolved', 'closed'], { default: undefined }),
  close_note: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 500,
      description:
        'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
    }),
  ),
})

export const WebhookSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  url: t.String({ minLength: 1 }),
  secret_token: t.Optional(t.String({ minLength: 0, maxLength: 250 })),
  headers: t.Optional(t.Record(t.String(), t.String())),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AlertTriggerConfigSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  alert_trigger_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  type: t.UnionEnum(
    [
      'scope:project',
      'threshold:feedback_score',
      'threshold:cost',
      'threshold:latency',
      'threshold:errors',
      'filter:guardrail_type',
    ],
    { default: undefined },
  ),
  config_value: t.Optional(t.Record(t.String(), t.String())),
  group_index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
    }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AlertTriggerSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  alert_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  event_type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  trigger_configs: t.Optional(t.Array(AlertTriggerConfigSchema)),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AlertSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  enabled: t.Optional(t.Boolean()),
  alert_type: t.Optional(t.UnionEnum(['general', 'slack', 'pagerduty'], { default: undefined })),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  custom_fields: t.Optional(
    t.Record(
      t.String(),
      t.String({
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
  triggers: t.Optional(t.Array(AlertTriggerSchema)),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
    }),
  ),
})

export const AlertTriggerConfigWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  type: t.UnionEnum(
    [
      'scope:project',
      'threshold:feedback_score',
      'threshold:cost',
      'threshold:latency',
      'threshold:errors',
      'filter:guardrail_type',
    ],
    { default: undefined },
  ),
  config_value: t.Optional(t.Record(t.String(), t.String())),
  group_index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
    }),
  ),
})

export const AlertTriggerWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  event_type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  trigger_configs: t.Optional(t.Array(AlertTriggerConfigWriteSchema)),
})

export const WebhookWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  url: t.String({ minLength: 1 }),
  secret_token: t.Optional(t.String({ minLength: 0, maxLength: 250 })),
  headers: t.Optional(t.Record(t.String(), t.String())),
})

export const AlertWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  enabled: t.Optional(t.Boolean()),
  alert_type: t.Optional(t.UnionEnum(['general', 'slack', 'pagerduty'], { default: undefined })),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  custom_fields: t.Optional(
    t.Record(
      t.String(),
      t.String({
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
  triggers: t.Optional(t.Array(AlertTriggerWriteSchema)),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
    }),
  ),
})

export const BatchDeleteSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
})

export const WebhookPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  url: t.String({ minLength: 1 }),
  secret_token: t.Optional(t.String({ minLength: 0, maxLength: 250 })),
  headers: t.Optional(t.Record(t.String(), t.String())),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AlertTriggerConfigPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  alert_trigger_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  type: t.UnionEnum(
    [
      'scope:project',
      'threshold:feedback_score',
      'threshold:cost',
      'threshold:latency',
      'threshold:errors',
      'filter:guardrail_type',
    ],
    { default: undefined },
  ),
  config_value: t.Optional(t.Record(t.String(), t.String())),
  group_index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
    }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AlertTriggerPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  alert_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  event_type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  trigger_configs: t.Optional(t.Array(AlertTriggerConfigPublicSchema)),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AlertPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  enabled: t.Optional(t.Boolean()),
  alert_type: t.Optional(t.UnionEnum(['general', 'slack', 'pagerduty'], { default: undefined })),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  custom_fields: t.Optional(
    t.Record(
      t.String(),
      t.String({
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
  triggers: t.Optional(t.Array(AlertTriggerPublicSchema)),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
    }),
  ),
})

export const AlertPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(AlertPublicSchema)),
  sortable_by: t.Optional(t.Array(t.String())),
})

export const WebhookExamplesSchema = t.Object({
  response_examples: t.Optional(t.Record(t.String(), t.Object({}))),
})

export const WebhookTestResultSchema = t.Object({
  status: t.Optional(t.UnionEnum(['success', 'failure'], { default: undefined })),
  status_code: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  request_body: t.Optional(t.String()),
  error_message: t.Optional(t.String()),
})

export const AnnotationQueueItemIdsSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
})

export const AutomationFilterSchema = t.Object(
  {
    field: t.String({
      minLength: 1,
      description:
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    }),
    operator: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    key: t.Optional(t.String()),
    value: t.Optional(t.String()),
  },
  {
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  },
)

export const AnnotationQueueAutomationSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  filter_groups: t.Optional(
    t.Array(
      t.Array(AutomationFilterSchema, {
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
  max_items_in_queue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clear_max_items_in_queue: t.Optional(
    t.Boolean({
      description: 'When true, removes the item ceiling so automation adds without bound',
    }),
  ),
})

export const AnnotationQueueAnnotatorViewSchema = t.Object({
  html: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 200000,
      description:
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    }),
  ),
  kit_version: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 1,
      description: 'Version of the view kit the html was written for',
    }),
  ),
  summary: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1000,
      description: 'What annotators see in the view, in one or two sentences',
    }),
  ),
})

export const AnnotationQueueReviewerSchema = t.Object(
  {
    username: t.Optional(t.String()),
    status: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { readOnly: true },
)

export const FeedbackScoreAverageSchema = t.Object({
  name: t.String({ minLength: 1 }),
  value: t.Number(),
})

export const AnnotationQueueSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    project_id: t.String({ format: 'uuid' }),
    project_name: t.ReadonlyOptional(t.String({ readOnly: true })),
    name: t.String({ minLength: 1 }),
    description: t.Optional(t.String()),
    instructions: t.Optional(t.String()),
    scope: t.UnionEnum(['trace', 'thread'], { default: undefined }),
    comments_enabled: t.Optional(t.Boolean()),
    feedback_definition_names: t.Optional(t.Array(t.String())),
    annotators_per_item: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000 })),
    lock_timeout_seconds: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 3600 })),
    automation: t.Optional(AnnotationQueueAutomationSchema),
    annotator_view: t.Optional(AnnotationQueueAnnotatorViewSchema),
    reviewers: t.ReadonlyOptional(t.Array(AnnotationQueueReviewerSchema, { readOnly: true })),
    feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScoreAverageSchema, { readOnly: true })),
    items_count: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { description: 'List of annotation queues to create' },
)

export const AnnotationQueueAnnotatorViewWriteSchema = t.Object({
  html: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 200000,
      description:
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    }),
  ),
  kit_version: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 1,
      description: 'Version of the view kit the html was written for',
    }),
  ),
  summary: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1000,
      description: 'What annotators see in the view, in one or two sentences',
    }),
  ),
})

export const AutomationFilterWriteSchema = t.Object(
  {
    field: t.String({
      minLength: 1,
      description:
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    }),
    operator: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    key: t.Optional(t.String()),
    value: t.Optional(t.String()),
  },
  {
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  },
)

export const AnnotationQueueAutomationWriteSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  filter_groups: t.Optional(
    t.Array(
      t.Array(AutomationFilterWriteSchema, {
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
  max_items_in_queue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clear_max_items_in_queue: t.Optional(
    t.Boolean({
      description: 'When true, removes the item ceiling so automation adds without bound',
    }),
  ),
})

export const AnnotationQueueWriteSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    project_id: t.String({ format: 'uuid' }),
    name: t.String({ minLength: 1 }),
    description: t.Optional(t.String()),
    instructions: t.Optional(t.String()),
    scope: t.UnionEnum(['trace', 'thread'], { default: undefined }),
    comments_enabled: t.Optional(t.Boolean()),
    feedback_definition_names: t.Optional(t.Array(t.String())),
    annotators_per_item: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000 })),
    lock_timeout_seconds: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 3600 })),
    automation: t.Optional(AnnotationQueueAutomationWriteSchema),
    annotator_view: t.Optional(AnnotationQueueAnnotatorViewWriteSchema),
  },
  { description: 'List of annotation queues to create' },
)

export const AnnotationQueueBatchSchema = t.Object(
  {
    annotation_queues: t.Array(AnnotationQueueSchema, {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
      description: 'List of annotation queues to create',
    }),
  },
  { description: 'Batch of annotation queues to create' },
)

export const AnnotationQueueBatchWriteSchema = t.Object(
  {
    annotation_queues: t.Array(AnnotationQueueWriteSchema, {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
      description: 'List of annotation queues to create',
    }),
  },
  { description: 'Batch of annotation queues to create' },
)

export const AnnotationQueueAnnotatorViewPublicSchema = t.Object({
  html: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 200000,
      description:
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
    }),
  ),
  kit_version: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 1,
      description: 'Version of the view kit the html was written for',
    }),
  ),
  summary: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1000,
      description: 'What annotators see in the view, in one or two sentences',
    }),
  ),
})

export const AutomationFilterPublicSchema = t.Object(
  {
    field: t.String({
      minLength: 1,
      description:
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
    }),
    operator: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    key: t.Optional(t.String()),
    value: t.Optional(t.String()),
  },
  {
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  },
)

export const AnnotationQueueAutomationPublicSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  filter_groups: t.Optional(
    t.Array(
      t.Array(AutomationFilterPublicSchema, {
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
  max_items_in_queue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const AnnotationQueueReviewerPublicSchema = t.Object(
  {
    username: t.Optional(t.String()),
    status: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { readOnly: true },
)

export const FeedbackScoreAveragePublicSchema = t.Object(
  { name: t.String({ minLength: 1 }), value: t.Number() },
  { readOnly: true },
)

export const AnnotationQueuePublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  project_id: t.String({ format: 'uuid' }),
  project_name: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.String({ minLength: 1 }),
  description: t.Optional(t.String()),
  instructions: t.Optional(t.String()),
  scope: t.UnionEnum(['trace', 'thread'], { default: undefined }),
  comments_enabled: t.Optional(t.Boolean()),
  feedback_definition_names: t.Optional(t.Array(t.String())),
  annotators_per_item: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000 })),
  lock_timeout_seconds: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 3600 })),
  automation: t.Optional(AnnotationQueueAutomationPublicSchema),
  annotator_view: t.Optional(AnnotationQueueAnnotatorViewPublicSchema),
  reviewers: t.ReadonlyOptional(t.Array(AnnotationQueueReviewerPublicSchema, { readOnly: true })),
  feedback_scores: t.ReadonlyOptional(
    t.Array(FeedbackScoreAveragePublicSchema, { readOnly: true }),
  ),
  items_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AnnotationQueuePagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(AnnotationQueuePublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const ItemLockInfoSchema = t.Object({
  active_locks: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  locked_by: t.Optional(t.Array(t.String())),
})

export const LocksResponseSchema = t.Object({
  locks: t.Optional(t.Record(t.String(), ItemLockInfoSchema)),
})

export const LockResponseSchema = t.Object({
  acquired: t.Optional(t.Boolean()),
  item_id: t.Optional(t.String({ format: 'uuid' })),
  locked_by: t.Optional(t.String()),
  expires_at: t.Optional(t.Date()),
})

export const AnnotationQueueItemPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  source: t.Optional(t.UnionEnum(['manual', 'automated'], { default: undefined })),
})

export const AnnotationQueueItemsPublicSchema = t.Object({
  content: t.Optional(t.Array(AnnotationQueueItemPublicSchema)),
})

export const AnnotationQueueItemIdsPublicSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
})

export const AnnotationQueueUpdateSchema = t.Object({
  name: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  description: t.Optional(t.String()),
  instructions: t.Optional(t.String()),
  comments_enabled: t.Optional(t.Boolean()),
  feedback_definition_names: t.Optional(t.Array(t.String({ minLength: 1 }))),
  annotators_per_item: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000 })),
  lock_timeout_seconds: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 3600 })),
  automation: t.Optional(AnnotationQueueAutomationSchema),
  annotator_view: t.Optional(AnnotationQueueAnnotatorViewSchema),
})

export const AssertionResultBatchItemSchema = t.Object({
  entity_id: t.String({ format: 'uuid' }),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  status: t.UnionEnum(['passed', 'failed'], { default: undefined }),
  reason: t.Optional(t.String()),
  source: t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined }),
})

export const AssertionResultBatchSchema = t.Object({
  entity_type: t.UnionEnum(['TRACE', 'SPAN', 'THREAD'], { default: undefined }),
  assertion_results: t.Array(AssertionResultBatchItemSchema, { minItems: 1, maxItems: 1000 }),
})

export const AttachmentSchema = t.Object({
  link: t.Optional(t.String()),
  file_name: t.String(),
  file_size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mime_type: t.String(),
})

export const AttachmentPageSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(AttachmentSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const MultipartUploadPartSchema = t.Object({
  e_tag: t.String({ minLength: 1 }),
  part_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const CompleteMultipartUploadRequestSchema = t.Object({
  file_name: t.String({ minLength: 1 }),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  entity_type: t.UnionEnum(['trace', 'span'], { default: undefined }),
  entity_id: t.String({ format: 'uuid' }),
  container_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  file_size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mime_type: t.Optional(t.String()),
  upload_id: t.String({ minLength: 1 }),
  uploaded_file_parts: t.Array(MultipartUploadPartSchema, { minItems: 1 }),
})

export const DeleteAttachmentsRequestSchema = t.Object({
  file_names: t.Array(t.String(), { uniqueItems: true }),
  entity_type: t.UnionEnum(['trace', 'span'], { default: undefined }),
  entity_id: t.String({ format: 'uuid' }),
  container_id: t.String({ format: 'uuid' }),
})

export const StartMultipartUploadResponseSchema = t.Object({
  upload_id: t.String({ minLength: 1 }),
  pre_sign_urls: t.Array(t.String()),
})

export const StartMultipartUploadRequestSchema = t.Object({
  file_name: t.String({ minLength: 1 }),
  num_of_file_parts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  mime_type: t.Optional(t.String()),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  entity_type: t.UnionEnum(['trace', 'span'], { default: undefined }),
  entity_id: t.String({ format: 'uuid' }),
  container_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  path: t.String({ minLength: 1 }),
})

export const AuthDetailsHolderSchema = t.Object({})

export const WorkspaceNameHolderSchema = t.Object({ workspace_name: t.Optional(t.String()) })

export const AudioUrlSchema = t.Object({ url: t.String() })

export const ProjectReferenceSchema = t.Object(
  {
    project_id: t.String({ format: 'uuid', description: 'Project ID' }),
    project_name: t.String({ description: 'Project name' }),
  },
  { description: 'Project reference with ID and name', readOnly: true },
)

export const AutomationRuleEvaluatorSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Primary project ID (legacy field for backwards compatibility)',
    }),
  ),
  project_name: t.ReadonlyOptional(
    t.String({
      description: 'Primary project name (legacy field for backwards compatibility)',
      readOnly: true,
    }),
  ),
  projects: t.ReadonlyOptional(
    t.Array(ProjectReferenceSchema, {
      uniqueItems: true,
      description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
      readOnly: true,
    }),
  ),
  project_ids: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        description: 'Project IDs for write operations (used when creating/updating rules)',
      }),
      {
        uniqueItems: true,
        description: 'Project IDs for write operations (used when creating/updating rules)',
      },
    ),
  ),
  name: t.String({ minLength: 0, maxLength: 150 }),
  sampling_rate: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: t.Optional(t.Boolean()),
  trigger_scope: t.Optional(
    t.UnionEnum(['production', 'experiment', 'both'], {
      description:
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      default: undefined,
    }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.UnionEnum(
    [
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ],
    { default: undefined },
  ),
  action: t.UnionEnum(['evaluator', 'annotation_queue_router'], { default: undefined }),
})

export const TraceFilterSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const LlmAsJudgeModelParametersSchema = t.Object({
  name: t.String(),
  temperature: t.Optional(t.Number({ format: 'double' })),
  seed: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  custom_parameters: t.Optional(JsonNodeSchema),
  api: t.Optional(t.Literal('decisions')),
})

export const ImageUrlSchema = t.Object({ url: t.String(), detail: t.Optional(t.String()) })

export const VideoUrlSchema = t.Object({ url: t.String() })

export const LlmAsJudgeMessageContentSchema = t.Object({
  type: t.String(),
  text: t.Optional(t.String()),
  image_url: t.Optional(ImageUrlSchema),
  video_url: t.Optional(VideoUrlSchema),
  audio_url: t.Optional(AudioUrlSchema),
})

export const LlmAsJudgeMessageSchema = t.Object({
  role: t.UnionEnum(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM'], {
    default: undefined,
  }),
  content: t.Optional(t.String()),
  content_array: t.Optional(t.Array(LlmAsJudgeMessageContentSchema)),
  string_content: t.Optional(t.Boolean()),
  structured_content: t.Optional(t.Boolean()),
})

export const LlmAsJudgeOutputSchemaSchema = t.Object({
  name: t.String(),
  type: t.UnionEnum(['BOOLEAN', 'INTEGER', 'DOUBLE'], { default: undefined }),
  description: t.String(),
})

export const LlmAsJudgeCodeSchema = t.Object({
  model: LlmAsJudgeModelParametersSchema,
  messages: t.Array(LlmAsJudgeMessageSchema),
  variables: t.Record(t.String(), t.String()),
  schema: t.Array(LlmAsJudgeOutputSchemaSchema),
  max_cost_usd: t.Optional(t.Number()),
})

export const AutomationRuleEvaluatorLlmAsJudgeSchema = t.Intersect([
  AutomationRuleEvaluatorSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceFilterSchema)),
    code: t.Optional(LlmAsJudgeCodeSchema),
  }),
])

export const SpanFilterSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const SpanLlmAsJudgeCodeSchema = t.Object({
  model: LlmAsJudgeModelParametersSchema,
  messages: t.Array(LlmAsJudgeMessageSchema),
  variables: t.Record(t.String(), t.String()),
  schema: t.Array(LlmAsJudgeOutputSchemaSchema),
})

export const AutomationRuleEvaluatorSpanLlmAsJudgeSchema = t.Intersect([
  AutomationRuleEvaluatorSchema,
  t.Object({
    filters: t.Optional(t.Array(SpanFilterSchema)),
    code: t.Optional(SpanLlmAsJudgeCodeSchema),
  }),
])

export const SpanUserDefinedMetricPythonCodeSchema = t.Object({
  metric: t.String(),
  arguments: t.Record(t.String(), t.String(), { minProperties: 1 }),
})

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema = t.Intersect([
  AutomationRuleEvaluatorSchema,
  t.Object({
    filters: t.Optional(t.Array(SpanFilterSchema)),
    code: t.Optional(SpanUserDefinedMetricPythonCodeSchema),
  }),
])

export const TraceThreadFilterSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const TraceThreadLlmAsJudgeCodeSchema = t.Object({
  model: LlmAsJudgeModelParametersSchema,
  messages: t.Array(LlmAsJudgeMessageSchema),
  schema: t.Array(LlmAsJudgeOutputSchemaSchema),
  max_cost_usd: t.Optional(t.Number()),
})

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema = t.Intersect([
  AutomationRuleEvaluatorSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceThreadFilterSchema)),
    code: t.Optional(TraceThreadLlmAsJudgeCodeSchema),
  }),
])

export const TraceThreadUserDefinedMetricPythonCodeSchema = t.Object({ metric: t.String() })

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema = t.Intersect([
  AutomationRuleEvaluatorSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceThreadFilterSchema)),
    code: t.Optional(TraceThreadUserDefinedMetricPythonCodeSchema),
  }),
])

export const UserDefinedMetricPythonCodeSchema = t.Object({
  metric: t.String(),
  arguments: t.Record(t.String(), t.String(), { minProperties: 1 }),
})

export const AutomationRuleEvaluatorUserDefinedMetricPythonSchema = t.Intersect([
  AutomationRuleEvaluatorSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceFilterSchema)),
    code: t.Optional(UserDefinedMetricPythonCodeSchema),
  }),
])

export const AudioUrlWriteSchema = t.Object({ url: t.String() })

export const AutomationRuleEvaluatorWriteSchema = t.Object({
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Primary project ID (legacy field for backwards compatibility)',
    }),
  ),
  project_ids: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        description: 'Project IDs for write operations (used when creating/updating rules)',
      }),
      {
        uniqueItems: true,
        description: 'Project IDs for write operations (used when creating/updating rules)',
      },
    ),
  ),
  name: t.String({ minLength: 0, maxLength: 150 }),
  sampling_rate: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: t.Optional(t.Boolean()),
  trigger_scope: t.Optional(
    t.UnionEnum(['production', 'experiment', 'both'], {
      description:
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      default: undefined,
    }),
  ),
  type: t.UnionEnum(
    [
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ],
    { default: undefined },
  ),
  action: t.UnionEnum(['evaluator', 'annotation_queue_router'], { default: undefined }),
})

export const TraceFilterWriteSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const JsonNodeWriteSchema = t.Object({})

export const LlmAsJudgeModelParametersWriteSchema = t.Object({
  name: t.String(),
  temperature: t.Optional(t.Number({ format: 'double' })),
  seed: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  custom_parameters: t.Optional(JsonNodeWriteSchema),
  api: t.Optional(t.Literal('decisions')),
})

export const ImageUrlWriteSchema = t.Object({ url: t.String(), detail: t.Optional(t.String()) })

export const VideoUrlWriteSchema = t.Object({ url: t.String() })

export const LlmAsJudgeMessageContentWriteSchema = t.Object({
  type: t.String(),
  text: t.Optional(t.String()),
  image_url: t.Optional(ImageUrlWriteSchema),
  video_url: t.Optional(VideoUrlWriteSchema),
  audio_url: t.Optional(AudioUrlWriteSchema),
})

export const LlmAsJudgeMessageWriteSchema = t.Object({
  role: t.UnionEnum(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM'], {
    default: undefined,
  }),
  content: t.Optional(t.String()),
  content_array: t.Optional(t.Array(LlmAsJudgeMessageContentWriteSchema)),
  string_content: t.Optional(t.Boolean()),
  structured_content: t.Optional(t.Boolean()),
})

export const LlmAsJudgeOutputSchemaWriteSchema = t.Object({
  name: t.String(),
  type: t.UnionEnum(['BOOLEAN', 'INTEGER', 'DOUBLE'], { default: undefined }),
  description: t.String(),
})

export const LlmAsJudgeCodeWriteSchema = t.Object({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: t.Array(LlmAsJudgeMessageWriteSchema),
  variables: t.Record(t.String(), t.String()),
  schema: t.Array(LlmAsJudgeOutputSchemaWriteSchema),
  max_cost_usd: t.Optional(t.Number()),
})

export const AutomationRuleEvaluatorLlmAsJudgeWriteSchema = t.Intersect([
  AutomationRuleEvaluatorWriteSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceFilterWriteSchema)),
    code: t.Optional(LlmAsJudgeCodeWriteSchema),
  }),
])

export const SpanFilterWriteSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const SpanLlmAsJudgeCodeWriteSchema = t.Object({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: t.Array(LlmAsJudgeMessageWriteSchema),
  variables: t.Record(t.String(), t.String()),
  schema: t.Array(LlmAsJudgeOutputSchemaWriteSchema),
})

export const AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema = t.Intersect([
  AutomationRuleEvaluatorWriteSchema,
  t.Object({
    filters: t.Optional(t.Array(SpanFilterWriteSchema)),
    code: t.Optional(SpanLlmAsJudgeCodeWriteSchema),
  }),
])

export const SpanUserDefinedMetricPythonCodeWriteSchema = t.Object({
  metric: t.String(),
  arguments: t.Record(t.String(), t.String(), { minProperties: 1 }),
})

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema = t.Intersect([
  AutomationRuleEvaluatorWriteSchema,
  t.Object({
    filters: t.Optional(t.Array(SpanFilterWriteSchema)),
    code: t.Optional(SpanUserDefinedMetricPythonCodeWriteSchema),
  }),
])

export const TraceThreadFilterWriteSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const TraceThreadLlmAsJudgeCodeWriteSchema = t.Object({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: t.Array(LlmAsJudgeMessageWriteSchema),
  schema: t.Array(LlmAsJudgeOutputSchemaWriteSchema),
  max_cost_usd: t.Optional(t.Number()),
})

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema = t.Intersect([
  AutomationRuleEvaluatorWriteSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceThreadFilterWriteSchema)),
    code: t.Optional(TraceThreadLlmAsJudgeCodeWriteSchema),
  }),
])

export const TraceThreadUserDefinedMetricPythonCodeWriteSchema = t.Object({ metric: t.String() })

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema = t.Intersect([
  AutomationRuleEvaluatorWriteSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceThreadFilterWriteSchema)),
    code: t.Optional(TraceThreadUserDefinedMetricPythonCodeWriteSchema),
  }),
])

export const UserDefinedMetricPythonCodeWriteSchema = t.Object({
  metric: t.String(),
  arguments: t.Record(t.String(), t.String(), { minProperties: 1 }),
})

export const AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema = t.Intersect([
  AutomationRuleEvaluatorWriteSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceFilterWriteSchema)),
    code: t.Optional(UserDefinedMetricPythonCodeWriteSchema),
  }),
])

export const AudioUrlPublicSchema = t.Object({ url: t.String() })

export const ProjectReferencePublicSchema = t.Object(
  {
    project_id: t.String({ format: 'uuid', description: 'Project ID' }),
    project_name: t.String({ description: 'Project name' }),
  },
  { description: 'Project reference with ID and name', readOnly: true },
)

export const AutomationRuleEvaluatorPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Primary project ID (legacy field for backwards compatibility)',
    }),
  ),
  project_name: t.ReadonlyOptional(
    t.String({
      description: 'Primary project name (legacy field for backwards compatibility)',
      readOnly: true,
    }),
  ),
  projects: t.ReadonlyOptional(
    t.Array(ProjectReferencePublicSchema, {
      uniqueItems: true,
      description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
      readOnly: true,
    }),
  ),
  name: t.String({ minLength: 0, maxLength: 150 }),
  sampling_rate: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: t.Optional(t.Boolean()),
  trigger_scope: t.Optional(
    t.UnionEnum(['production', 'experiment', 'both'], {
      description:
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      default: undefined,
    }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.UnionEnum(
    [
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ],
    { default: undefined },
  ),
  action: t.UnionEnum(['evaluator', 'annotation_queue_router'], { default: undefined }),
})

export const TraceFilterPublicSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const JsonNodePublicSchema = t.Object({})

export const LlmAsJudgeModelParametersPublicSchema = t.Object({
  name: t.String(),
  temperature: t.Optional(t.Number({ format: 'double' })),
  seed: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  custom_parameters: t.Optional(JsonNodePublicSchema),
  api: t.Optional(t.Literal('decisions')),
})

export const ImageUrlPublicSchema = t.Object({ url: t.String(), detail: t.Optional(t.String()) })

export const VideoUrlPublicSchema = t.Object({ url: t.String() })

export const LlmAsJudgeMessageContentPublicSchema = t.Object({
  type: t.String(),
  text: t.Optional(t.String()),
  image_url: t.Optional(ImageUrlPublicSchema),
  video_url: t.Optional(VideoUrlPublicSchema),
  audio_url: t.Optional(AudioUrlPublicSchema),
})

export const LlmAsJudgeMessagePublicSchema = t.Object({
  role: t.UnionEnum(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM'], {
    default: undefined,
  }),
  content: t.Optional(t.String()),
  content_array: t.Optional(t.Array(LlmAsJudgeMessageContentPublicSchema)),
  string_content: t.Optional(t.Boolean()),
  structured_content: t.Optional(t.Boolean()),
})

export const LlmAsJudgeOutputSchemaPublicSchema = t.Object({
  name: t.String(),
  type: t.UnionEnum(['BOOLEAN', 'INTEGER', 'DOUBLE'], { default: undefined }),
  description: t.String(),
})

export const LlmAsJudgeCodePublicSchema = t.Object({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: t.Array(LlmAsJudgeMessagePublicSchema),
  variables: t.Record(t.String(), t.String()),
  schema: t.Array(LlmAsJudgeOutputSchemaPublicSchema),
  max_cost_usd: t.Optional(t.Number()),
})

export const AutomationRuleEvaluatorLlmAsJudgePublicSchema = t.Intersect([
  AutomationRuleEvaluatorPublicSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceFilterPublicSchema)),
    code: t.Optional(LlmAsJudgeCodePublicSchema),
  }),
])

export const AutomationRuleEvaluatorObjectObjectPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Primary project ID (legacy field for backwards compatibility)',
    }),
  ),
  project_name: t.ReadonlyOptional(
    t.String({
      description: 'Primary project name (legacy field for backwards compatibility)',
      readOnly: true,
    }),
  ),
  projects: t.ReadonlyOptional(
    t.Array(ProjectReferencePublicSchema, {
      uniqueItems: true,
      description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
      readOnly: true,
    }),
  ),
  name: t.String({ minLength: 0, maxLength: 150 }),
  sampling_rate: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: t.Optional(t.Boolean()),
  trigger_scope: t.Optional(
    t.UnionEnum(['production', 'experiment', 'both'], {
      description:
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      default: undefined,
    }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.UnionEnum(
    [
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ],
    { default: undefined },
  ),
  action: t.UnionEnum(['evaluator', 'annotation_queue_router'], { default: undefined }),
})

export const AutomationRuleEvaluatorPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(AutomationRuleEvaluatorObjectObjectPublicSchema)),
  sortable_by: t.Optional(t.Array(t.String())),
})

export const SpanFilterPublicSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const SpanLlmAsJudgeCodePublicSchema = t.Object({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: t.Array(LlmAsJudgeMessagePublicSchema),
  variables: t.Record(t.String(), t.String()),
  schema: t.Array(LlmAsJudgeOutputSchemaPublicSchema),
})

export const AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema = t.Intersect([
  AutomationRuleEvaluatorPublicSchema,
  t.Object({
    filters: t.Optional(t.Array(SpanFilterPublicSchema)),
    code: t.Optional(SpanLlmAsJudgeCodePublicSchema),
  }),
])

export const SpanUserDefinedMetricPythonCodePublicSchema = t.Object({
  metric: t.String(),
  arguments: t.Record(t.String(), t.String(), { minProperties: 1 }),
})

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema = t.Intersect([
  AutomationRuleEvaluatorPublicSchema,
  t.Object({
    filters: t.Optional(t.Array(SpanFilterPublicSchema)),
    code: t.Optional(SpanUserDefinedMetricPythonCodePublicSchema),
  }),
])

export const TraceThreadFilterPublicSchema = t.Object({
  field: t.Optional(t.String()),
  operator: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const TraceThreadLlmAsJudgeCodePublicSchema = t.Object({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: t.Array(LlmAsJudgeMessagePublicSchema),
  schema: t.Array(LlmAsJudgeOutputSchemaPublicSchema),
  max_cost_usd: t.Optional(t.Number()),
})

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema = t.Intersect([
  AutomationRuleEvaluatorPublicSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceThreadFilterPublicSchema)),
    code: t.Optional(TraceThreadLlmAsJudgeCodePublicSchema),
  }),
])

export const TraceThreadUserDefinedMetricPythonCodePublicSchema = t.Object({ metric: t.String() })

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema = t.Intersect([
  AutomationRuleEvaluatorPublicSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceThreadFilterPublicSchema)),
    code: t.Optional(TraceThreadUserDefinedMetricPythonCodePublicSchema),
  }),
])

export const UserDefinedMetricPythonCodePublicSchema = t.Object({
  metric: t.String(),
  arguments: t.Record(t.String(), t.String(), { minProperties: 1 }),
})

export const AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema = t.Intersect([
  AutomationRuleEvaluatorPublicSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceFilterPublicSchema)),
    code: t.Optional(UserDefinedMetricPythonCodePublicSchema),
  }),
])

export const LogItemSchema = t.Object({
  timestamp: t.ReadonlyOptional(t.Date({ readOnly: true })),
  rule_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  level: t.ReadonlyOptional(
    t.UnionEnum(['INFO', 'WARN', 'ERROR', 'DEBUG', 'TRACE'], {
      readOnly: true,
      default: undefined,
    }),
  ),
  message: t.ReadonlyOptional(t.String({ readOnly: true })),
  markers: t.ReadonlyOptional(
    t.Record(t.String(), t.String({ readOnly: true }), { readOnly: true }),
  ),
})

export const LogPageSchema = t.Object({
  content: t.Optional(t.Array(LogItemSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const OnlineScoringStatusSchema = t.Object({
  rule_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  suite_assertion: t.ReadonlyOptional(
    t.Boolean({
      description: "Set for a test suite's assertion judge, whose rule id is not stable",
      readOnly: true,
    }),
  ),
  state: t.ReadonlyOptional(
    t.UnionEnum(['retrying', 'failed', 'skipped'], { readOnly: true, default: undefined }),
  ),
  reason: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { readOnly: true, default: undefined },
    ),
  ),
  attempt: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The failed delivery while retrying; 0 otherwise',
      readOnly: true,
    }),
  ),
  max_attempts: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Deliveries before giving up while retrying; 0 otherwise',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const OnlineScoringStatusListSchema = t.Object({
  content: t.Optional(t.Array(OnlineScoringStatusSchema)),
})

export const AutomationRuleEvaluatorUpdateSchema = t.Object({
  name: t.String({ minLength: 0, maxLength: 150 }),
  sampling_rate: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description:
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
    }),
  ),
  enabled: t.Optional(t.Boolean()),
  trigger_scope: t.Optional(
    t.UnionEnum(['production', 'experiment', 'both'], { default: undefined }),
  ),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Primary project ID (legacy field, maintained for backwards compatibility)',
    }),
  ),
  project_ids: t.Optional(
    t.Array(
      t.String({
        format: 'uuid',
        description: 'Multiple project IDs (new field for multi-project support)',
      }),
      {
        uniqueItems: true,
        description: 'Multiple project IDs (new field for multi-project support)',
      },
    ),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        'llm_as_judge',
        'user_defined_metric_python',
        'trace_thread_llm_as_judge',
        'trace_thread_user_defined_metric_python',
        'span_llm_as_judge',
        'span_user_defined_metric_python',
      ],
      { default: undefined },
    ),
  ),
  action: t.UnionEnum(['evaluator', 'annotation_queue_router'], { default: undefined }),
})

export const AutomationRuleEvaluatorUpdateLlmAsJudgeSchema = t.Intersect([
  AutomationRuleEvaluatorUpdateSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceFilterSchema)),
    code: t.Optional(LlmAsJudgeCodeSchema),
  }),
])

export const AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema = t.Intersect([
  AutomationRuleEvaluatorUpdateSchema,
  t.Object({
    filters: t.Optional(t.Array(SpanFilterSchema)),
    code: t.Optional(SpanLlmAsJudgeCodeSchema),
  }),
])

export const AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema = t.Intersect([
  AutomationRuleEvaluatorUpdateSchema,
  t.Object({
    filters: t.Optional(t.Array(SpanFilterSchema)),
    code: t.Optional(SpanUserDefinedMetricPythonCodeSchema),
  }),
])

export const AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema = t.Intersect([
  AutomationRuleEvaluatorUpdateSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceThreadFilterSchema)),
    code: t.Optional(TraceThreadLlmAsJudgeCodeSchema),
  }),
])

export const AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema = t.Intersect([
  AutomationRuleEvaluatorUpdateSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceThreadFilterSchema)),
    code: t.Optional(TraceThreadUserDefinedMetricPythonCodeSchema),
  }),
])

export const AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema = t.Intersect([
  AutomationRuleEvaluatorUpdateSchema,
  t.Object({
    filters: t.Optional(t.Array(TraceFilterSchema)),
    code: t.Optional(UserDefinedMetricPythonCodeSchema),
  }),
])

export const FunctionCallSchema = t.Object({
  name: t.Optional(t.String()),
  arguments: t.Optional(t.String()),
})

export const ToolCallSchema = t.Object({
  id: t.Optional(t.String()),
  index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  type: t.Optional(t.Literal('function')),
  function: t.Optional(FunctionCallSchema),
})

export const AssistantMessageSchema = t.Object({
  role: t.Optional(
    t.UnionEnum(['system', 'user', 'assistant', 'tool', 'function'], { default: undefined }),
  ),
  content: t.Optional(t.String()),
  reasoningContent: t.Optional(t.String()),
  name: t.Optional(t.String()),
  toolCalls: t.Optional(t.Array(ToolCallSchema)),
  refusal: t.Optional(t.String()),
  functionCall: t.Optional(FunctionCallSchema),
})

export const DeltaSchema = t.Object({
  role: t.Optional(t.String()),
  content: t.Optional(t.String()),
  reasoningContent: t.Optional(t.String()),
  toolCalls: t.Optional(t.Array(ToolCallSchema)),
  functionCall: t.Optional(FunctionCallSchema),
})

export const LogProbSchema = t.Object({
  token: t.Optional(t.String()),
  logprob: t.Optional(t.Number({ format: 'double' })),
  bytes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
})

export const LogProbsSchema = t.Object({ content: t.Optional(t.Array(LogProbSchema)) })

export const ChatCompletionChoiceSchema = t.Object({
  index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  message: t.Optional(AssistantMessageSchema),
  delta: t.Optional(DeltaSchema),
  finishReason: t.Optional(t.String()),
  logprobs: t.Optional(LogProbsSchema),
})

export const PromptTokensDetailsSchema = t.Object({
  cachedTokens: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  cacheWriteTokens: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const CompletionTokensDetailsSchema = t.Object({
  reasoningTokens: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const UsageSchema = t.Object({
  totalTokens: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  promptTokens: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  promptTokensDetails: t.Optional(PromptTokensDetailsSchema),
  completionTokens: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  completionTokensDetails: t.Optional(CompletionTokensDetailsSchema),
})

export const ChatCompletionResponseSchema = t.Object({
  id: t.Optional(t.String()),
  created: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  model: t.Optional(t.String()),
  choices: t.Optional(t.Array(ChatCompletionChoiceSchema)),
  usage: t.Optional(UsageSchema),
  systemFingerprint: t.Optional(t.String()),
  serviceTier: t.Optional(t.String()),
})

export const MessageSchema = t.Object({ role: t.String({ minLength: 1 }), content: JsonNodeSchema })

export const StreamOptionsSchema = t.Object({ includeUsage: t.Optional(t.Boolean()) })

export const JsonSchemaSchema = t.Object({
  name: t.Optional(t.String()),
  strict: t.Optional(t.Boolean()),
  schema: t.Optional(t.Record(t.String(), t.Object({}))),
})

export const ResponseFormatSchema = t.Object({
  type: t.Optional(t.UnionEnum(['text', 'json_object', 'json_schema'], { default: undefined })),
  jsonSchema: t.Optional(JsonSchemaSchema),
})

export const FunctionSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  strict: t.Optional(t.Boolean()),
  parameters: t.Optional(t.Record(t.String(), t.Object({}))),
})

export const ToolSchema = t.Object({
  type: t.Optional(t.Literal('function')),
  function: t.Optional(FunctionSchema),
})

export const PromptCacheOptionsSchema = t.Object({
  mode: t.Optional(t.String()),
  ttl: t.Optional(t.String()),
})

export const ChatCompletionRequestSchema = t.Object({
  model: t.Optional(t.String()),
  messages: t.Optional(t.Array(MessageSchema)),
  temperature: t.Optional(t.Number({ format: 'double' })),
  topP: t.Optional(t.Number({ format: 'double' })),
  n: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  stream: t.Optional(t.Boolean()),
  streamOptions: t.Optional(StreamOptionsSchema),
  stop: t.Optional(t.Array(t.String())),
  maxTokens: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  maxCompletionTokens: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  presencePenalty: t.Optional(t.Number({ format: 'double' })),
  frequencyPenalty: t.Optional(t.Number({ format: 'double' })),
  logitBias: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  user: t.Optional(t.String()),
  responseFormat: t.Optional(ResponseFormatSchema),
  seed: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  tools: t.Optional(t.Array(ToolSchema)),
  toolChoice: t.Optional(t.Object({})),
  parallelToolCalls: t.Optional(t.Boolean()),
  store: t.Optional(t.Boolean()),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  reasoningEffort: t.Optional(t.String()),
  serviceTier: t.Optional(t.String()),
  promptCacheKey: t.Optional(t.String()),
  promptCacheOptions: t.Optional(PromptCacheOptionsSchema),
  logprobs: t.Optional(t.Boolean()),
  topLogprobs: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  functions: t.Optional(t.Array(FunctionSchema)),
  functionCall: t.Optional(FunctionCallSchema),
})

export const DashboardPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  workspace_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 120 }),
  type: t.Optional(t.UnionEnum(['multi_project', 'experiments'], { default: undefined })),
  scope: t.ReadonlyOptional(
    t.UnionEnum(['workspace', 'insights'], { readOnly: true, default: undefined }),
  ),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
  config: JsonNodePublicSchema,
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const DashboardWriteSchema = t.Object({
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dashboard is created at workspace level.',
    }),
  ),
  name: t.String({ minLength: 1, maxLength: 120 }),
  type: t.Optional(t.UnionEnum(['multi_project', 'experiments'], { default: undefined })),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
  config: JsonNodeWriteSchema,
})

export const DashboardPagePublicSchema = t.Object({
  content: t.Optional(t.Array(DashboardPublicSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sortable_by: t.Optional(t.Array(t.String())),
})

export const DashboardWidgetQueryRequestSchema = t.Object({
  interval_start: t.Optional(
    t.Date({
      description:
        'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
    }),
  ),
  interval_end: t.Optional(
    t.Date({
      description:
        'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
    }),
  ),
  input: t.Optional(
    t.String({
      pattern: '^[A-Za-z_][A-Za-z0-9_]*$',
      minLength: 0,
      maxLength: 100,
      description: 'For a view widget: the name of the view input whose saved query to run.',
    }),
  ),
  version: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "For a view widget: the version of the widget's view to read the input from. Omit for the version the saved widget pins.",
    }),
  ),
})

export const DashboardUpdatePublicSchema = t.Object({
  name: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 1, maxLength: 120 }),
  ),
  type: t.Optional(t.UnionEnum(['multi_project', 'experiments'], { default: undefined })),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
  config: t.Optional(JsonNodePublicSchema),
})

export const EvaluatorItemPublicSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    type: t.UnionEnum(['llm_judge', 'code_metric'], { default: undefined }),
    config: JsonNodePublicSchema,
  },
  { description: 'Default evaluators for items in this version', readOnly: true },
)

export const ExecutionPolicyPublicSchema = t.Object(
  {
    runs_per_item: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
    pass_threshold: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  },
  { description: 'Default execution policy for items in this version', readOnly: true },
)

export const DatasetVersionPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  version_hash: t.ReadonlyOptional(t.String({ readOnly: true })),
  tags: t.ReadonlyOptional(
    t.Array(t.String({ readOnly: true }), { uniqueItems: true, readOnly: true }),
  ),
  is_latest: t.ReadonlyOptional(
    t.Boolean({
      description: 'Indicates whether this is the latest version of the dataset',
      readOnly: true,
    }),
  ),
  version_name: t.ReadonlyOptional(
    t.String({
      description: "Sequential version name formatted as 'v1', 'v2', etc.",
      readOnly: true,
    }),
  ),
  items_total: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items in this version',
      readOnly: true,
    }),
  ),
  items_added: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of items added since last version',
      readOnly: true,
    }),
  ),
  items_modified: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of items modified since last version',
      readOnly: true,
    }),
  ),
  items_deleted: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of items deleted since last version',
      readOnly: true,
    }),
  ),
  change_description: t.ReadonlyOptional(t.String({ readOnly: true })),
  metadata: t.ReadonlyOptional(
    t.Record(t.String(), t.String({ readOnly: true }), { readOnly: true }),
  ),
  evaluators: t.ReadonlyOptional(
    t.Array(EvaluatorItemPublicSchema, {
      description: 'Default evaluators for items in this version',
      readOnly: true,
    }),
  ),
  execution_policy: t.Optional(ExecutionPolicyPublicSchema),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const DatasetItemChangesPublicSchema = t.Object({})

export const DatasetItemFilterSchema = t.Object(
  {
    field: t.Optional(t.String()),
    operator: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    key: t.Optional(t.String()),
    value: t.Optional(t.String()),
  },
  {
    description:
      "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
  },
)

export const EvaluatorItemSchema = t.Object({
  name: t.String({ minLength: 1 }),
  type: t.UnionEnum(['llm_judge', 'code_metric'], { default: undefined }),
  config: JsonNodeSchema,
})

export const ExecutionPolicySchema = t.Object(
  {
    runs_per_item: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
    pass_threshold: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  },
  { readOnly: true },
)

export const DatasetItemUpdateSchema = t.Object(
  {
    input: t.Optional(
      t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', description: 'Dataset item input' }),
    ),
    expected_output: t.Optional(
      t.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        description: 'Dataset item expected output',
      }),
    ),
    metadata: t.Optional(JsonNodeSchema),
    data: t.Optional(JsonNodeSchema),
    description: t.Optional(t.String({ description: 'Dataset item description' })),
    tags: t.Optional(
      t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags',
      }),
    ),
    tags_to_add: t.Optional(
      t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags to add' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to add',
      }),
    ),
    tags_to_remove: t.Optional(
      t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags to remove' }), {
        minItems: 0,
        maxItems: 50,
        uniqueItems: true,
        description: 'Tags to remove',
      }),
    ),
    evaluators: t.Optional(t.Array(EvaluatorItemSchema, { description: 'Evaluators' })),
    execution_policy: t.Optional(ExecutionPolicySchema),
    clear_execution_policy: t.Optional(
      t.Boolean({
        description:
          'When true, clears the item-level execution policy (falls back to dataset-level)',
      }),
    ),
  },
  { description: 'Dataset item update request' },
)

export const DatasetItemBatchUpdateSchema = t.Object(
  {
    ids: t.Optional(
      t.Array(
        t.String({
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
    filters: t.Optional(t.Array(DatasetItemFilterSchema)),
    dataset_id: t.Optional(
      t.String({
        format: 'uuid',
        description: "Dataset ID. Required when using 'filters', optional when using 'ids'.",
      }),
    ),
    update: DatasetItemUpdateSchema,
    merge_tags: t.Optional(
      t.Boolean({
        description:
          "If true, merge tags with existing tags instead of replacing them. Default: false. When using 'filters', this is automatically set to true.",
      }),
    ),
  },
  { description: 'Request to batch update multiple dataset items' },
)

export const DatasetVersionSummarySchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier of the version' })),
    version_hash: t.Optional(t.String({ description: 'Hash of the version content' })),
    version_name: t.Optional(
      t.String({ description: "Sequential version name formatted as 'v1', 'v2', etc." }),
    ),
    change_description: t.Optional(
      t.String({ description: 'Description of changes in this version' }),
    ),
    tags: t.Optional(
      t.Array(t.String({ description: 'Tags associated with this version' }), {
        uniqueItems: true,
        description: 'Tags associated with this version',
      }),
    ),
  },
  { description: 'Summary of the latest dataset version', readOnly: true },
)

export const DatasetSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
    }),
  ),
  type: t.Optional(t.UnionEnum(['dataset', 'evaluation_suite'], { default: undefined })),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  experiment_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  dataset_items_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  optimization_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  most_recent_experiment_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_created_experiment_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  most_recent_optimization_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_created_optimization_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  status: t.ReadonlyOptional(
    t.UnionEnum(['unknown', 'processing', 'completed', 'failed'], {
      readOnly: true,
      default: undefined,
    }),
  ),
  latest_version: t.Optional(DatasetVersionSummarySchema),
})

export const DatasetWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
    }),
  ),
  type: t.Optional(t.UnionEnum(['dataset', 'evaluation_suite'], { default: undefined })),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
})

export const AssertionResultSchema = t.Object(
  {
    value: t.Optional(t.String()),
    passed: t.Optional(t.Boolean()),
    reason: t.Optional(t.String()),
  },
  { readOnly: true },
)

export const CommentSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  text: t.String({ minLength: 1 }),
  source_queue_id: t.Optional(t.String({ format: 'uuid' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const JsonListStringSchema = t.Union([t.Object({}), t.Array(t.Object({})), t.String()])

export const ValueEntrySchema = t.Object(
  {
    value: t.Optional(t.Number()),
    reason: t.Optional(t.String()),
    category_name: t.Optional(t.String()),
    source: t.Optional(t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined })),
    last_updated_at: t.Optional(t.Date()),
    span_type: t.Optional(t.String()),
    span_id: t.Optional(t.String()),
    source_queue_id: t.Optional(t.String()),
    author: t.Optional(t.String()),
  },
  { readOnly: true },
)

export const FeedbackScoreSchema = t.Object({
  name: t.String({ minLength: 1 }),
  category_name: t.Optional(t.String()),
  value: t.Number({ minimum: -1000000000, maximum: 1000000000 }),
  reason: t.Optional(t.String()),
  source: t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined }),
  source_queue_id: t.Optional(t.String({ format: 'uuid' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  value_by_author: t.ReadonlyOptional(t.Record(t.String(), ValueEntrySchema, { readOnly: true })),
})

export const ExperimentItemSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  experiment_id: t.String({ format: 'uuid' }),
  dataset_item_id: t.String({ format: 'uuid' }),
  trace_id: t.String({ format: 'uuid' }),
  project_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_name: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
  ),
  input: t.Optional(JsonListStringSchema),
  output: t.Optional(JsonListStringSchema),
  trace_metadata: t.Optional(JsonListStringSchema),
  feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScoreSchema, { readOnly: true })),
  comments: t.ReadonlyOptional(t.Array(CommentSchema, { readOnly: true })),
  total_estimated_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  duration: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  usage: t.ReadonlyOptional(
    t.Record(
      t.String(),
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
      { readOnly: true },
    ),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  trace_visibility_mode: t.ReadonlyOptional(
    t.UnionEnum(['default', 'hidden'], { readOnly: true, default: undefined }),
  ),
  description: t.ReadonlyOptional(t.String({ readOnly: true })),
  execution_policy: t.Optional(ExecutionPolicySchema),
  assertion_results: t.ReadonlyOptional(t.Array(AssertionResultSchema, { readOnly: true })),
  status: t.ReadonlyOptional(
    t.UnionEnum(['passed', 'failed'], { readOnly: true, default: undefined }),
  ),
  dataset_item_data: t.Optional(JsonNodeSchema),
})

export const ExperimentRunSummarySchema = t.Object(
  {
    passed_runs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    total_runs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(t.UnionEnum(['passed', 'failed'], { default: undefined })),
  },
  { readOnly: true },
)

export const DatasetItemSchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
    }),
  ),
  dataset_item_id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description:
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      readOnly: true,
    }),
  ),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  span_id: t.Optional(t.String({ format: 'uuid' })),
  source: t.UnionEnum(['manual', 'trace', 'span', 'sdk'], { default: undefined }),
  data: JsonNodeSchema,
  description: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  evaluators: t.Optional(t.Array(EvaluatorItemSchema)),
  execution_policy: t.Optional(ExecutionPolicySchema),
  experiment_items: t.ReadonlyOptional(t.Array(ExperimentItemSchema, { readOnly: true })),
  run_summaries_by_experiment: t.ReadonlyOptional(
    t.Record(t.String(), ExperimentRunSummarySchema, { readOnly: true }),
  ),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const DatasetItemBatchSchema = t.Object({
  dataset_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      description: 'If null, dataset_id must be provided',
    }),
  ),
  dataset_id: t.Optional(
    t.String({ format: 'uuid', description: 'If null, dataset_name must be provided' }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
    }),
  ),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
    }),
  ),
  items: t.Array(DatasetItemSchema, { minItems: 1, maxItems: 1000 }),
  batch_group_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
    }),
  ),
  copy_from_dataset_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
    }),
  ),
  copy_from_version_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
    }),
  ),
})

export const EvaluatorItemWriteSchema = t.Object({
  name: t.String({ minLength: 1 }),
  type: t.UnionEnum(['llm_judge', 'code_metric'], { default: undefined }),
  config: JsonNodeWriteSchema,
})

export const ExecutionPolicyWriteSchema = t.Object({
  runs_per_item: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  pass_threshold: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
})

export const DatasetItemWriteSchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
    }),
  ),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  span_id: t.Optional(t.String({ format: 'uuid' })),
  source: t.UnionEnum(['manual', 'trace', 'span', 'sdk'], { default: undefined }),
  data: JsonNodeSchema,
  description: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  evaluators: t.Optional(t.Array(EvaluatorItemWriteSchema)),
  execution_policy: t.Optional(ExecutionPolicyWriteSchema),
})

export const DatasetItemBatchWriteSchema = t.Object({
  dataset_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      description: 'If null, dataset_id must be provided',
    }),
  ),
  dataset_id: t.Optional(
    t.String({ format: 'uuid', description: 'If null, dataset_name must be provided' }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
    }),
  ),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
    }),
  ),
  items: t.Array(DatasetItemWriteSchema, { minItems: 1, maxItems: 1000 }),
  batch_group_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
    }),
  ),
  copy_from_dataset_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
    }),
  ),
  copy_from_version_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
    }),
  ),
})

export const SpanEnrichmentOptionsSchema = t.Object(
  {
    includeTags: t.Optional(t.Boolean()),
    includeFeedbackScores: t.Optional(t.Boolean()),
    includeComments: t.Optional(t.Boolean()),
    includeUsage: t.Optional(t.Boolean()),
    includeMetadata: t.Optional(t.Boolean()),
  },
  { description: 'Options for enriching span data' },
)

export const CreateDatasetItemsFromSpansRequestSchema = t.Object({
  span_ids: t.Array(
    t.String({ format: 'uuid', description: 'Set of span IDs to add to the dataset' }),
    { minItems: 1, uniqueItems: true, description: 'Set of span IDs to add to the dataset' },
  ),
  enrichment_options: SpanEnrichmentOptionsSchema,
  evaluators: t.Optional(
    t.Array(EvaluatorItemSchema, {
      description: 'Optional evaluators to apply to the created items',
    }),
  ),
  execution_policy: t.Optional(ExecutionPolicySchema),
  field_mappings: t.Optional(
    t.Record(
      t.String(),
      t.String({
        description:
          "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      }),
      {
        description:
          "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      },
    ),
  ),
})

export const TraceEnrichmentOptionsSchema = t.Object(
  {
    includeSpans: t.Optional(t.Boolean()),
    includeTags: t.Optional(t.Boolean()),
    includeFeedbackScores: t.Optional(t.Boolean()),
    includeComments: t.Optional(t.Boolean()),
    includeUsage: t.Optional(t.Boolean()),
    includeMetadata: t.Optional(t.Boolean()),
  },
  { description: 'Options for enriching trace data' },
)

export const CreateDatasetItemsFromTracesRequestSchema = t.Object({
  trace_ids: t.Array(
    t.String({ format: 'uuid', description: 'Set of trace IDs to add to the dataset' }),
    { minItems: 1, uniqueItems: true, description: 'Set of trace IDs to add to the dataset' },
  ),
  enrichment_options: TraceEnrichmentOptionsSchema,
  evaluators: t.Optional(
    t.Array(EvaluatorItemSchema, {
      description: 'Optional evaluators to apply to the created items',
    }),
  ),
  execution_policy: t.Optional(ExecutionPolicySchema),
  field_mappings: t.Optional(
    t.Record(
      t.String(),
      t.String({
        description:
          "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      }),
      {
        description:
          "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      },
    ),
  ),
})

export const DatasetIdentifierSchema = t.Object({
  dataset_name: t.String({ minLength: 1 }),
  project_name: t.Optional(t.String()),
})

export const DatasetItemsDeleteSchema = t.Object(
  {
    item_ids: t.Optional(
      t.Array(
        t.String({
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
    dataset_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Dataset ID to scope the deletion. Required when using 'filters'. Mutually exclusive with 'item_ids'.",
      }),
    ),
    filters: t.Optional(
      t.Array(DatasetItemFilterSchema, {
        description:
          "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
      }),
    ),
    batch_group_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Optional batch group ID to group multiple delete operations into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      }),
    ),
  },
  { description: 'Request to delete multiple dataset items' },
)

export const DatasetExpansionResponseSchema = t.Object({
  generated_samples: t.Optional(
    t.Array(DatasetItemSchema, { description: 'List of generated synthetic dataset items' }),
  ),
  model: t.Optional(t.String({ example: 'gpt-4', description: 'Model used for generation' })),
  total_generated: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 10,
      description: 'Total number of samples generated',
    }),
  ),
  generation_time: t.ReadonlyOptional(
    t.Date({ description: 'Generation timestamp', readOnly: true }),
  ),
})

export const DatasetExpansionSchema = t.Object({
  model: t.String({
    minLength: 1,
    example: 'gpt-4',
    description: 'The model to use for synthetic data generation',
  }),
  sample_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 200,
      example: 10,
      description: 'Number of synthetic samples to generate',
    }),
  ),
  preserve_fields: t.Optional(
    t.Array(
      t.String({
        example: '["input","expected_output"]',
        description: 'Fields to preserve patterns from original data',
      }),
      {
        example: ['input', 'expected_output'],
        description: 'Fields to preserve patterns from original data',
      },
    ),
  ),
  variation_instructions: t.Optional(
    t.String({
      example: 'Create variations that test edge cases',
      description: 'Additional instructions for data variation',
    }),
  ),
  custom_prompt: t.Optional(
    t.String({ description: 'Custom prompt to use for generation instead of auto-generated one' }),
  ),
  max_completion_tokens: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 100,
      maximum: 2147483647,
      description:
        'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
    }),
  ),
})

export const DatasetExpansionWriteSchema = t.Object({
  model: t.String({
    minLength: 1,
    example: 'gpt-4',
    description: 'The model to use for synthetic data generation',
  }),
  sample_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 200,
      example: 10,
      description: 'Number of synthetic samples to generate',
    }),
  ),
  preserve_fields: t.Optional(
    t.Array(
      t.String({
        example: '["input","expected_output"]',
        description: 'Fields to preserve patterns from original data',
      }),
      {
        example: ['input', 'expected_output'],
        description: 'Fields to preserve patterns from original data',
      },
    ),
  ),
  variation_instructions: t.Optional(
    t.String({
      example: 'Create variations that test edge cases',
      description: 'Additional instructions for data variation',
    }),
  ),
  custom_prompt: t.Optional(
    t.String({ description: 'Custom prompt to use for generation instead of auto-generated one' }),
  ),
  max_completion_tokens: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 100,
      maximum: 2147483647,
      description:
        'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
    }),
  ),
})

export const AssertionResultCompareSchema = t.Object(
  {
    value: t.Optional(t.String()),
    passed: t.Optional(t.Boolean()),
    reason: t.Optional(t.String()),
  },
  { readOnly: true },
)

export const ColumnCompareSchema = t.Object({
  name: t.Optional(t.String()),
  types: t.Optional(
    t.Array(
      t.UnionEnum(['string', 'number', 'object', 'boolean', 'array', 'null'], {
        default: undefined,
      }),
      { uniqueItems: true },
    ),
  ),
  filter_field_prefix: t.Optional(t.String()),
  filterField: t.ReadonlyOptional(
    t.String({ description: 'The field to use for filtering', readOnly: true }),
  ),
})

export const CommentCompareSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    text: t.String({ minLength: 1 }),
    source_queue_id: t.Optional(t.String({ format: 'uuid' })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { readOnly: true },
)

export const JsonNodeCompareSchema = t.Object({})

export const EvaluatorItemCompareSchema = t.Object({
  name: t.String({ minLength: 1 }),
  type: t.UnionEnum(['llm_judge', 'code_metric'], { default: undefined }),
  config: JsonNodeCompareSchema,
})

export const ExecutionPolicyCompareSchema = t.Object(
  {
    runs_per_item: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
    pass_threshold: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  },
  { readOnly: true },
)

export const JsonListStringCompareSchema = t.Union(
  [t.Object({}), t.Array(t.Object({})), t.String()],
  { readOnly: true },
)

export const ValueEntryCompareSchema = t.Object(
  {
    value: t.Optional(t.Number()),
    reason: t.Optional(t.String()),
    category_name: t.Optional(t.String()),
    source: t.Optional(t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined })),
    last_updated_at: t.Optional(t.Date()),
    span_type: t.Optional(t.String()),
    span_id: t.Optional(t.String()),
    source_queue_id: t.Optional(t.String()),
    author: t.Optional(t.String()),
  },
  { readOnly: true },
)

export const FeedbackScoreCompareSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    category_name: t.Optional(t.String()),
    value: t.Number({ minimum: -1000000000, maximum: 1000000000 }),
    reason: t.Optional(t.String()),
    source: t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined }),
    source_queue_id: t.Optional(t.String({ format: 'uuid' })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    value_by_author: t.ReadonlyOptional(
      t.Record(t.String(), ValueEntryCompareSchema, { readOnly: true }),
    ),
  },
  { readOnly: true },
)

export const ExperimentItemCompareSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    experiment_id: t.String({ format: 'uuid' }),
    dataset_item_id: t.String({ format: 'uuid' }),
    trace_id: t.String({ format: 'uuid' }),
    project_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    input: t.Optional(JsonListStringCompareSchema),
    output: t.Optional(JsonListStringCompareSchema),
    trace_metadata: t.Optional(JsonListStringCompareSchema),
    feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScoreCompareSchema, { readOnly: true })),
    comments: t.ReadonlyOptional(t.Array(CommentCompareSchema, { readOnly: true })),
    total_estimated_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
    duration: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
    usage: t.ReadonlyOptional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
        { readOnly: true },
      ),
    ),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    trace_visibility_mode: t.ReadonlyOptional(
      t.UnionEnum(['default', 'hidden'], { readOnly: true, default: undefined }),
    ),
    description: t.ReadonlyOptional(t.String({ readOnly: true })),
    execution_policy: t.Optional(ExecutionPolicyCompareSchema),
    assertion_results: t.ReadonlyOptional(
      t.Array(AssertionResultCompareSchema, { readOnly: true }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['passed', 'failed'], { readOnly: true, default: undefined }),
    ),
    dataset_item_data: t.Optional(JsonNodeSchema),
  },
  { readOnly: true },
)

export const ExperimentRunSummaryCompareSchema = t.Object(
  {
    passed_runs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    total_runs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(t.UnionEnum(['passed', 'failed'], { default: undefined })),
  },
  { readOnly: true },
)

export const DatasetItemCompareSchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
    }),
  ),
  dataset_item_id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description:
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      readOnly: true,
    }),
  ),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  span_id: t.Optional(t.String({ format: 'uuid' })),
  source: t.UnionEnum(['manual', 'trace', 'span', 'sdk'], { default: undefined }),
  data: JsonNodeSchema,
  description: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  evaluators: t.Optional(t.Array(EvaluatorItemCompareSchema)),
  execution_policy: t.Optional(ExecutionPolicyCompareSchema),
  experiment_items: t.ReadonlyOptional(t.Array(ExperimentItemCompareSchema, { readOnly: true })),
  run_summaries_by_experiment: t.ReadonlyOptional(
    t.Record(t.String(), ExperimentRunSummaryCompareSchema, { readOnly: true }),
  ),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const DatasetItemPageCompareSchema = t.Object({
  content: t.Optional(t.Array(DatasetItemCompareSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  columns: t.Optional(t.Array(ColumnCompareSchema, { uniqueItems: true })),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const DatasetVersionSummaryPublicSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier of the version' })),
    version_hash: t.Optional(t.String({ description: 'Hash of the version content' })),
    version_name: t.Optional(
      t.String({ description: "Sequential version name formatted as 'v1', 'v2', etc." }),
    ),
    change_description: t.Optional(
      t.String({ description: 'Description of changes in this version' }),
    ),
    tags: t.Optional(
      t.Array(t.String({ description: 'Tags associated with this version' }), {
        uniqueItems: true,
        description: 'Tags associated with this version',
      }),
    ),
  },
  { description: 'Summary of the latest dataset version', readOnly: true },
)

export const DatasetPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  type: t.Optional(t.UnionEnum(['dataset', 'evaluation_suite'], { default: undefined })),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  experiment_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  dataset_items_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  optimization_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  most_recent_experiment_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_created_experiment_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  most_recent_optimization_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_created_optimization_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  status: t.ReadonlyOptional(
    t.UnionEnum(['unknown', 'processing', 'completed', 'failed'], {
      readOnly: true,
      default: undefined,
    }),
  ),
  latest_version: t.Optional(DatasetVersionSummaryPublicSchema),
})

export const DatasetPagePublicSchema = t.Object({
  content: t.Optional(t.Array(DatasetPublicSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const DatasetIdentifierPublicSchema = t.Object({
  dataset_name: t.String({ minLength: 1 }),
  project_name: t.Optional(t.String()),
})

export const ProjectStatItemObjectPublicSchema = t.Object({
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['COUNT', 'PERCENTAGE', 'AVG'], { default: undefined })),
})

export const AvgValueStatPublicSchema = t.Intersect([
  ProjectStatItemObjectPublicSchema,
  t.Object({ value: t.Optional(t.Number({ format: 'double' })) }),
])

export const CountValueStatPublicSchema = t.Intersect([
  ProjectStatItemObjectPublicSchema,
  t.Object({ value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
])

export const PercentageValuesPublicSchema = t.Object({
  p50: t.Optional(t.Number()),
  p90: t.Optional(t.Number()),
  p99: t.Optional(t.Number()),
})

export const PercentageValueStatPublicSchema = t.Intersect([
  ProjectStatItemObjectPublicSchema,
  t.Object({ value: t.Optional(PercentageValuesPublicSchema) }),
])

export const ProjectStatsPublicSchema = t.Object({
  stats: t.Optional(t.Array(ProjectStatItemObjectPublicSchema)),
})

export const DatasetExportJobPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  dataset_name: t.ReadonlyOptional(t.String({ readOnly: true })),
  status: t.ReadonlyOptional(
    t.UnionEnum(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'], {
      readOnly: true,
      default: undefined,
    }),
  ),
  file_path: t.ReadonlyOptional(t.String({ readOnly: true })),
  error_message: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  expires_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  viewed_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const ExperimentItemPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  experiment_id: t.String({ format: 'uuid' }),
  dataset_item_id: t.String({ format: 'uuid' }),
  trace_id: t.String({ format: 'uuid' }),
  project_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  trace_visibility_mode: t.ReadonlyOptional(
    t.UnionEnum(['default', 'hidden'], { readOnly: true, default: undefined }),
  ),
})

export const ExperimentRunSummaryPublicSchema = t.Object(
  {
    passed_runs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    total_runs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(t.UnionEnum(['passed', 'failed'], { default: undefined })),
  },
  { readOnly: true },
)

export const DatasetItemPublicSchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
    }),
  ),
  dataset_item_id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description:
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      readOnly: true,
    }),
  ),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  span_id: t.Optional(t.String({ format: 'uuid' })),
  source: t.UnionEnum(['manual', 'trace', 'span', 'sdk'], { default: undefined }),
  data: JsonNodeSchema,
  description: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  evaluators: t.Optional(t.Array(EvaluatorItemPublicSchema)),
  execution_policy: t.Optional(ExecutionPolicyPublicSchema),
  experiment_items: t.ReadonlyOptional(t.Array(ExperimentItemPublicSchema, { readOnly: true })),
  run_summaries_by_experiment: t.ReadonlyOptional(
    t.Record(t.String(), ExperimentRunSummaryPublicSchema, { readOnly: true }),
  ),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const ColumnPublicSchema = t.Object({
  name: t.Optional(t.String()),
  types: t.Optional(
    t.Array(
      t.UnionEnum(['string', 'number', 'object', 'boolean', 'array', 'null'], {
        default: undefined,
      }),
      { uniqueItems: true },
    ),
  ),
  filter_field_prefix: t.Optional(t.String()),
  filterField: t.ReadonlyOptional(
    t.String({ description: 'The field to use for filtering', readOnly: true }),
  ),
})

export const DatasetItemPagePublicSchema = t.Object({
  content: t.Optional(t.Array(DatasetItemPublicSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  columns: t.Optional(t.Array(ColumnPublicSchema, { uniqueItems: true })),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const ColumnSchema = t.Object({
  name: t.Optional(t.String()),
  types: t.Optional(
    t.Array(
      t.UnionEnum(['string', 'number', 'object', 'boolean', 'array', 'null'], {
        default: undefined,
      }),
      { uniqueItems: true },
    ),
  ),
  filter_field_prefix: t.Optional(t.String()),
  filterField: t.ReadonlyOptional(
    t.String({ description: 'The field to use for filtering', readOnly: true }),
  ),
})

export const PageColumnsSchema = t.Object({ columns: t.Optional(t.Array(ColumnSchema)) })

export const ChunkedOutputJsonNodeSchema = t.Object({
  type: t.Optional(t.Object({ typeName: t.Optional(t.String()) })),
  closed: t.Optional(t.Boolean()),
})

export const DatasetExperimentItemStreamRequestSchema = t.Object({
  dataset_id: t.Optional(
    t.String({ format: 'uuid', description: 'Dataset ID. Set this or dataset_name' }),
  ),
  dataset_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      description: 'Dataset name. Set this or dataset_id',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      description: 'Project of the dataset, used with dataset_name',
    }),
  ),
  dataset_versions: t.Optional(
    t.Array(
      t.String({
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
  filters: t.Optional(
    t.String({
      description:
        'JSON array of dataset item filters, evaluated against the newest version of each item that the experiments reference',
    }),
  ),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2000,
      description: 'Maximum number of experiment items to return',
      default: 2000,
    }),
  ),
  last_retrieved_experiment_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional hint: experiment_id of the last experiment item received. Used only if that item was deleted, to resume from the start of its experiment instead of from the start of the stream. Requires last_retrieved_id',
    }),
  ),
  last_retrieved_id: t.Optional(
    t.String({ format: 'uuid', description: 'id of the last experiment item received' }),
  ),
  truncate: t.Optional(
    t.Boolean({
      description: 'Truncate image included in either input, output or metadata',
      default: true,
    }),
  ),
})

export const DatasetItemStreamRequestSchema = t.Object({
  dataset_name: t.String({ minLength: 1 }),
  last_retrieved_id: t.Optional(t.String({ format: 'uuid' })),
  steam_limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2000 })),
  dataset_version: t.Optional(t.String()),
  project_name: t.Optional(t.String()),
  filters: t.Optional(t.String()),
})

export const DatasetUpdateSchema = t.Object({
  name: t.String({ minLength: 1 }),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const DatasetVersionDiffStatsSchema = t.Object({
  itemsAdded: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  itemsModified: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  itemsDeleted: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  itemsUnchanged: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DatasetVersionDiffSchema = t.Object({
  from_version: t.Optional(t.String()),
  to_version: t.Optional(t.String()),
  statistics: t.Optional(DatasetVersionDiffStatsSchema),
})

export const DatasetVersionTagSchema = t.Object({ tag: t.String({ minLength: 0, maxLength: 100 }) })

export const DatasetVersionPagePublicSchema = t.Object({
  content: t.Optional(t.Array(DatasetVersionPublicSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DatasetVersionRestorePublicSchema = t.Object({
  version_ref: t.String({ minLength: 1, description: 'Version hash or tag to restore from' }),
})

export const DatasetVersionRetrieveRequestPublicSchema = t.Object({
  version_name: t.String({
    pattern: '^v\\d+$',
    minLength: 1,
    example: 'v1',
    description: "Version name in format 'vN' (e.g., 'v1', 'v373')",
  }),
})

export const DatasetVersionUpdatePublicSchema = t.Object({
  change_description: t.Optional(
    t.String({
      example: 'Updated baseline version',
      description: 'Optional description of changes in this version',
    }),
  ),
  tags_to_add: t.Optional(
    t.Array(
      t.String({
        minLength: 0,
        maxLength: 100,
        example: '["production","reviewed"]',
        description: 'Optional list of tags to add to this version',
      }),
      {
        minItems: 0,
        maxItems: 100,
        example: ['production', 'reviewed'],
        description: 'Optional list of tags to add to this version',
      },
    ),
  ),
})

export const EnvironmentSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 500 })),
  color: t.Optional(t.String({ minLength: 0, maxLength: 20 })),
  position: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const EnvironmentWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 500 })),
  color: t.Optional(t.String({ minLength: 0, maxLength: 20 })),
  position: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const EnvironmentPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 500 })),
  color: t.Optional(t.String({ minLength: 0, maxLength: 20 })),
  position: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const EnvironmentPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(EnvironmentPublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const EnvironmentUpdateSchema = t.Object({
  name: t.Optional(t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 })),
  description: t.Optional(t.String({ minLength: 0, maxLength: 500 })),
  color: t.Optional(t.String({ minLength: 0, maxLength: 20 })),
  position: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ExperimentScoreSchema = t.Object({
  name: t.String({ minLength: 1 }),
  value: t.Number(),
})

export const ExperimentUpdateSchema = t.Object({
  name: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  metadata: t.Optional(JsonNodeSchema),
  tags: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags',
    }),
  ),
  tags_to_add: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags to add' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags to add',
    }),
  ),
  tags_to_remove: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags to remove' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags to remove',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['regular', 'trial', 'mini-batch', 'mutation'], { default: undefined }),
  ),
  status: t.Optional(
    t.UnionEnum(['running', 'completed', 'cancelled', 'failed'], {
      description: 'The status of the experiment',
      default: undefined,
    }),
  ),
  experiment_scores: t.Optional(t.Array(ExperimentScoreSchema)),
})

export const ExperimentBatchUpdateSchema = t.Object(
  {
    ids: t.Array(
      t.String({ format: 'uuid', description: 'List of experiment IDs to update (max 1000)' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'List of experiment IDs to update (max 1000)',
      },
    ),
    update: ExperimentUpdateSchema,
    merge_tags: t.Optional(
      t.Boolean({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      }),
    ),
  },
  { description: 'Request to batch update multiple experiments' },
)

export const IdsHolderSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
})

export const AssertionScoreAverageSchema = t.Object(
  { name: t.String({ minLength: 1 }), value: t.Number() },
  {
    description:
      'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
    readOnly: true,
  },
)

export const PercentageValuesSchema = t.Object({
  p50: t.Optional(t.Number()),
  p90: t.Optional(t.Number()),
  p99: t.Optional(t.Number()),
})

export const PromptVersionLinkSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  commit: t.ReadonlyOptional(t.String({ readOnly: true })),
  version_number: t.ReadonlyOptional(
    t.String({
      description: 'sequential version number in the format v<N>; null for masks',
      readOnly: true,
    }),
  ),
  prompt_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  prompt_name: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const ExperimentSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  dataset_name: t.Union([t.String({ minLength: 1 }), t.Null()]),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  name: t.Optional(t.String()),
  metadata: t.Optional(JsonListStringSchema),
  tags: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100 }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['regular', 'trial', 'mini-batch', 'mutation'], { default: undefined }),
  ),
  evaluation_method: t.Optional(
    t.UnionEnum(['dataset', 'evaluation_suite'], { default: undefined }),
  ),
  optimization_id: t.Optional(t.String({ format: 'uuid' })),
  feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScoreAverageSchema, { readOnly: true })),
  comments: t.ReadonlyOptional(t.Array(CommentSchema, { readOnly: true })),
  trace_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  dataset_item_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  duration: t.Optional(PercentageValuesSchema),
  total_estimated_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  total_estimated_cost_avg: t.ReadonlyOptional(t.Number({ readOnly: true })),
  usage: t.ReadonlyOptional(
    t.Record(t.String(), t.Number({ format: 'double', readOnly: true }), { readOnly: true }),
  ),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  status: t.Optional(
    t.UnionEnum(['running', 'completed', 'cancelled', 'failed'], { default: undefined }),
  ),
  finished_at: t.ReadonlyOptional(
    t.Date({
      description:
        'When the run stopped producing items. Unset while it may still produce more, whatever its status',
      readOnly: true,
    }),
  ),
  experiment_scores: t.Optional(t.Array(ExperimentScoreSchema)),
  prompt_version: t.Optional(PromptVersionLinkSchema),
  prompt_versions: t.Optional(t.Array(PromptVersionLinkSchema)),
  dataset_version_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
    }),
  ),
  dataset_version_summary: t.Optional(DatasetVersionSummarySchema),
  pass_rate: t.ReadonlyOptional(
    t.Number({
      description: 'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
      readOnly: true,
    }),
  ),
  passed_count: t.ReadonlyOptional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Number of items that passed for test suite experiments. Null for regular experiments.',
      readOnly: true,
    }),
  ),
  total_count: t.ReadonlyOptional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Total number of items for test suite experiments. Null for regular experiments.',
      readOnly: true,
    }),
  ),
  assertion_scores: t.ReadonlyOptional(
    t.Array(AssertionScoreAverageSchema, {
      description:
        'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
      readOnly: true,
    }),
  ),
})

export const ExperimentScoreWriteSchema = t.Object({
  name: t.String({ minLength: 1 }),
  value: t.Number(),
})

export const JsonListStringWriteSchema = t.Union([t.Object({}), t.Array(t.Object({})), t.String()])

export const PromptVersionLinkWriteSchema = t.Object({ id: t.String({ format: 'uuid' }) })

export const ExperimentWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  dataset_name: t.Union([t.String({ minLength: 1 }), t.Null()]),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  name: t.Optional(t.String()),
  metadata: t.Optional(JsonListStringWriteSchema),
  tags: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100 }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['regular', 'trial', 'mini-batch', 'mutation'], { default: undefined }),
  ),
  evaluation_method: t.Optional(
    t.UnionEnum(['dataset', 'evaluation_suite'], { default: undefined }),
  ),
  optimization_id: t.Optional(t.String({ format: 'uuid' })),
  status: t.Optional(
    t.UnionEnum(['running', 'completed', 'cancelled', 'failed'], { default: undefined }),
  ),
  experiment_scores: t.Optional(t.Array(ExperimentScoreWriteSchema)),
  prompt_version: t.Optional(PromptVersionLinkWriteSchema),
  prompt_versions: t.Optional(t.Array(PromptVersionLinkWriteSchema)),
  dataset_version_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
    }),
  ),
})

export const ExperimentItemsBatchSchema = t.Object({
  experiment_items: t.Array(ExperimentItemSchema, {
    minItems: 1,
    maxItems: 1000,
    uniqueItems: true,
  }),
})

export const ExperimentItemsDeleteSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
})

export const DeleteIdsHolderSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
})

export const ExperimentInfoSchema = t.Object({
  experiment_id: t.Optional(t.String({ format: 'uuid' })),
  prompt_index: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  total_items: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ExperimentExecutionResponseSchema = t.Object({
  experiments: t.Optional(t.Array(ExperimentInfoSchema)),
  total_items: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const PromptVariantSchema = t.Object({
  model: t.String({ minLength: 1 }),
  messages: t.Array(MessageSchema, { minItems: 1 }),
  configs: t.Optional(t.Record(t.String(), JsonNodeSchema)),
  prompt_versions: t.Optional(t.Array(PromptVersionLinkSchema)),
  experiment_name: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
})

export const ExperimentExecutionRequestSchema = t.Object({
  dataset_name: t.String({ minLength: 1 }),
  dataset_version_id: t.Optional(t.String({ format: 'uuid' })),
  prompts: t.Array(PromptVariantSchema, { minItems: 1 }),
  project_name: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
  ),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  dataset_id: t.String({ format: 'uuid' }),
  version_hash: t.Optional(t.String()),
  prompt_versions: t.Optional(t.Array(PromptVersionLinkSchema)),
  selected_rule_ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  filters: t.Optional(t.String()),
})

export const AnnotationQueueReferenceSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Annotation queue ID' }),
    name: t.String({ description: 'Annotation queue name' }),
  },
  { description: 'Annotation queue reference with ID and name', readOnly: true },
)

export const CheckSchema = t.Object({
  name: t.Optional(
    t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
      default: undefined,
    }),
  ),
  result: t.Optional(t.UnionEnum(['passed', 'failed'], { default: undefined })),
})

export const ErrorInfoSchema = t.Object({
  exception_type: t.String({ minLength: 1 }),
  message: t.Optional(t.String()),
  traceback: t.String({ minLength: 1 }),
})

export const GuardrailsValidationSchema = t.Object(
  { span_id: t.Optional(t.String({ format: 'uuid' })), checks: t.Optional(t.Array(CheckSchema)) },
  { readOnly: true },
)

export const ExperimentItemReferenceSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Experiment ID' }),
    name: t.String({ description: 'Experiment name' }),
    dataset_id: t.String({ format: 'uuid', description: 'Dataset ID' }),
    dataset_item_id: t.String({ format: 'uuid', description: 'Dataset Item ID' }),
  },
  {
    description: 'Experiment reference with ID, name, dataset ID, and dataset item ID',
    readOnly: true,
  },
)

export const TraceSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  project_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.Optional(t.String()),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringSchema),
  output: t.Optional(JsonListStringSchema),
  metadata: t.Optional(JsonListStringSchema),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  error_info: t.Optional(ErrorInfoSchema),
  usage: t.ReadonlyOptional(
    t.Record(
      t.String(),
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
      { readOnly: true },
    ),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.Optional(t.Date()),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScoreSchema, { readOnly: true })),
  span_feedback_scores: t.ReadonlyOptional(
    t.Array(FeedbackScoreSchema, {
      description:
        'Aggregated feedback scores from all spans in this trace, averaged by score name',
      readOnly: true,
    }),
  ),
  comments: t.ReadonlyOptional(t.Array(CommentSchema, { readOnly: true })),
  guardrails_validations: t.ReadonlyOptional(
    t.Array(GuardrailsValidationSchema, { readOnly: true }),
  ),
  total_estimated_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  span_count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  duration: t.ReadonlyOptional(
    t.Number({
      format: 'double',
      description:
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      readOnly: true,
    }),
  ),
  ttft: t.Optional(
    t.Number({ format: 'double', description: 'Time to first token in milliseconds' }),
  ),
  thread_id: t.Optional(t.String()),
  visibility_mode: t.ReadonlyOptional(
    t.UnionEnum(['default', 'hidden'], { readOnly: true, default: undefined }),
  ),
  llm_span_count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  has_tool_spans: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  providers: t.ReadonlyOptional(
    t.Array(
      t.String({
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
  experiment: t.Optional(ExperimentItemReferenceSchema),
  annotation_queues: t.ReadonlyOptional(
    t.Array(AnnotationQueueReferenceSchema, {
      description: 'Annotation queues this trace is currently an item of',
      readOnly: true,
    }),
  ),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const SpanSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  project_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  parent_span_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringSchema),
  output: t.Optional(JsonListStringSchema),
  metadata: t.Optional(JsonListStringSchema),
  model: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  usage: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  error_info: t.Optional(ErrorInfoSchema),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.Optional(t.Date()),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScoreSchema, { readOnly: true })),
  comments: t.ReadonlyOptional(t.Array(CommentSchema, { readOnly: true })),
  total_estimated_cost: t.Optional(t.Number({ minimum: 0 })),
  total_estimated_cost_version: t.Optional(t.String()),
  duration: t.ReadonlyOptional(
    t.Number({
      format: 'double',
      description:
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      readOnly: true,
    }),
  ),
  ttft: t.Optional(
    t.Number({ format: 'double', description: 'Time to first token in milliseconds' }),
  ),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const ExperimentItemBulkRecordSchema = t.Object({
  dataset_item_id: t.String({ format: 'uuid' }),
  evaluate_task_result: t.Optional(JsonListStringSchema),
  trace: t.Optional(TraceSchema),
  spans: t.Optional(t.Array(SpanSchema, { minItems: 0, maxItems: 100 })),
  feedback_scores: t.Optional(t.Array(FeedbackScoreSchema, { minItems: 0, maxItems: 100 })),
})

export const ExperimentItemBulkUploadSchema = t.Object({
  experiment_name: t.String({ minLength: 1 }),
  dataset_name: t.String({ minLength: 1 }),
  experiment_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
    }),
  ),
  items: t.Array(ExperimentItemBulkRecordSchema, { minItems: 1, maxItems: 1000 }),
})

export const ErrorInfoExperimentItemBulkWriteViewSchema = t.Object({
  exception_type: t.String({ minLength: 1 }),
  message: t.Optional(t.String()),
  traceback: t.String({ minLength: 1 }),
})

export const JsonListStringExperimentItemBulkWriteViewSchema = t.Union([
  t.Object({}),
  t.Array(t.Object({})),
  t.String(),
])

export const TraceExperimentItemBulkWriteViewSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    project_name: t.Optional(
      t.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    name: t.Optional(t.String()),
    start_time: t.Date(),
    end_time: t.Optional(t.Date()),
    input: t.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    output: t.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    metadata: t.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
    tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    error_info: t.Optional(ErrorInfoExperimentItemBulkWriteViewSchema),
    last_updated_at: t.Optional(t.Date()),
    ttft: t.Optional(
      t.Number({ format: 'double', description: 'Time to first token in milliseconds' }),
    ),
    thread_id: t.Optional(t.String()),
    source: t.Optional(
      t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
        default: undefined,
      }),
    ),
    environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
  },
  {
    description:
      'Please provide either none, only one of evaluate_task_result or trace, but never both',
  },
)

export const SpanExperimentItemBulkWriteViewSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  parent_span_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
  output: t.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
  metadata: t.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
  model: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  usage: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  error_info: t.Optional(ErrorInfoExperimentItemBulkWriteViewSchema),
  last_updated_at: t.Optional(t.Date()),
  total_estimated_cost: t.Optional(t.Number({ minimum: 0 })),
  total_estimated_cost_version: t.Optional(t.String()),
  ttft: t.Optional(
    t.Number({ format: 'double', description: 'Time to first token in milliseconds' }),
  ),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const ValueEntryExperimentItemBulkWriteViewSchema = t.Object(
  {
    value: t.Optional(t.Number()),
    reason: t.Optional(t.String()),
    category_name: t.Optional(t.String()),
    source: t.Optional(t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined })),
    last_updated_at: t.Optional(t.Date()),
    span_type: t.Optional(t.String()),
    span_id: t.Optional(t.String()),
    source_queue_id: t.Optional(t.String()),
    author: t.Optional(t.String()),
  },
  { readOnly: true },
)

export const FeedbackScoreExperimentItemBulkWriteViewSchema = t.Object({
  name: t.String({ minLength: 1 }),
  category_name: t.Optional(t.String()),
  value: t.Number({ minimum: -1000000000, maximum: 1000000000 }),
  reason: t.Optional(t.String()),
  source: t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined }),
  source_queue_id: t.Optional(t.String({ format: 'uuid' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  value_by_author: t.ReadonlyOptional(
    t.Record(t.String(), ValueEntryExperimentItemBulkWriteViewSchema, { readOnly: true }),
  ),
})

export const ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema = t.Object({
  dataset_item_id: t.String({ format: 'uuid' }),
  evaluate_task_result: t.Optional(JsonListStringExperimentItemBulkWriteViewSchema),
  trace: t.Optional(TraceExperimentItemBulkWriteViewSchema),
  spans: t.Optional(t.Array(SpanExperimentItemBulkWriteViewSchema, { minItems: 0, maxItems: 100 })),
  feedback_scores: t.Optional(
    t.Array(FeedbackScoreExperimentItemBulkWriteViewSchema, { minItems: 0, maxItems: 100 }),
  ),
})

export const ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema = t.Object({
  experiment_name: t.String({ minLength: 1 }),
  dataset_name: t.String({ minLength: 1 }),
  experiment_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
    }),
  ),
  items: t.Array(ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema, {
    minItems: 1,
    maxItems: 1000,
  }),
})

export const AssertionScoreAveragePublicSchema = t.Object(
  { name: t.String({ minLength: 1 }), value: t.Number() },
  {
    description:
      'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
    readOnly: true,
  },
)

export const CommentPublicSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    text: t.String({ minLength: 1 }),
    source_queue_id: t.Optional(t.String({ format: 'uuid' })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { readOnly: true },
)

export const JsonListStringPublicSchema = t.Union([t.Object({}), t.Array(t.Object({})), t.String()])

export const ExperimentScorePublicSchema = t.Object({
  name: t.String({ minLength: 1 }),
  value: t.Number(),
})

export const PromptVersionLinkPublicSchema = t.Object({
  prompt_version_id: t.Optional(t.String({ format: 'uuid' })),
  commit: t.Optional(t.String()),
  prompt_id: t.Optional(t.String({ format: 'uuid' })),
  prompt_name: t.Optional(t.String()),
})

export const ExperimentPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  dataset_name: t.Union([t.String({ minLength: 1 }), t.Null()]),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  name: t.Optional(t.String()),
  metadata: t.Optional(JsonListStringPublicSchema),
  tags: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100 }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['regular', 'trial', 'mini-batch', 'mutation'], { default: undefined }),
  ),
  evaluation_method: t.Optional(
    t.UnionEnum(['dataset', 'evaluation_suite'], { default: undefined }),
  ),
  optimization_id: t.Optional(t.String({ format: 'uuid' })),
  feedback_scores: t.ReadonlyOptional(
    t.Array(FeedbackScoreAveragePublicSchema, { readOnly: true }),
  ),
  comments: t.ReadonlyOptional(t.Array(CommentPublicSchema, { readOnly: true })),
  trace_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  dataset_item_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  duration: t.Optional(PercentageValuesPublicSchema),
  total_estimated_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  total_estimated_cost_avg: t.ReadonlyOptional(t.Number({ readOnly: true })),
  usage: t.ReadonlyOptional(
    t.Record(t.String(), t.Number({ format: 'double', readOnly: true }), { readOnly: true }),
  ),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  status: t.Optional(
    t.UnionEnum(['running', 'completed', 'cancelled', 'failed'], { default: undefined }),
  ),
  finished_at: t.ReadonlyOptional(
    t.Date({
      description:
        'When the run stopped producing items. Unset while it may still produce more, whatever its status',
      readOnly: true,
    }),
  ),
  experiment_scores: t.Optional(t.Array(ExperimentScorePublicSchema)),
  prompt_version: t.Optional(PromptVersionLinkPublicSchema),
  prompt_versions: t.Optional(t.Array(PromptVersionLinkPublicSchema)),
  dataset_version_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
    }),
  ),
  dataset_version_summary: t.Optional(DatasetVersionSummaryPublicSchema),
  pass_rate: t.ReadonlyOptional(
    t.Number({
      description: 'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
      readOnly: true,
    }),
  ),
  passed_count: t.ReadonlyOptional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Number of items that passed for test suite experiments. Null for regular experiments.',
      readOnly: true,
    }),
  ),
  total_count: t.ReadonlyOptional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Total number of items for test suite experiments. Null for regular experiments.',
      readOnly: true,
    }),
  ),
  assertion_scores: t.ReadonlyOptional(
    t.Array(AssertionScoreAveragePublicSchema, {
      description:
        'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
      readOnly: true,
    }),
  ),
})

export const ExperimentPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(ExperimentPublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const ScoreNamePublicSchema = t.Object({
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const FeedbackScoreNamesPublicSchema = t.Object({
  scores: t.Optional(t.Array(ScoreNamePublicSchema)),
})

export const GroupContentSchema = t.Object({ label: t.Optional(t.String()) })

export const GroupDetailSchema = t.Object({ group_sorting: t.Optional(t.Array(t.String())) })

export const GroupDetailsSchema = t.Object({
  groups_details: t.Optional(t.Array(GroupDetailSchema)),
})

export const ExperimentGroupResponseSchema = t.Object({
  content: t.Optional(t.Record(t.String(), GroupContentSchema)),
  details: t.Optional(GroupDetailsSchema),
})

export const AggregationDataSchema = t.Object({
  experiment_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  trace_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_estimated_cost: t.Optional(t.Number()),
  total_estimated_cost_avg: t.Optional(t.Number()),
  duration: t.Optional(PercentageValuesSchema),
  feedback_scores: t.Optional(t.Array(FeedbackScoreAverageSchema)),
  experiment_scores: t.Optional(t.Array(FeedbackScoreAverageSchema)),
  pass_rate_avg: t.Optional(t.Number()),
  passed_count_sum: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_count_sum: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const GroupContentWithAggregationsSchema = t.Object({
  label: t.Optional(t.String()),
  aggregations: t.Optional(AggregationDataSchema),
})

export const ExperimentGroupAggregationsResponseSchema = t.Object({
  content: t.Optional(t.Record(t.String(), GroupContentWithAggregationsSchema)),
})

export const ExperimentItemStreamRequestSchema = t.Object({
  experiment_name: t.String({ minLength: 1 }),
  limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2000 })),
  last_retrieved_id: t.Optional(t.String({ format: 'uuid' })),
  truncate: t.Optional(
    t.Boolean({
      description: 'Truncate image included in either input, output or metadata',
      default: true,
    }),
  ),
  project_name: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
  ),
})

export const ChunkedOutputJsonNodePublicSchema = t.Object({
  type: t.Optional(t.Object({ typeName: t.Optional(t.String()) })),
  closed: t.Optional(t.Boolean()),
})

export const ExperimentStreamRequestPublicSchema = t.Object({
  name: t.String({ minLength: 1 }),
  limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2000 })),
  last_retrieved_id: t.Optional(t.String({ format: 'uuid' })),
  project_name: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
  ),
})

export const FeedbackSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ minLength: 1 }),
  description: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'This feedback definition is used to rate response quality',
      description: 'Optional description for the feedback definition',
    }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  createdBy: t.ReadonlyOptional(t.String({ readOnly: true })),
  lastUpdatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  lastUpdatedBy: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.UnionEnum(['numerical', 'categorical', 'boolean'], { default: undefined }),
})

export const BooleanFeedbackDetailSchema = t.Object({
  trueLabel: t.String({ minLength: 1, example: 'Pass', description: 'Label for true/1 value' }),
  falseLabel: t.String({ minLength: 1, example: 'Fail', description: 'Label for false/0 value' }),
})

export const BooleanFeedbackDefinitionSchema = t.Intersect([
  FeedbackSchema,
  t.Object({
    details: t.Optional(BooleanFeedbackDetailSchema),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  }),
])

export const CategoricalFeedbackDetailSchema = t.Object({
  categories: t.Record(t.String(), t.Number({ format: 'double' })),
})

export const CategoricalFeedbackDefinitionSchema = t.Intersect([
  FeedbackSchema,
  t.Object({
    details: t.Optional(CategoricalFeedbackDetailSchema),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  }),
])

export const NumericalFeedbackDetailSchema = t.Object({ max: t.Number(), min: t.Number() })

export const NumericalFeedbackDefinitionSchema = t.Intersect([
  FeedbackSchema,
  t.Object({
    details: t.Optional(NumericalFeedbackDetailSchema),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  }),
])

export const FeedbackCreateSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ minLength: 1 }),
  description: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'This feedback definition is used to rate response quality',
      description: 'Optional description for the feedback definition',
    }),
  ),
  type: t.UnionEnum(['numerical', 'categorical', 'boolean'], { default: undefined }),
})

export const BooleanFeedbackDetailCreateSchema = t.Object({
  trueLabel: t.String({ minLength: 1, example: 'Pass', description: 'Label for true/1 value' }),
  falseLabel: t.String({ minLength: 1, example: 'Fail', description: 'Label for false/0 value' }),
})

export const BooleanFeedbackDefinitionCreateSchema = t.Intersect([
  FeedbackCreateSchema,
  t.Object({ details: t.Optional(BooleanFeedbackDetailCreateSchema) }),
])

export const CategoricalFeedbackDetailCreateSchema = t.Object({
  categories: t.Record(t.String(), t.Number({ format: 'double' })),
})

export const CategoricalFeedbackDefinitionCreateSchema = t.Intersect([
  FeedbackCreateSchema,
  t.Object({ details: t.Optional(CategoricalFeedbackDetailCreateSchema) }),
])

export const NumericalFeedbackDetailCreateSchema = t.Object({ max: t.Number(), min: t.Number() })

export const NumericalFeedbackDefinitionCreateSchema = t.Intersect([
  FeedbackCreateSchema,
  t.Object({ details: t.Optional(NumericalFeedbackDetailCreateSchema) }),
])

export const FeedbackPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ minLength: 1 }),
  description: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'This feedback definition is used to rate response quality',
      description: 'Optional description for the feedback definition',
    }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  createdBy: t.ReadonlyOptional(t.String({ readOnly: true })),
  lastUpdatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  lastUpdatedBy: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.UnionEnum(['numerical', 'categorical', 'boolean'], { default: undefined }),
})

export const BooleanFeedbackDetailPublicSchema = t.Object({
  trueLabel: t.String({ minLength: 1, example: 'Pass', description: 'Label for true/1 value' }),
  falseLabel: t.String({ minLength: 1, example: 'Fail', description: 'Label for false/0 value' }),
})

export const BooleanFeedbackDefinitionPublicSchema = t.Intersect([
  FeedbackPublicSchema,
  t.Object({
    details: t.Optional(BooleanFeedbackDetailPublicSchema),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  }),
])

export const CategoricalFeedbackDetailPublicSchema = t.Object({
  categories: t.Record(t.String(), t.Number({ format: 'double' })),
})

export const CategoricalFeedbackDefinitionPublicSchema = t.Intersect([
  FeedbackPublicSchema,
  t.Object({
    details: t.Optional(CategoricalFeedbackDetailPublicSchema),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  }),
])

export const FeedbackObjectPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ minLength: 1 }),
  description: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'This feedback definition is used to rate response quality',
      description: 'Optional description for the feedback definition',
    }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  createdBy: t.ReadonlyOptional(t.String({ readOnly: true })),
  lastUpdatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  lastUpdatedBy: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.UnionEnum(['numerical', 'categorical', 'boolean'], { default: undefined }),
})

export const FeedbackDefinitionPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(FeedbackObjectPublicSchema)),
})

export const NumericalFeedbackDetailPublicSchema = t.Object({ max: t.Number(), min: t.Number() })

export const NumericalFeedbackDefinitionPublicSchema = t.Intersect([
  FeedbackPublicSchema,
  t.Object({
    details: t.Optional(NumericalFeedbackDetailPublicSchema),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  }),
])

export const FeedbackUpdateSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ minLength: 1 }),
  description: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'This feedback definition is used to rate response quality',
      description: 'Optional description for the feedback definition',
    }),
  ),
  type: t.UnionEnum(['numerical', 'categorical', 'boolean'], { default: undefined }),
})

export const BooleanFeedbackDetailUpdateSchema = t.Object({
  trueLabel: t.String({ minLength: 1, example: 'Pass', description: 'Label for true/1 value' }),
  falseLabel: t.String({ minLength: 1, example: 'Fail', description: 'Label for false/0 value' }),
})

export const BooleanFeedbackDefinitionUpdateSchema = t.Intersect([
  FeedbackUpdateSchema,
  t.Object({ details: t.Optional(BooleanFeedbackDetailUpdateSchema) }),
])

export const CategoricalFeedbackDetailUpdateSchema = t.Object({
  categories: t.Record(t.String(), t.Number({ format: 'double' })),
})

export const CategoricalFeedbackDefinitionUpdateSchema = t.Intersect([
  FeedbackUpdateSchema,
  t.Object({ details: t.Optional(CategoricalFeedbackDetailUpdateSchema) }),
])

export const NumericalFeedbackDetailUpdateSchema = t.Object({ max: t.Number(), min: t.Number() })

export const NumericalFeedbackDefinitionUpdateSchema = t.Intersect([
  FeedbackUpdateSchema,
  t.Object({ details: t.Optional(NumericalFeedbackDetailUpdateSchema) }),
])

export const GuardrailModelConfigSchema = t.Object(
  {
    version: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The shape of this config, which the server sets',
        readOnly: true,
      }),
    ),
    prompt: t.String({
      minLength: 0,
      maxLength: 10000,
      description:
        'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
    }),
  },
  {
    description:
      'A new config, replacing the current one whole; it applies from the next check, with no retrain',
  },
)

export const GuardrailTrainingRunSchema = t.Object({
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  model_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  status: t.Readonly(
    t.UnionEnum(['queued', 'running', 'completed', 'failed', 'cancelled'], {
      readOnly: true,
      default: undefined,
    }),
  ),
  status_message: t.ReadonlyOptional(
    t.String({
      description: 'Why the run ended failed or cancelled; null otherwise',
      readOnly: true,
    }),
  ),
  attempt: t.Readonly(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Which attempt of one training the run is, 1 for the first',
      readOnly: true,
    }),
  ),
  finished_at: t.ReadonlyOptional(
    t.Date({
      description:
        'When the run reached completed, failed or cancelled; null while it is in flight',
      readOnly: true,
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ readOnly: true })),
  last_updated_at: t.Readonly(t.Date({ readOnly: true })),
  last_updated_by: t.Readonly(t.String({ readOnly: true })),
})

export const GuardrailModelSchema = t.Object({
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ description: 'Unique in the workspace, ignoring case; never changes' }),
  description: t.Optional(
    t.String({
      description: 'A note for people on what the model is for; the classifier never sees it',
    }),
  ),
  config: GuardrailModelConfigSchema,
  serving_run: t.Optional(GuardrailTrainingRunSchema),
  latest_run: t.Optional(GuardrailTrainingRunSchema),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ readOnly: true })),
  last_updated_at: t.Readonly(t.Date({ readOnly: true })),
  last_updated_by: t.Readonly(t.String({ readOnly: true })),
})

export const GuardrailModelPageSchema = t.Object({
  content: t.Optional(t.Array(GuardrailModelSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sortable_by: t.Optional(t.Array(t.String())),
})

export const GuardrailTrainingRunPageSchema = t.Object({
  content: t.Optional(t.Array(GuardrailTrainingRunSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const GuardrailModelUpdateSchema = t.Object({
  description: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1000,
      description: 'A new note for people; a blank one removes the note',
    }),
  ),
  config: t.Optional(GuardrailModelConfigSchema),
})

export const GuardrailPolicyRuleSchema = t.Object(
  {
    type: t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
      default: undefined,
    }),
    config: JsonNodeSchema,
  },
  { description: 'At most one rule per type' },
)

export const GuardrailPolicySchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
    }),
  ),
  name: t.String({
    minLength: 0,
    maxLength: 255,
    description: 'The SDK names policies by name, so it is unique in the workspace, ignoring case',
  }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
  execution_scope: t.Optional(
    t.UnionEnum(['on_request', 'global'], {
      description:
        'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
      default: 'on_request',
    }),
  ),
  rules: t.Array(GuardrailPolicyRuleSchema, {
    minItems: 1,
    description: 'At most one rule per type',
  }),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const GuardrailPolicyRuleWriteSchema = t.Object(
  {
    type: t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
      default: undefined,
    }),
    config: JsonNodeSchema,
  },
  { description: 'At most one rule per type' },
)

export const GuardrailPolicyWriteSchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
    }),
  ),
  name: t.String({
    minLength: 0,
    maxLength: 255,
    description: 'The SDK names policies by name, so it is unique in the workspace, ignoring case',
  }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
  execution_scope: t.Optional(
    t.UnionEnum(['on_request', 'global'], {
      description:
        'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
      default: 'on_request',
    }),
  ),
  rules: t.Array(GuardrailPolicyRuleWriteSchema, {
    minItems: 1,
    description: 'At most one rule per type',
  }),
})

export const GuardrailPolicyRulePublicSchema = t.Object(
  {
    type: t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
      default: undefined,
    }),
    config: JsonNodeSchema,
  },
  { description: 'At most one rule per type' },
)

export const GuardrailPolicyPublicSchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
    }),
  ),
  name: t.String({
    minLength: 0,
    maxLength: 255,
    description: 'The SDK names policies by name, so it is unique in the workspace, ignoring case',
  }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
  execution_scope: t.Optional(
    t.UnionEnum(['on_request', 'global'], {
      description:
        'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
      default: 'on_request',
    }),
  ),
  rules: t.Array(GuardrailPolicyRulePublicSchema, {
    minItems: 1,
    description: 'At most one rule per type',
  }),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const GuardrailPolicyPagePublicSchema = t.Object({
  content: t.Optional(t.Array(GuardrailPolicyPublicSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sortable_by: t.Optional(t.Array(t.String())),
})

export const GuardrailSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  entity_id: t.String({ format: 'uuid' }),
  secondary_id: t.String({ format: 'uuid' }),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
    default: undefined,
  }),
  result: t.UnionEnum(['passed', 'failed'], { default: undefined }),
  config: JsonNodeSchema,
  details: JsonNodeSchema,
})

export const GuardrailBatchSchema = t.Object({
  guardrails: t.Array(GuardrailSchema, { minItems: 1, maxItems: 1000 }),
})

export const GuardrailWriteSchema = t.Object({
  entity_id: t.String({ format: 'uuid' }),
  secondary_id: t.String({ format: 'uuid' }),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
    default: undefined,
  }),
  result: t.UnionEnum(['passed', 'failed'], { default: undefined }),
  config: JsonNodeSchema,
  details: JsonNodeSchema,
})

export const GuardrailBatchWriteSchema = t.Object({
  guardrails: t.Array(GuardrailWriteSchema, { minItems: 1, maxItems: 1000 }),
})

export const ValidationResultSchema = t.Object({
  validation_passed: t.Optional(t.Boolean()),
  type: t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
    default: undefined,
  }),
  validation_config: JsonNodeSchema,
  validation_details: JsonNodeSchema,
  error: t.Optional(
    t.String({ description: 'Set when the check could not run; the entry then passes' }),
  ),
})

export const GuardrailsValidationResponseSchema = t.Object({
  validation_passed: t.Optional(t.Boolean()),
  validations: t.Array(ValidationResultSchema),
})

export const ValidationDescriptorSchema = t.Object(
  {
    type: t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
      default: undefined,
    }),
    config: JsonNodeSchema,
  },
  {
    description:
      'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
  },
)

export const GuardrailsValidationRequestSchema = t.Object({
  text: t.String({
    minLength: 1,
    description:
      "The text to check, at most 16384 characters as the decision service counts them: on the text's JSON encoding, so the two quotes count, a quote, backslash or line break counts as 2, and any other control or non-ASCII character as 6 (an emoji as 12). In practice about 16,380 characters of English text fit, about 2,730 of text in Cyrillic, Greek, Hebrew, Arabic, Chinese or Japanese, and about 1,365 emoji. A longer text is rejected rather than cut.",
  }),
  validations: t.Array(ValidationDescriptorSchema, {
    minItems: 1,
    maxItems: 32,
    description:
      'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
  }),
})

export const EffortParamSchema = t.Object({
  accepted: t.Optional(t.Boolean()),
  levels: t.Optional(t.Array(t.String())),
  default: t.Optional(t.String()),
})

export const FlagParamSchema = t.Object({ accepted: t.Optional(t.Boolean()) })

export const NumberParamSchema = t.Object({
  accepted: t.Optional(t.Boolean()),
  min: t.Optional(t.Number()),
  max: t.Optional(t.Number()),
  default: t.Optional(t.Number()),
})

export const ToolsParamSchema = t.Object({
  chatCompletions: t.Optional(t.UnionEnum(['effortNoneOnly', 'refused'], { default: undefined })),
  forcedChoice: t.Optional(FlagParamSchema),
})

export const ModelParamsSchema = t.Recursive((Self) =>
  t.Object({
    temperature: t.Optional(NumberParamSchema),
    topP: t.Optional(NumberParamSchema),
    topK: t.Optional(NumberParamSchema),
    frequencyPenalty: t.Optional(NumberParamSchema),
    presencePenalty: t.Optional(NumberParamSchema),
    maxOutputTokens: t.Optional(NumberParamSchema),
    stop: t.Optional(FlagParamSchema),
    seed: t.Optional(FlagParamSchema),
    effort: t.Optional(EffortParamSchema),
    tools: t.Optional(ToolsParamSchema),
    samplingExclusive: t.Optional(t.Boolean()),
    thinksByDefault: t.Optional(t.Boolean()),
    onlyRoute: t.Optional(t.String()),
    routes: t.Optional(t.Record(t.String(), Self)),
  }),
)

export const CredentialPublicSchema = t.Object(
  {
    key: t.String({ minLength: 0, maxLength: 250 }),
    value: t.Optional(t.String({ minLength: 0, maxLength: 2000 })),
    secret: t.Optional(
      t.Boolean({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      }),
    ),
  },
  {
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  },
)

export const ProviderAuthConfigPublicSchema = t.Object(
  {
    token_url: t.Optional(
      t.String({
        example: 'https://developer.api.example.com/authentication/v1/token',
        description: 'Auth service URL the credentials are sent to',
      }),
    ),
    send_as: t.Optional(
      t.UnionEnum(['form', 'json', 'basic'], {
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
        default: undefined,
      }),
    ),
    credentials: t.Optional(
      t.Array(CredentialPublicSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
    ),
    token_field: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        example: 'access_token',
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
      }),
    ),
    expires_field: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        example: 'expires_in',
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
      }),
    ),
    fallback_ttl_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 31536000,
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
    ),
  },
  {
    description:
      'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
  },
)

export const ProviderApiKeyPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  provider: t.UnionEnum(
    [
      'openai',
      'anthropic',
      'gemini',
      'openrouter',
      'vertex-ai',
      'bedrock',
      'ollama',
      'custom-llm',
      'opik-free',
    ],
    { default: undefined },
  ),
  api_key: t.Optional(t.String()),
  name: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
  provider_name: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 150,
      example: 'ollama',
      description:
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
    }),
  ),
  headers: t.Optional(t.Record(t.String(), t.String())),
  configuration: t.Optional(t.Record(t.String(), t.String())),
  base_url: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  auth_config: t.Optional(ProviderAuthConfigPublicSchema),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  read_only: t.ReadonlyOptional(
    t.Boolean({
      description: 'If true, this provider is system-managed and cannot be edited or deleted',
      readOnly: true,
    }),
  ),
})

export const ProviderApiKeyPagePublicSchema = t.Object({
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(ProviderApiKeyPublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const UnavailableDecisionModelSchema = t.Object(
  {
    model: t.Optional(t.String()),
    region: t.Optional(t.UnionEnum(['global', 'eu', 'us', 'unknown'], { default: undefined })),
  },
  {
    description:
      "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
  },
)

export const OpenRouterRegionResponseSchema = t.Object({
  region: t.Optional(
    t.UnionEnum(['global', 'eu', 'us', 'unknown'], {
      description:
        "Where the workspace's OpenRouter requests go: the host of its OpenRouter provider's base_url, or of the server's default OpenRouter URL when it has none. unknown for a host other than openrouter.ai, eu.openrouter.ai or us.openrouter.ai",
      default: undefined,
    }),
  ),
  unavailable_decision_models: t.Optional(
    t.Array(UnavailableDecisionModelSchema, {
      description:
        "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
    }),
  ),
})

export const CredentialSchema = t.Object(
  {
    key: t.String({ minLength: 0, maxLength: 250 }),
    value: t.Optional(t.String({ minLength: 0, maxLength: 2000 })),
    secret: t.Optional(
      t.Boolean({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      }),
    ),
  },
  {
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  },
)

export const ProviderAuthConfigSchema = t.Object(
  {
    token_url: t.Optional(
      t.String({
        example: 'https://developer.api.example.com/authentication/v1/token',
        description: 'Auth service URL the credentials are sent to',
      }),
    ),
    send_as: t.Optional(
      t.UnionEnum(['form', 'json', 'basic'], {
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
        default: undefined,
      }),
    ),
    credentials: t.Optional(
      t.Array(CredentialSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
    ),
    token_field: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        example: 'access_token',
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
      }),
    ),
    expires_field: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        example: 'expires_in',
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
      }),
    ),
    fallback_ttl_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 31536000,
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
    ),
  },
  {
    description:
      "Dynamic token auth recipe. Send the '__SECRET__' sentinel as a credential value to keep the stored secret; send an empty object to clear the auth config.",
  },
)

export const ProviderApiKeySchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  provider: t.UnionEnum(
    [
      'openai',
      'anthropic',
      'gemini',
      'openrouter',
      'vertex-ai',
      'bedrock',
      'ollama',
      'custom-llm',
      'opik-free',
    ],
    { default: undefined },
  ),
  api_key: t.Optional(t.String()),
  name: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
  provider_name: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 150,
      example: 'ollama',
      description:
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
    }),
  ),
  headers: t.Optional(t.Record(t.String(), t.String())),
  configuration: t.Optional(t.Record(t.String(), t.String())),
  base_url: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  auth_config: t.Optional(ProviderAuthConfigSchema),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  read_only: t.ReadonlyOptional(
    t.Boolean({
      description: 'If true, this provider is system-managed and cannot be edited or deleted',
      readOnly: true,
    }),
  ),
})

export const CredentialWriteSchema = t.Object(
  {
    key: t.String({ minLength: 0, maxLength: 250 }),
    value: t.Optional(t.String({ minLength: 0, maxLength: 2000 })),
    secret: t.Optional(
      t.Boolean({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      }),
    ),
  },
  {
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  },
)

export const ProviderAuthConfigWriteSchema = t.Object(
  {
    token_url: t.Optional(
      t.String({
        example: 'https://developer.api.example.com/authentication/v1/token',
        description: 'Auth service URL the credentials are sent to',
      }),
    ),
    send_as: t.Optional(
      t.UnionEnum(['form', 'json', 'basic'], {
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
        default: undefined,
      }),
    ),
    credentials: t.Optional(
      t.Array(CredentialWriteSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      }),
    ),
    token_field: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        example: 'access_token',
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
      }),
    ),
    expires_field: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        example: 'expires_in',
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
      }),
    ),
    fallback_ttl_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 31536000,
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      }),
    ),
  },
  {
    description:
      'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
  },
)

export const ProviderApiKeyWriteSchema = t.Object({
  provider: t.UnionEnum(
    [
      'openai',
      'anthropic',
      'gemini',
      'openrouter',
      'vertex-ai',
      'bedrock',
      'ollama',
      'custom-llm',
      'opik-free',
    ],
    { default: undefined },
  ),
  api_key: t.Optional(t.String()),
  name: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
  provider_name: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 150,
      example: 'ollama',
      description:
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
    }),
  ),
  headers: t.Optional(t.Record(t.String(), t.String())),
  configuration: t.Optional(t.Record(t.String(), t.String())),
  base_url: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  auth_config: t.Optional(ProviderAuthConfigWriteSchema),
})

export const ResultSchema = t.Object({
  name: t.Optional(t.String()),
  current: t.Optional(t.Number({ format: 'double' })),
  previous: t.Optional(t.Number({ format: 'double' })),
})

export const ProviderAuthCheckSchema = t.Object({
  provider_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Test the stored auth config of this provider; also the sentinel-resolution target when auth_config is sent',
    }),
  ),
  auth_config: t.Optional(ProviderAuthConfigSchema),
})

export const ProviderApiKeyUpdateSchema = t.Object({
  api_key: t.Optional(t.String()),
  name: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
  provider_name: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 150,
      example: 'ollama',
      description:
        'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
    }),
  ),
  headers: t.Optional(t.Record(t.String(), t.String())),
  configuration: t.Optional(t.Record(t.String(), t.String())),
  base_url: t.Optional(t.String()),
  auth_config: t.Optional(ProviderAuthConfigSchema),
})

export const LocalRunnerLogEntrySchema = t.Object({
  stream: t.String({ minLength: 1 }),
  text: t.String({ minLength: 1 }),
})

export const BridgeCommandSubmitResponseSchema = t.Object({
  command_id: t.Optional(t.String({ format: 'uuid' })),
})

export const BridgeCommandSubmitRequestSchema = t.Object({
  type: t.UnionEnum(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec'], {
    default: undefined,
  }),
  args: JsonNodeSchema,
  timeout_seconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const LocalRunnerJobMetadataSchema = t.Object({
  dataset_id: t.Optional(t.String({ format: 'uuid' })),
  dataset_version_id: t.Optional(t.String({ format: 'uuid' })),
  dataset_item_version_id: t.Optional(t.String({ format: 'uuid' })),
  dataset_item_id: t.Optional(t.String({ format: 'uuid' })),
})

export const CreateLocalRunnerJobRequestSchema = t.Object({
  agent_name: t.String({ minLength: 1 }),
  inputs: t.Optional(JsonNodeSchema),
  project_id: t.String({ format: 'uuid' }),
  mask_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Deprecated. Use prompt_masks to pass one or more mask overlays keyed by prompt id.',
      deprecated: true,
    }),
  ),
  prompt_masks: t.Optional(
    t.Record(
      t.String(),
      t.String({
        format: 'uuid',
        description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
      }),
      { description: 'Mask overlays to apply during agent execution, keyed by prompt id.' },
    ),
  ),
  blueprint_name: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  metadata: t.Optional(LocalRunnerJobMetadataSchema),
})

export const BridgeCommandSchema = t.Object({
  command_id: t.Optional(t.String({ format: 'uuid' })),
  runner_id: t.Optional(t.String({ format: 'uuid' })),
  type: t.Optional(
    t.UnionEnum(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec'], {
      default: undefined,
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['pending', 'picked_up', 'completed', 'failed', 'timed_out'], {
      default: undefined,
    }),
  ),
  args: t.Optional(JsonNodeSchema),
  result: t.Optional(JsonNodeSchema),
  error: t.Optional(JsonNodeSchema),
  timeout_seconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  submitted_at: t.Optional(t.Date()),
  picked_up_at: t.Optional(t.Date()),
  completed_at: t.Optional(t.Date()),
  duration_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const LocalRunnerJobSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  runner_id: t.Optional(t.String({ format: 'uuid' })),
  agent_name: t.Optional(t.String()),
  status: t.Optional(
    t.UnionEnum(['pending', 'running', 'completed', 'failed', 'cancelled'], { default: undefined }),
  ),
  inputs: t.Optional(JsonNodeSchema),
  result: t.Optional(JsonNodeSchema),
  error: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  mask_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Deprecated. Use prompt_masks to read one or more mask overlays keyed by prompt id.',
      deprecated: true,
    }),
  ),
  prompt_masks: t.Optional(
    t.Record(
      t.String(),
      t.String({
        format: 'uuid',
        description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
      }),
      { description: 'Mask overlays to apply during agent execution, keyed by prompt id.' },
    ),
  ),
  blueprint_name: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  metadata: t.Optional(LocalRunnerJobMetadataSchema),
  timeout: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  created_at: t.Optional(t.Date()),
  started_at: t.Optional(t.Date()),
  completed_at: t.Optional(t.Date()),
})

export const ParamSchema = t.Object({
  name: t.String({ minLength: 1 }),
  type: t.String({ minLength: 1 }),
  presence: t.Optional(t.UnionEnum(['required', 'optional'], { default: undefined })),
})

export const AgentSchema = t.Object({
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  language: t.Optional(t.String()),
  executable: t.Optional(t.String()),
  source_file: t.Optional(t.String()),
  params: t.Optional(t.Array(ParamSchema)),
  timeout: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const LocalRunnerSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  status: t.Optional(t.UnionEnum(['pairing', 'connected', 'disconnected'], { default: undefined })),
  connected_at: t.Optional(t.Date()),
  agents: t.Optional(t.Array(AgentSchema)),
  capabilities: t.Optional(t.Array(t.String())),
  checklist: t.Optional(JsonNodeSchema),
  type: t.Optional(t.UnionEnum(['connect', 'endpoint'], { default: undefined })),
})

export const LocalRunnerHeartbeatResponseSchema = t.Object({
  cancelled_job_ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
})

export const LocalRunnerHeartbeatRequestSchema = t.Object({
  capabilities: t.Optional(t.Array(t.String())),
})

export const LocalRunnerJobPageSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(LocalRunnerJobSchema)),
})

export const LocalRunnerPageSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(LocalRunnerSchema)),
})

export const BridgeCommandItemSchema = t.Object({
  command_id: t.Optional(t.String({ format: 'uuid' })),
  type: t.Optional(
    t.UnionEnum(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec'], {
      default: undefined,
    }),
  ),
  args: t.Optional(JsonNodeSchema),
  timeout_seconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  submitted_at: t.Optional(t.Date()),
})

export const BridgeCommandBatchResponseSchema = t.Object({
  commands: t.Optional(t.Array(BridgeCommandItemSchema)),
})

export const BridgeCommandNextRequestSchema = t.Object({
  max_commands: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const BridgeCommandResultRequestSchema = t.Object({
  status: t.UnionEnum(['pending', 'picked_up', 'completed', 'failed', 'timed_out'], {
    default: undefined,
  }),
  result: t.Optional(JsonNodeSchema),
  error: t.Optional(JsonNodeSchema),
  duration_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const LocalRunnerJobResultRequestSchema = t.Object({
  status: t.UnionEnum(['pending', 'running', 'completed', 'failed', 'cancelled'], {
    default: undefined,
  }),
  result: t.Optional(JsonNodeSchema),
  error: t.Optional(t.String()),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
})

export const ManualEvaluationResponseSchema = t.Object({
  entities_queued: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 5,
      description: 'Number of entities queued for evaluation',
    }),
  ),
  rules_applied: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2,
      description: 'Number of rules that will be applied',
    }),
  ),
})

export const ManualEvaluationRequestSchema = t.Object({
  project_id: t.String({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Project ID',
  }),
  entity_ids: t.Array(
    t.String({
      format: 'uuid',
      description: 'List of entity IDs (trace IDs or thread IDs) to evaluate',
    }),
    {
      minItems: 1,
      example: ['550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440001'],
      description: 'List of entity IDs (trace IDs or thread IDs) to evaluate',
    },
  ),
  rule_ids: t.Array(
    t.String({ format: 'uuid', description: 'List of automation rule IDs to apply' }),
    {
      minItems: 1,
      example: ['660e8400-e29b-41d4-a716-446655440000'],
      description: 'List of automation rule IDs to apply',
    },
  ),
  entity_type: t.UnionEnum(['trace', 'thread', 'span'], {
    example: 'trace',
    description: 'Type of entity to evaluate (trace or thread)',
    default: undefined,
  }),
})

export const OllamaModelSchema = t.Object(
  {
    name: t.String({ minLength: 1, example: 'llama2', description: 'Model name' }),
    size: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Model size in bytes' }),
    ),
    digest: t.Optional(t.String({ description: 'Model digest/hash' })),
    modified_at: t.Optional(t.Date({ description: 'Model modification date' })),
  },
  { description: 'Ollama model information' },
)

export const OllamaInstanceBaseUrlRequestSchema = t.Object(
  {
    base_url: t.String({
      minLength: 1,
      example: 'http://localhost:11434/v1',
      description:
        'Base URL of the Ollama instance. May include /v1 suffix which will be automatically removed for connection testing. For inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
    }),
    api_key: t.Optional(
      t.String({
        description:
          'Optional API key for authenticated Ollama instances. If provided, will be sent as Bearer token in Authorization header.',
      }),
    ),
  },
  {
    description: 'Request with Ollama instance base URL for connection testing or model discovery.',
  },
)

export const OllamaConnectionTestResponseSchema = t.Object(
  {
    connected: t.Optional(t.Boolean({ description: 'Whether the connection was successful' })),
    version: t.Optional(
      t.String({
        description:
          'Server version (returned even if connection failed or version is incompatible)',
      }),
    ),
    error_message: t.Optional(t.String({ description: 'Error message if connection failed' })),
  },
  { description: 'Response from Ollama connection test.' },
)

export const ExportTraceServiceRequestSchema = JsonNodeSchema

export const StudioMessageSchema = t.Object({
  role: t.String({ minLength: 1 }),
  content: t.String({ minLength: 1 }),
})

export const StudioPromptSchema = t.Object({
  messages: t.Array(StudioMessageSchema, { minItems: 1 }),
})

export const StudioLlmModelSchema = t.Object({
  model: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodeSchema),
})

export const StudioMetricSchema = t.Object({
  type: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodeSchema),
})

export const StudioEvaluationSchema = t.Object({
  metrics: t.Array(StudioMetricSchema, { minItems: 1 }),
})

export const StudioOptimizerSchema = t.Object({
  type: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodeSchema),
})

export const OptimizationStudioConfigSchema = t.Object({
  dataset_name: t.String({ minLength: 1 }),
  prompt: StudioPromptSchema,
  llm_model: StudioLlmModelSchema,
  evaluation: StudioEvaluationSchema,
  optimizer: StudioOptimizerSchema,
})

export const OptimizationSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  dataset_name: t.String({ minLength: 1 }),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  objective_name: t.String({ minLength: 1 }),
  status: t.UnionEnum(['running', 'completed', 'cancelled', 'initialized', 'error'], {
    default: undefined,
  }),
  metadata: t.Optional(JsonListStringSchema),
  studio_config: t.Optional(OptimizationStudioConfigSchema),
  error_info: t.Optional(ErrorInfoSchema),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  num_trials: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScoreAverageSchema, { readOnly: true })),
  experiment_scores: t.ReadonlyOptional(t.Array(FeedbackScoreAverageSchema, { readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.Optional(t.Date()),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  baseline_objective_score: t.ReadonlyOptional(t.Number({ readOnly: true })),
  best_objective_score: t.ReadonlyOptional(t.Number({ readOnly: true })),
  baseline_duration: t.ReadonlyOptional(t.Number({ readOnly: true })),
  best_duration: t.ReadonlyOptional(t.Number({ readOnly: true })),
  baseline_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  best_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  total_optimization_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
})

export const ErrorInfoWriteSchema = t.Object({
  exception_type: t.String({ minLength: 1 }),
  message: t.Optional(t.String()),
  traceback: t.String({ minLength: 1 }),
})

export const StudioMessageWriteSchema = t.Object({
  role: t.String({ minLength: 1 }),
  content: t.String({ minLength: 1 }),
})

export const StudioPromptWriteSchema = t.Object({
  messages: t.Array(StudioMessageWriteSchema, { minItems: 1 }),
})

export const StudioLlmModelWriteSchema = t.Object({
  model: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodeWriteSchema),
})

export const StudioMetricWriteSchema = t.Object({
  type: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodeWriteSchema),
})

export const StudioEvaluationWriteSchema = t.Object({
  metrics: t.Array(StudioMetricWriteSchema, { minItems: 1 }),
})

export const StudioOptimizerWriteSchema = t.Object({
  type: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodeWriteSchema),
})

export const OptimizationStudioConfigWriteSchema = t.Object({
  dataset_name: t.String({ minLength: 1 }),
  prompt: StudioPromptWriteSchema,
  llm_model: StudioLlmModelWriteSchema,
  evaluation: StudioEvaluationWriteSchema,
  optimizer: StudioOptimizerWriteSchema,
})

export const OptimizationWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  dataset_name: t.String({ minLength: 1 }),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
    }),
  ),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  objective_name: t.String({ minLength: 1 }),
  status: t.UnionEnum(['running', 'completed', 'cancelled', 'initialized', 'error'], {
    default: undefined,
  }),
  metadata: t.Optional(JsonListStringWriteSchema),
  studio_config: t.Optional(OptimizationStudioConfigWriteSchema),
  error_info: t.Optional(ErrorInfoWriteSchema),
  last_updated_at: t.Optional(t.Date()),
})

export const ErrorInfoPublicSchema = t.Object({
  exception_type: t.String({ minLength: 1 }),
  message: t.Optional(t.String()),
  traceback: t.String({ minLength: 1 }),
})

export const StudioMessagePublicSchema = t.Object({
  role: t.String({ minLength: 1 }),
  content: t.String({ minLength: 1 }),
})

export const StudioPromptPublicSchema = t.Object({
  messages: t.Array(StudioMessagePublicSchema, { minItems: 1 }),
})

export const StudioLlmModelPublicSchema = t.Object({
  model: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodePublicSchema),
})

export const StudioMetricPublicSchema = t.Object({
  type: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodePublicSchema),
})

export const StudioEvaluationPublicSchema = t.Object({
  metrics: t.Array(StudioMetricPublicSchema, { minItems: 1 }),
})

export const StudioOptimizerPublicSchema = t.Object({
  type: t.String({ minLength: 1 }),
  parameters: t.Optional(JsonNodePublicSchema),
})

export const OptimizationStudioConfigPublicSchema = t.Object({
  dataset_name: t.String({ minLength: 1 }),
  prompt: StudioPromptPublicSchema,
  llm_model: StudioLlmModelPublicSchema,
  evaluation: StudioEvaluationPublicSchema,
  optimizer: StudioOptimizerPublicSchema,
})

export const OptimizationPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  dataset_name: t.String({ minLength: 1 }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  objective_name: t.String({ minLength: 1 }),
  status: t.UnionEnum(['running', 'completed', 'cancelled', 'initialized', 'error'], {
    default: undefined,
  }),
  metadata: t.Optional(JsonListStringPublicSchema),
  studio_config: t.Optional(OptimizationStudioConfigPublicSchema),
  error_info: t.Optional(ErrorInfoPublicSchema),
  dataset_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  num_trials: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  feedback_scores: t.ReadonlyOptional(
    t.Array(FeedbackScoreAveragePublicSchema, { readOnly: true }),
  ),
  experiment_scores: t.ReadonlyOptional(
    t.Array(FeedbackScoreAveragePublicSchema, { readOnly: true }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.Optional(t.Date()),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  baseline_objective_score: t.ReadonlyOptional(t.Number({ readOnly: true })),
  best_objective_score: t.ReadonlyOptional(t.Number({ readOnly: true })),
  baseline_duration: t.ReadonlyOptional(t.Number({ readOnly: true })),
  best_duration: t.ReadonlyOptional(t.Number({ readOnly: true })),
  baseline_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  best_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  total_optimization_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
})

export const OptimizationPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(OptimizationPublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const OptimizationStudioLogSchema = t.Object({
  url: t.Optional(t.String()),
  last_modified: t.Optional(t.Date()),
  expires_at: t.Optional(t.Date()),
})

export const OptimizationUpdateSchema = t.Object({
  name: t.Optional(t.String()),
  status: t.Optional(
    t.UnionEnum(['running', 'completed', 'cancelled', 'initialized', 'error'], {
      default: undefined,
    }),
  ),
  error_info: t.Optional(ErrorInfoSchema),
  metadata: t.Optional(JsonListStringSchema),
})

export const ActivateRequestSchema = t.Object({
  runner_name: t.String({ minLength: 0, maxLength: 128 }),
  hmac: t.String({ minLength: 43, maxLength: 44 }),
})

export const CreateSessionResponseSchema = t.Object({
  session_id: t.Optional(t.String({ format: 'uuid' })),
  runner_id: t.Optional(t.String({ format: 'uuid' })),
})

export const CreateSessionRequestSchema = t.Object({
  project_id: t.String({ format: 'uuid' }),
  activation_key: t.String({ minLength: 43, maxLength: 44 }),
  ttl_seconds: t.Optional(t.Integer({ format: 'int32', minimum: 60, maximum: 600 })),
  type: t.UnionEnum(['connect', 'endpoint'], { default: undefined }),
})

export const PromptPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
  template_structure: t.Optional(
    t.UnionEnum(['text', 'chat'], {
      description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
      default: 'text',
    }),
  ),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  version_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
})

export const PromptPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(PromptPublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const ErrorCountWithDeviationSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  deviation: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  deviation_percentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProjectSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ minLength: 0, maxLength: 150 }),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  description: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_trace_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScoreAverageSchema, { readOnly: true })),
  duration: t.Optional(PercentageValuesSchema),
  total_estimated_cost: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  total_estimated_cost_sum: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  usage: t.ReadonlyOptional(
    t.Record(t.String(), t.Number({ format: 'double', readOnly: true }), { readOnly: true }),
  ),
  trace_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  thread_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  guardrails_failed_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  error_count: t.Optional(ErrorCountWithDeviationSchema),
})

export const ProjectWriteSchema = t.Object({
  name: t.String({ minLength: 0, maxLength: 150 }),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  description: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
})

export const ProjectPublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ minLength: 0, maxLength: 150 }),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  description: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_trace_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const ProjectPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(ProjectPublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const ScoreNameSchema = t.Object({
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const FeedbackScoreNamesSchema = t.Object({ scores: t.Optional(t.Array(ScoreNameSchema)) })

export const TokenUsageNamesSchema = t.Object({ names: t.Optional(t.Array(t.String())) })

export const KpiMetricSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['count', 'errors', 'avg_duration', 'total_cost'], { default: undefined }),
  ),
  current_value: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Metric value for the current period. Unit depends on `type`: `count` is an integer count; `errors` is a percentage in [0, 100]; `avg_duration` is milliseconds; `total_cost` is in USD.',
    }),
  ),
  previous_value: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Metric value for the immediately preceding period of equal length. Same unit as `current_value`.',
    }),
  ),
})

export const KpiCardResponseSchema = t.Object({ stats: t.Optional(t.Array(KpiMetricSchema)) })

export const KpiCardRequestSchema = t.Object({
  entity_type: t.UnionEnum(['traces', 'spans', 'threads'], { default: undefined }),
  filters: t.Optional(t.String()),
  interval_start: t.Date(),
  interval_end: t.Optional(t.Date()),
})

export const DataPointNumberPublicSchema = t.Object({
  time: t.Date(),
  value: t.Optional(t.Number()),
})

export const ResultsNumberPublicSchema = t.Object({
  name: t.Optional(t.String()),
  data: t.Optional(t.Array(DataPointNumberPublicSchema)),
})

export const ProjectMetricResponsePublicSchema = t.Object({
  project_id: t.Optional(t.String({ format: 'uuid' })),
  metric_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  interval: t.Optional(t.UnionEnum(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'], { default: undefined })),
  results: t.Optional(t.Array(ResultsNumberPublicSchema)),
})

export const BreakdownConfigPublicSchema = t.Object({
  field: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
        default: undefined,
      },
    ),
  ),
  metadata_key: t.Optional(t.String()),
  sub_metric: t.Optional(t.String()),
})

export const ProjectMetricRequestPublicSchema = t.Object({
  metric_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  interval: t.Optional(t.UnionEnum(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'], { default: undefined })),
  interval_start: t.Optional(t.Date()),
  interval_end: t.Optional(t.Date()),
  span_filters: t.Optional(t.Array(SpanFilterPublicSchema)),
  trace_filters: t.Optional(t.Array(TraceFilterPublicSchema)),
  thread_filters: t.Optional(t.Array(TraceThreadFilterPublicSchema)),
  breakdown: t.Optional(BreakdownConfigPublicSchema),
})

export const ProjectStatsSummaryItemSchema = t.Object({
  project_id: t.Optional(t.String({ format: 'uuid' })),
  feedback_scores: t.Optional(t.Array(FeedbackScoreAverageSchema)),
  duration: t.Optional(PercentageValuesSchema),
  total_estimated_cost: t.Optional(t.Number({ format: 'double' })),
  total_estimated_cost_sum: t.Optional(t.Number({ format: 'double' })),
  usage: t.Optional(t.Record(t.String(), t.Number({ format: 'double' }))),
  trace_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  thread_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  guardrails_failed_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  error_count: t.Optional(ErrorCountWithDeviationSchema),
})

export const ProjectStatsSummarySchema = t.Object({
  content: t.Optional(t.Array(ProjectStatsSummaryItemSchema)),
})

export const ErrorCountWithDeviationDetailedSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    deviation: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    deviation_percentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { readOnly: true },
)

export const FeedbackScoreAverageDetailedSchema = t.Object(
  { name: t.String({ minLength: 1 }), value: t.Number() },
  { readOnly: true },
)

export const PercentageValuesDetailedSchema = t.Object(
  { p50: t.Optional(t.Number()), p90: t.Optional(t.Number()), p99: t.Optional(t.Number()) },
  { readOnly: true },
)

export const ProjectDetailedSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ minLength: 0, maxLength: 150 }),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  description: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_trace_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  feedback_scores: t.ReadonlyOptional(
    t.Array(FeedbackScoreAverageDetailedSchema, { readOnly: true }),
  ),
  duration: t.Optional(PercentageValuesDetailedSchema),
  total_estimated_cost: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  total_estimated_cost_sum: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  usage: t.ReadonlyOptional(
    t.Record(t.String(), t.Number({ format: 'double', readOnly: true }), { readOnly: true }),
  ),
  trace_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  thread_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  guardrails_failed_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  error_count: t.Optional(ErrorCountWithDeviationDetailedSchema),
})

export const ErrorMessageDetailedSchema = t.Object({ errors: t.Optional(t.Array(t.String())) })

export const ProjectRetrieveDetailedSchema = t.Object({
  name: t.String({ minLength: 1 }),
  includeStats: t.Optional(t.Boolean()),
})

export const ProjectUpdateSchema = t.Object({
  name: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
  ),
  description: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
  visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
})

export const PromptVersionSchema = t.Object(
  {
    id: t.Optional(
      t.String({ format: 'uuid', description: 'version unique identifier, generated if absent' }),
    ),
    prompt_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    commit: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]{8}$',
        description:
          'version short unique identifier, generated if absent. it must be 8 characters long',
      }),
    ),
    version_number: t.ReadonlyOptional(
      t.String({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      }),
    ),
    template: t.String({ minLength: 1 }),
    metadata: t.Optional(JsonNodeSchema),
    type: t.Optional(t.UnionEnum(['mustache', 'jinja2', 'python'], { default: undefined })),
    version_type: t.Optional(
      t.UnionEnum(['prompt_version', 'mask'], {
        description: 'version type discriminator; defaults to prompt_version',
        default: undefined,
      }),
    ),
    environment: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9_-]+$',
        minLength: 0,
        maxLength: 150,
        description: "Deprecated: use 'environments' instead",
        deprecated: true,
      }),
    ),
    environments: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }), {
        minItems: 0,
        maxItems: 100,
        uniqueItems: true,
      }),
    ),
    change_description: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.String({ minLength: 1 }), { uniqueItems: true })),
    variables: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), { uniqueItems: true, readOnly: true }),
    ),
    template_structure: t.ReadonlyOptional(
      t.UnionEnum(['text', 'chat'], { readOnly: true, default: undefined }),
    ),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { readOnly: true },
)

export const PromptSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
    }),
  ),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
  template: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  metadata: t.Optional(JsonNodeSchema),
  change_description: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['mustache', 'jinja2', 'python'], { default: undefined })),
  template_structure: t.Optional(
    t.UnionEnum(['text', 'chat'], {
      description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
      default: 'text',
    }),
  ),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  version_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  latest_version: t.Optional(PromptVersionSchema),
  requested_version: t.Optional(PromptVersionSchema),
})

export const PromptWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
    }),
  ),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
  template: t.Optional(t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$' })),
  metadata: t.Optional(JsonNodeWriteSchema),
  change_description: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['mustache', 'jinja2', 'python'], { default: undefined })),
  template_structure: t.Optional(
    t.UnionEnum(['text', 'chat'], {
      description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
      default: 'text',
    }),
  ),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const JsonNodeDetailSchema = t.Object({})

export const PromptVersionDetailSchema = t.Object({
  id: t.Optional(
    t.String({ format: 'uuid', description: 'version unique identifier, generated if absent' }),
  ),
  prompt_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  commit: t.Optional(
    t.String({
      pattern: '^[a-zA-Z0-9]{8}$',
      description:
        'version short unique identifier, generated if absent. it must be 8 characters long',
    }),
  ),
  version_number: t.ReadonlyOptional(
    t.String({
      description: 'sequential version number in the format v<N>; null for masks',
      readOnly: true,
    }),
  ),
  template: t.String({ minLength: 1 }),
  metadata: t.Optional(JsonNodeDetailSchema),
  type: t.Optional(t.UnionEnum(['mustache', 'jinja2', 'python'], { default: undefined })),
  version_type: t.Optional(
    t.UnionEnum(['prompt_version', 'mask'], {
      description: 'version type discriminator; defaults to prompt_version',
      default: undefined,
    }),
  ),
  environment: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9_-]+$',
      minLength: 0,
      maxLength: 150,
      description: "Deprecated: use 'environments' instead",
      deprecated: true,
    }),
  ),
  environments: t.Optional(
    t.Array(t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }), {
      minItems: 0,
      maxItems: 100,
      uniqueItems: true,
    }),
  ),
  change_description: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }), { uniqueItems: true })),
  variables: t.ReadonlyOptional(
    t.Array(t.String({ readOnly: true }), { uniqueItems: true, readOnly: true }),
  ),
  template_structure: t.ReadonlyOptional(
    t.UnionEnum(['text', 'chat'], { readOnly: true, default: undefined }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const ErrorMessageDetailSchema = t.Object({ errors: t.Optional(t.Array(t.String())) })

export const CreatePromptVersionDetailSchema = t.Object({
  name: t.String({ minLength: 1 }),
  version: PromptVersionDetailSchema,
  template_structure: t.Optional(
    t.UnionEnum(['text', 'chat'], {
      description:
        "Template structure for the prompt: 'text' or 'chat'. Note: This field is only used when creating a new prompt. If a prompt with the given name already exists, this field is ignored and the existing prompt's template structure is used. Template structure is immutable after prompt creation.",
      default: 'text',
    }),
  ),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'If provided, scopes the prompt to the specified project. Ignored when project_id is provided.',
    }),
  ),
})

export const PromptDetailSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Project ID. Takes precedence over project_name when both are provided.',
    }),
  ),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
  template_structure: t.Optional(
    t.UnionEnum(['text', 'chat'], {
      description: "Template structure type: 'text' or 'chat'. Immutable after creation.",
      default: 'text',
    }),
  ),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  version_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  latest_version: t.Optional(PromptVersionDetailSchema),
  requested_version: t.Optional(PromptVersionDetailSchema),
})

export const PromptVersionPublicSchema = t.Object({
  id: t.Optional(
    t.String({ format: 'uuid', description: 'version unique identifier, generated if absent' }),
  ),
  prompt_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  commit: t.Optional(
    t.String({
      pattern: '^[a-zA-Z0-9]{8}$',
      description:
        'version short unique identifier, generated if absent. it must be 8 characters long',
    }),
  ),
  version_number: t.ReadonlyOptional(
    t.String({
      description: 'sequential version number in the format v<N>; null for masks',
      readOnly: true,
    }),
  ),
  template: t.String({ minLength: 1 }),
  metadata: t.Optional(JsonNodePublicSchema),
  type: t.Optional(t.UnionEnum(['mustache', 'jinja2', 'python'], { default: undefined })),
  version_type: t.Optional(
    t.UnionEnum(['prompt_version', 'mask'], {
      description: 'version type discriminator; defaults to prompt_version',
      default: undefined,
    }),
  ),
  environment: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9_-]+$',
      minLength: 0,
      maxLength: 150,
      description: "Deprecated: use 'environments' instead",
      deprecated: true,
    }),
  ),
  environments: t.Optional(
    t.Array(t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }), {
      minItems: 0,
      maxItems: 100,
      uniqueItems: true,
    }),
  ),
  change_description: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String({ minLength: 1 }), { uniqueItems: true })),
  template_structure: t.ReadonlyOptional(
    t.UnionEnum(['text', 'chat'], { readOnly: true, default: undefined }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const PromptVersionPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(PromptVersionPublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const PromptVersionCommitsRequestPublicSchema = t.Object({
  commits: t.Array(t.String({ minLength: 1 }), { minItems: 1, maxItems: 1000 }),
})

export const PromptVersionRetrieveDetailSchema = t.Object({
  name: t.String({ minLength: 1 }),
  commit: t.Optional(t.String()),
  environment: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9_-]+$',
      minLength: 0,
      maxLength: 150,
      description:
        'If provided, resolves to the version mapped to this environment for the prompt; mutually exclusive with commit and version_number',
    }),
  ),
  version_number: t.Optional(
    t.String({
      pattern: 'v\\d+',
      minLength: 0,
      maxLength: 10,
      description:
        'If provided, resolves to the version with this sequential number (e.g. v3); mutually exclusive with commit and environment',
    }),
  ),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description:
        'If provided, scopes the search to the specified project; prompts belonging to other projects are never matched, and an unknown project name returns 404. Legacy prompts that are not scoped to any project are still matched as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
    }),
  ),
})

export const PromptVersionIdsRequestDetailSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 1000 }),
})

export const PromptVersionEnvironmentUpdateSchema = t.Object(
  {
    environments: t.Array(t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }), {
      minItems: 0,
      maxItems: 100,
      uniqueItems: true,
    }),
  },
  {
    description:
      'Replace the full set of environments assigned to a prompt version.\nThe provided set becomes the new complete set of environments for this version.\n- Non-empty set: assigns each environment to this version; if another version of the same prompt currently owns any of those environments, ownership is moved atomically.\n- Empty set: clears all environments from this version.\nAll environments must already exist in the workspace registry; unknown names return 404.\n',
  },
)

export const PromptUpdatableSchema = t.Object({
  name: t.String({ minLength: 1 }),
  description: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 255 }),
  ),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const PromptVersionUpdateSchema = t.Object(
  {
    tags: t.Optional(
      t.Array(
        t.String({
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
    description:
      'Update to apply to prompt versions.\nNote: Prompt versions are immutable by design.\nOnly organizational properties (such as tags etc.) can be updated.\nCore properties like template, metadata etc. cannot be modified after creation.\n',
  },
)

export const PromptVersionBatchUpdateSchema = t.Object(
  {
    ids: t.Array(t.String({ format: 'uuid', description: 'IDs of prompt versions to update' }), {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
      description: 'IDs of prompt versions to update',
    }),
    update: PromptVersionUpdateSchema,
    merge_tags: t.Optional(
      t.Boolean({
        description:
          'Tag merge behavior:\n- true: Add new tags to existing tags (union)\n- false: Replace all existing tags with new tags (default behaviour if not provided)\n',
        default: false,
      }),
    ),
  },
  {
    description:
      'Request to update one or more prompt versions.\nNote: Prompt versions are immutable by design - only organizational properties (such as tags etc.) can be updated.\n',
  },
)

export const RecentActivityItemPublicSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(
      [
        'trace_daily',
        'experiment',
        'dataset_version',
        'test_suite_version',
        'alert_event',
        'optimization',
        'prompt_version',
      ],
      { default: undefined },
    ),
  ),
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  resource_id: t.Optional(t.String({ format: 'uuid' })),
  created_by: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
})

export const RecentActivityPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(RecentActivityItemPublicSchema)),
})

export const ReportFailureSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  type: t.Literal('agent_insights'),
  project_id: t.String({ format: 'uuid' }),
  reason: t.String({ minLength: 0, maxLength: 255 }),
  detail: t.Optional(t.String()),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const ReportFailurePageSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(ReportFailureSchema)),
})

export const ReportCompleteRequestSchema = t.Object({
  content: t.Optional(t.String()),
  status: t.UnionEnum(['pending', 'completed', 'failed'], { default: undefined }),
  session_id: t.Optional(t.String()),
  recommended_actions: t.Optional(JsonNodeSchema),
  failure_reason: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 64,
      description:
        "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
    }),
  ),
})

export const GenerateReportResponseSchema = t.Object(
  { reportId: t.Optional(t.String({ format: 'uuid' })) },
  { description: 'Response for report generation trigger' },
)

export const ReportPreferenceSchema = t.Object({
  project_id: t.Optional(t.String({ format: 'uuid' })),
  enabled: t.Optional(t.Boolean()),
  schedule_time: t.Optional(t.String({ pattern: '\\d{2}:\\d{2}:\\d{2}' })),
  custom_prompt: t.Optional(t.String({ minLength: 0, maxLength: 5000 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const OllieReportSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  session_id: t.Optional(t.String()),
  content: t.Optional(t.String()),
  recommended_actions: t.Optional(JsonNodeSchema),
  status: t.Optional(t.UnionEnum(['pending', 'completed', 'failed'], { default: undefined })),
  failure_reason: t.Optional(t.String()),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const OllieReportPageSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(OllieReportSchema)),
})

export const RetentionRulePublicSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  workspace_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  level: t.ReadonlyOptional(
    t.UnionEnum(['organization', 'workspace', 'project'], {
      description: 'Computed from projectId and organizationLevel',
      readOnly: true,
      default: undefined,
    }),
  ),
  retention: t.UnionEnum(['short_14d', 'base_60d', 'extended_400d', 'unlimited'], {
    default: undefined,
  }),
  apply_to_past: t.Optional(t.Boolean()),
  enabled: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  catch_up_cursor: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Current position of historical data cleanup',
      readOnly: true,
    }),
  ),
  catch_up_done: t.ReadonlyOptional(
    t.Boolean({ description: 'Whether historical catch-up is complete', readOnly: true }),
  ),
})

export const RetentionRuleWriteSchema = t.Object({
  project_id: t.Optional(t.String({ format: 'uuid' })),
  organization_level: t.Optional(
    t.Boolean({ description: 'Set to true to create an organization-level rule', writeOnly: true }),
  ),
  retention: t.UnionEnum(['short_14d', 'base_60d', 'extended_400d', 'unlimited'], {
    default: undefined,
  }),
  apply_to_past: t.Optional(t.Boolean()),
})

export const RetentionRulePagePublicSchema = t.Object({
  content: t.Optional(t.Array(RetentionRulePublicSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ServiceTogglesConfigSchema = t.Object({
  pythonEvaluatorEnabled: t.Boolean(),
  traceThreadPythonEvaluatorEnabled: t.Boolean(),
  spanLlmAsJudgeEnabled: t.Boolean(),
  spanUserDefinedMetricPythonEnabled: t.Boolean(),
  guardrailsEnabled: t.Boolean(),
  guardrailsValidationsEnabled: t.Boolean(),
  guardrailsTrainingEnabled: t.Boolean(),
  opikAIEnabled: t.Boolean(),
  alertsEnabled: t.Boolean(),
  welcomeWizardEnabled: t.Boolean(),
  exportEnabled: t.Boolean(),
  costIntelligenceEnabled: t.Boolean(),
  modelPricesEnabled: t.Boolean(),
  datasetVersioningEnabled: t.Boolean(),
  datasetExportEnabled: t.Boolean(),
  demoDataEnabled: t.Boolean(),
  openaiProviderEnabled: t.Boolean(),
  anthropicProviderEnabled: t.Boolean(),
  geminiProviderEnabled: t.Boolean(),
  openrouterProviderEnabled: t.Boolean(),
  vertexaiProviderEnabled: t.Boolean(),
  bedrockProviderEnabled: t.Boolean(),
  customllmProviderEnabled: t.Boolean(),
  ollamaProviderEnabled: t.Boolean(),
  ollieEnabled: t.Boolean(),
  agentInsightsEnabled: t.Boolean(),
  agentInsightsGuidanceEnabled: t.Boolean(),
  projectHomepageEnabled: t.Boolean(),
  annotationQueueAutomationEnabled: t.Boolean(),
  eventBridgeAlertsEnabled: t.Boolean(),
  defaultPageSize: t.Optional(t.Integer({ format: 'int32', minimum: 5, maximum: 100 })),
  customChartsEnabledForWorkspace: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  topicsEnabled: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const SpanUpdateSchema = t.Object({
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null and project_id not specified, Default Project is assumed',
    }),
  ),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'If null and project_name not specified, Default Project is assumed',
    }),
  ),
  trace_id: t.String({ format: 'uuid' }),
  parent_span_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringSchema),
  output: t.Optional(JsonListStringSchema),
  metadata: t.Optional(JsonListStringSchema),
  model: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  tags: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags',
    }),
  ),
  tags_to_add: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags to add' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags to add',
    }),
  ),
  tags_to_remove: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags to remove' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags to remove',
    }),
  ),
  usage: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  total_estimated_cost: t.Optional(t.Number({ minimum: 0 })),
  error_info: t.Optional(ErrorInfoSchema),
  ttft: t.Optional(t.Number({ format: 'double' })),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const SpanBatchUpdateSchema = t.Object(
  {
    ids: t.Array(
      t.String({ format: 'uuid', description: 'List of span IDs to update (max 1000)' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'List of span IDs to update (max 1000)',
      },
    ),
    update: SpanUpdateSchema,
    merge_tags: t.Optional(
      t.Boolean({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      }),
    ),
  },
  { description: 'Request to batch update multiple spans' },
)

export const SpanWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  parent_span_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringWriteSchema),
  output: t.Optional(JsonListStringWriteSchema),
  metadata: t.Optional(JsonListStringWriteSchema),
  model: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  usage: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  error_info: t.Optional(ErrorInfoWriteSchema),
  last_updated_at: t.Optional(t.Date()),
  total_estimated_cost: t.Optional(t.Number({ minimum: 0 })),
  total_estimated_cost_version: t.Optional(t.String()),
  ttft: t.Optional(
    t.Number({ format: 'double', description: 'Time to first token in milliseconds' }),
  ),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const SpanBatchSchema = t.Object({
  spans: t.Array(SpanSchema, { minItems: 1, maxItems: 1000 }),
})

export const SpanBatchWriteSchema = t.Object({
  spans: t.Array(SpanWriteSchema, { minItems: 1, maxItems: 1000 }),
})

export const DeleteFeedbackScoreSchema = t.Object({
  name: t.String({ minLength: 1 }),
  author: t.Optional(t.String()),
  source_queue_id: t.Optional(t.String({ format: 'uuid' })),
})

export const ValueEntryPublicSchema = t.Object(
  {
    value: t.Optional(t.Number()),
    reason: t.Optional(t.String()),
    category_name: t.Optional(t.String()),
    source: t.Optional(t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined })),
    last_updated_at: t.Optional(t.Date()),
    span_type: t.Optional(t.String()),
    span_id: t.Optional(t.String()),
    source_queue_id: t.Optional(t.String()),
    author: t.Optional(t.String()),
  },
  { readOnly: true },
)

export const FeedbackScorePublicSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    category_name: t.Optional(t.String()),
    value: t.Number({ minimum: -1000000000, maximum: 1000000000 }),
    reason: t.Optional(t.String()),
    source: t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined }),
    source_queue_id: t.Optional(t.String({ format: 'uuid' })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
    value_by_author: t.ReadonlyOptional(
      t.Record(t.String(), ValueEntryPublicSchema, { readOnly: true }),
    ),
  },
  {
    description: 'Aggregated feedback scores from all spans in this trace, averaged by score name',
    readOnly: true,
  },
)

export const SpanPublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  project_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  parent_span_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringPublicSchema),
  output: t.Optional(JsonListStringPublicSchema),
  metadata: t.Optional(JsonListStringPublicSchema),
  model: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  usage: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  error_info: t.Optional(ErrorInfoPublicSchema),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.Optional(t.Date()),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScorePublicSchema, { readOnly: true })),
  comments: t.ReadonlyOptional(t.Array(CommentPublicSchema, { readOnly: true })),
  total_estimated_cost: t.Optional(t.Number({ minimum: 0 })),
  total_estimated_cost_version: t.Optional(t.String()),
  duration: t.ReadonlyOptional(
    t.Number({
      format: 'double',
      description:
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      readOnly: true,
    }),
  ),
  ttft: t.Optional(
    t.Number({ format: 'double', description: 'Time to first token in milliseconds' }),
  ),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const SpanPagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(SpanPublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const FeedbackScoreBatchItemSchema = t.Object({
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  category_name: t.Optional(t.String()),
  value: t.Number({ minimum: -1000000000, maximum: 1000000000 }),
  reason: t.Optional(t.String()),
  source: t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined }),
  author: t.Optional(t.String()),
  source_queue_id: t.Optional(t.String({ format: 'uuid' })),
  id: t.String({ format: 'uuid' }),
})

export const FeedbackScoreBatchSchema = t.Object({
  scores: t.Array(FeedbackScoreBatchItemSchema, { minItems: 1, maxItems: 1000 }),
})

export const SpanSearchStreamRequestPublicSchema = t.Object({
  trace_id: t.Optional(t.String({ format: 'uuid' })),
  project_name: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
  filters: t.Optional(t.Array(SpanFilterPublicSchema)),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2000,
      description: 'Max number of spans to be streamed',
      default: 500,
    }),
  ),
  last_retrieved_id: t.Optional(t.String({ format: 'uuid' })),
  truncate: t.Optional(
    t.Boolean({
      description: 'Truncate image included in either input, output or metadata',
      default: true,
    }),
  ),
  exclude: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { description: 'Fields to exclude from the response', default: undefined },
      ),
      { uniqueItems: true, description: 'Fields to exclude from the response' },
    ),
  ),
  from_time: t.Optional(
    t.Date({ description: 'Filter spans created from this time (ISO-8601 format).' }),
  ),
  to_time: t.Optional(
    t.Date({
      description:
        "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
    }),
  ),
})

export const ExistenceResponseSchema = t.Object({
  exists: t.Optional(
    t.Boolean({
      description: 'Whether the project has at least one matching entity for the given scope',
    }),
  ),
})

export const AttemptSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['running', 'failed'], {
        description: 'running: the run started and has not ended. failed: it ended without saving',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "collecting only: the project's newest run when it is running or failed; omitted when it saved or there is none. The runbook's 'Reading topics' section tells the collecting cases apart",
  },
)

export const DayCountSchema = t.Object(
  {
    day: t.Optional(t.Date({ description: 'A UTC date' })),
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Traces created on the day',
      }),
    ),
  },
  { description: 'One entry per day of the window, oldest first, today last' },
)

export const OtherStatsSchema = t.Object(
  {
    series: t.Optional(
      t.Array(DayCountSchema, {
        description: 'One entry per day of the window, oldest first, today last',
      }),
    ),
  },
  {
    description:
      "ready only: the traces per day with no topic, or with a topic that is no longer live. Add it to the topics' series for the project's total per day",
  },
)

export const TopicStatsSchema = t.Object(
  {
    id: t.Optional(
      t.String({ format: 'uuid', description: 'The topic id, the value the traces filter uses' }),
    ),
    name: t.Optional(t.String({ description: "The topic's name" })),
    definition: t.Optional(t.String({ description: "What the topic's traces are about" })),
    born: t.Optional(
      t.Date({
        description:
          "The UTC date the topic was made: for a discovery run's topics, the day the run started",
      }),
    ),
    is_new: t.Optional(
      t.Boolean({ description: "Born after the project's discovery run, in the last 7 days" }),
    ),
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Traces of the topic in the window',
      }),
    ),
    share: t.Optional(
      t.Number({ format: 'double', description: 'count / total_traces, from 0 to 1, not rounded' }),
    ),
    rank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '1-based: topics by count, most first, then the earlier born, then the id',
      }),
    ),
    series: t.Optional(
      t.Array(DayCountSchema, {
        description: 'One entry per day of the window, oldest first, today last',
      }),
    ),
  },
  { description: 'The live topics in rank order; empty unless ready' },
)

export const ProjectTopicsSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(['disabled', 'collecting', 'ready', 'too_large'], {
      description:
        'disabled: the workspace is not opted in to topics. collecting: the project has no topics yet. ready: topics with counts. too_large: the project has too many traces in the window to count; a retry answers the same',
      default: undefined,
    }),
  ),
  today: t.Optional(t.Date({ description: "The UTC date of the request, the window's last day" })),
  window_from: t.Optional(t.Date({ description: "The window's first UTC day, inclusive" })),
  last_run_at: t.Optional(
    t.Date({
      description:
        "When the project's last saved run (a discovery run or a nightly update) finished; omitted before the first one",
    }),
  ),
  attempt: t.Optional(AttemptSchema),
  vectors_in_window: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'collecting only: traces with a vector in the window',
    }),
  ),
  min_vectors: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'collecting only: traces with a vector the discovery run needs',
    }),
  ),
  total_traces: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'ready only: traces with a topic in the window, Other included',
    }),
  ),
  labelled_from: t.Optional(
    t.Date({
      description:
        'ready only: the first day in the window with a labelled trace; earlier days are 0 because nothing was labelled. Omitted when the window has none',
    }),
  ),
  topics: t.Optional(
    t.Array(TopicStatsSchema, { description: 'The live topics in rank order; empty unless ready' }),
  ),
  other: t.Optional(OtherStatsSchema),
})

export const TraceUpdateSchema = t.Object({
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null and project_id not specified, Default Project is assumed',
    }),
  ),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'If null and project_name not specified, Default Project is assumed',
    }),
  ),
  name: t.Optional(t.String()),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringSchema),
  output: t.Optional(JsonListStringSchema),
  metadata: t.Optional(JsonListStringSchema),
  tags: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags',
    }),
  ),
  tags_to_add: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags to add' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags to add',
    }),
  ),
  tags_to_remove: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100, description: 'Tags to remove' }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
      description: 'Tags to remove',
    }),
  ),
  error_info: t.Optional(ErrorInfoSchema),
  thread_id: t.Optional(t.String()),
  ttft: t.Optional(t.Number({ format: 'double' })),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const TraceBatchUpdateSchema = t.Object(
  {
    ids: t.Array(
      t.String({ format: 'uuid', description: 'List of trace IDs to update (max 1000)' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'List of trace IDs to update (max 1000)',
      },
    ),
    update: TraceUpdateSchema,
    merge_tags: t.Optional(
      t.Boolean({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      }),
    ),
  },
  { description: 'Request to batch update multiple traces' },
)

export const TraceThreadUpdateSchema = t.Object({
  tags: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100 }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
    }),
  ),
  tags_to_add: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100 }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
    }),
  ),
  tags_to_remove: t.Optional(
    t.Array(t.String({ minLength: 0, maxLength: 100 }), {
      minItems: 0,
      maxItems: 50,
      uniqueItems: true,
    }),
  ),
})

export const TraceThreadBatchUpdateSchema = t.Object(
  {
    ids: t.Array(
      t.String({ format: 'uuid', description: 'List of thread model IDs to update (max 1000)' }),
      {
        minItems: 1,
        maxItems: 1000,
        uniqueItems: true,
        description: 'List of thread model IDs to update (max 1000)',
      },
    ),
    update: TraceThreadUpdateSchema,
    merge_tags: t.Optional(
      t.Boolean({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      }),
    ),
  },
  { description: 'Request to batch update multiple trace threads' },
)

export const TraceThreadBatchIdentifierSchema = t.Object({
  project_name: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  thread_id: t.Optional(t.String()),
  thread_ids: t.Optional(
    t.Array(t.String({ minLength: 1 }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
  ),
})

export const TraceWriteSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  name: t.Optional(t.String()),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringWriteSchema),
  output: t.Optional(JsonListStringWriteSchema),
  metadata: t.Optional(JsonListStringWriteSchema),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  error_info: t.Optional(ErrorInfoWriteSchema),
  last_updated_at: t.Optional(t.Date()),
  ttft: t.Optional(
    t.Number({ format: 'double', description: 'Time to first token in milliseconds' }),
  ),
  thread_id: t.Optional(t.String()),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const TraceBatchSchema = t.Object({
  traces: t.Array(TraceSchema, { minItems: 1, maxItems: 1000 }),
})

export const TraceBatchWriteSchema = t.Object({
  traces: t.Array(TraceWriteSchema, { minItems: 1, maxItems: 1000 }),
})

export const DeleteThreadFeedbackScoresSchema = t.Object({
  project_name: t.String({ minLength: 1 }),
  thread_id: t.String({ minLength: 1 }),
  names: t.Array(t.String({ minLength: 1 }), { minItems: 1, maxItems: 1000, uniqueItems: true }),
  author: t.Optional(t.String()),
  source_queue_id: t.Optional(t.String({ format: 'uuid' })),
})

export const DeleteTraceThreadsSchema = t.Object({
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, project_id must be provided',
    }),
  ),
  project_id: t.Optional(
    t.String({ format: 'uuid', description: 'If null, project_name must be provided' }),
  ),
  thread_ids: t.Array(t.String({ minLength: 1 }), { minItems: 1, maxItems: 1000 }),
})

export const BatchDeleteByProjectSchema = t.Object({
  ids: t.Array(t.String({ format: 'uuid', description: 'Ids of the traces to delete' }), {
    minItems: 1,
    maxItems: 1000,
    uniqueItems: true,
    description: 'Ids of the traces to delete',
  }),
  project_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "Optional. Scopes the deletion to this project. When omitted, each trace's owning project is resolved automatically and the trace is deleted under its full key, so a trace can be deleted without knowing its project.",
    }),
  ),
})

export const AnnotationQueueReferencePublicSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Annotation queue ID' }),
    name: t.String({ description: 'Annotation queue name' }),
  },
  { description: 'Annotation queue reference with ID and name', readOnly: true },
)

export const CheckPublicSchema = t.Object({
  name: t.Optional(
    t.UnionEnum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'], {
      default: undefined,
    }),
  ),
  result: t.Optional(t.UnionEnum(['passed', 'failed'], { default: undefined })),
})

export const ExperimentItemReferencePublicSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Experiment ID' }),
    name: t.String({ description: 'Experiment name' }),
    dataset_id: t.String({ format: 'uuid', description: 'Dataset ID' }),
    dataset_item_id: t.String({ format: 'uuid', description: 'Dataset Item ID' }),
  },
  {
    description: 'Experiment reference with ID, name, dataset ID, and dataset item ID',
    readOnly: true,
  },
)

export const GuardrailsValidationPublicSchema = t.Object(
  {
    span_id: t.Optional(t.String({ format: 'uuid' })),
    checks: t.Optional(t.Array(CheckPublicSchema)),
  },
  { readOnly: true },
)

export const TracePublicSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  project_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.Optional(t.String()),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  input: t.Optional(JsonListStringPublicSchema),
  output: t.Optional(JsonListStringPublicSchema),
  metadata: t.Optional(JsonListStringPublicSchema),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  error_info: t.Optional(ErrorInfoPublicSchema),
  usage: t.ReadonlyOptional(
    t.Record(
      t.String(),
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
      { readOnly: true },
    ),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_updated_at: t.Optional(t.Date()),
  created_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  last_updated_by: t.ReadonlyOptional(t.String({ readOnly: true })),
  feedback_scores: t.ReadonlyOptional(t.Array(FeedbackScorePublicSchema, { readOnly: true })),
  span_feedback_scores: t.ReadonlyOptional(
    t.Array(FeedbackScorePublicSchema, {
      description:
        'Aggregated feedback scores from all spans in this trace, averaged by score name',
      readOnly: true,
    }),
  ),
  comments: t.ReadonlyOptional(t.Array(CommentPublicSchema, { readOnly: true })),
  guardrails_validations: t.ReadonlyOptional(
    t.Array(GuardrailsValidationPublicSchema, { readOnly: true }),
  ),
  total_estimated_cost: t.ReadonlyOptional(t.Number({ readOnly: true })),
  span_count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  duration: t.ReadonlyOptional(
    t.Number({
      format: 'double',
      description:
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      readOnly: true,
    }),
  ),
  ttft: t.Optional(
    t.Number({ format: 'double', description: 'Time to first token in milliseconds' }),
  ),
  thread_id: t.Optional(t.String()),
  visibility_mode: t.ReadonlyOptional(
    t.UnionEnum(['default', 'hidden'], { readOnly: true, default: undefined }),
  ),
  llm_span_count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  has_tool_spans: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  providers: t.ReadonlyOptional(
    t.Array(
      t.String({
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
  experiment: t.Optional(ExperimentItemReferencePublicSchema),
  annotation_queues: t.ReadonlyOptional(
    t.Array(AnnotationQueueReferencePublicSchema, {
      description: 'Annotation queues this trace is currently an item of',
      readOnly: true,
    }),
  ),
  source: t.Optional(
    t.UnionEnum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'], {
      default: undefined,
    }),
  ),
  environment: t.Optional(t.String({ minLength: 0, maxLength: 150 })),
})

export const TraceThreadSchema = t.Object({
  id: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  thread_model_id: t.Optional(t.String({ format: 'uuid' })),
  start_time: t.Optional(t.Date()),
  end_time: t.Optional(t.Date()),
  duration: t.Optional(t.Number({ format: 'double' })),
  first_message: t.Optional(JsonListStringSchema),
  last_message: t.Optional(JsonListStringSchema),
  feedback_scores: t.Optional(t.Array(FeedbackScoreSchema)),
  status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
  number_of_messages: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_estimated_cost: t.Optional(t.Number()),
  usage: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ),
  comments: t.Optional(t.Array(CommentSchema)),
  tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  annotation_queues: t.ReadonlyOptional(
    t.Array(AnnotationQueueReferenceSchema, {
      description: 'Annotation queues this thread is currently an item of',
      readOnly: true,
    }),
  ),
  last_updated_at: t.Optional(t.Date()),
  last_updated_by: t.Optional(t.String()),
  created_by: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  environment: t.Optional(t.String()),
})

export const TraceThreadIdentifierSchema = t.Object({
  project_name: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  thread_id: t.String({ minLength: 1 }),
  truncate: t.Optional(t.Boolean()),
})

export const TraceThreadPageSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(TraceThreadSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const TracePagePublicSchema = t.Object({
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  content: t.Optional(t.Array(TracePublicSchema)),
  sortableBy: t.Optional(t.Array(t.String())),
})

export const FeedbackScoreBatchItemThreadSchema = t.Object({
  project_name: t.Optional(
    t.String({
      pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
      minLength: 0,
      maxLength: 150,
      description: 'If null, the default project is used',
    }),
  ),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  category_name: t.Optional(t.String()),
  value: t.Number({ minimum: -1000000000, maximum: 1000000000 }),
  reason: t.Optional(t.String()),
  source: t.UnionEnum(['ui', 'sdk', 'online_scoring'], { default: undefined }),
  author: t.Optional(t.String()),
  source_queue_id: t.Optional(t.String({ format: 'uuid' })),
  thread_id: t.String({ minLength: 1 }),
})

export const FeedbackScoreBatchThreadSchema = t.Object({
  scores: t.Array(FeedbackScoreBatchItemThreadSchema, { minItems: 1, maxItems: 1000 }),
})

export const TraceThreadSearchStreamRequestSchema = t.Object({
  project_name: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  filters: t.Optional(t.Array(TraceThreadFilterSchema)),
  last_retrieved_thread_model_id: t.Optional(t.String({ format: 'uuid' })),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2000,
      description: 'Max number of trace thread to be streamed',
      default: 500,
    }),
  ),
  truncate: t.Optional(
    t.Boolean({
      description: 'Truncate input, output and metadata to slim payloads',
      default: true,
    }),
  ),
  strip_attachments: t.Optional(
    t.Boolean({
      description:
        'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
      default: false,
    }),
  ),
  from_time: t.Optional(
    t.Date({ description: 'Filter trace threads created from this time (ISO-8601 format).' }),
  ),
  to_time: t.Optional(
    t.Date({
      description:
        "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
    }),
  ),
})

export const TraceSearchStreamRequestPublicSchema = t.Object({
  project_name: t.Optional(t.String()),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  filters: t.Optional(t.Array(TraceFilterPublicSchema)),
  last_retrieved_id: t.Optional(t.String({ format: 'uuid' })),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2000,
      description: 'Max number of traces to be streamed',
      default: 500,
    }),
  ),
  truncate: t.Optional(
    t.Boolean({
      description: 'Truncate input, output and metadata to slim payloads',
      default: true,
    }),
  ),
  strip_attachments: t.Optional(
    t.Boolean({
      description:
        'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
      default: false,
    }),
  ),
  exclude: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { description: 'Fields to exclude from the response', default: undefined },
      ),
      { uniqueItems: true, description: 'Fields to exclude from the response' },
    ),
  ),
  from_time: t.Optional(
    t.Date({ description: 'Filter traces created from this time (ISO-8601 format).' }),
  ),
  to_time: t.Optional(
    t.Date({
      description:
        "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
    }),
  ),
})

export const ViewInputSchema = t.Object(
  {
    kind: t.Literal('query', { description: 'Source type' }),
    query_id: t.String({ minLength: 0, maxLength: 150, description: 'The saved query to run' }),
    columns: t.Optional(
      t.Record(
        t.String(),
        t.String({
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
    description:
      'A data source of a view; the host resolves it and passes the result under the input name',
  },
)

export const ViewVersionSchema = t.Object(
  {
    view_id: t.Optional(t.String({ format: 'uuid' })),
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    author: t.Optional(t.UnionEnum(['user', 'ollie', 'agent'], { default: undefined })),
    summary: t.Optional(t.String()),
    type: t.Optional(t.Literal('html')),
    engine_version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'HTML contract version the view was written against',
      }),
    ),
    inputs: t.Optional(t.Record(t.String(), ViewInputSchema)),
    libraries: t.Optional(
      t.Array(
        t.String({
          description: 'Libraries the host loads before the view runs; omitted when it uses none',
        }),
        {
          uniqueItems: true,
          description: 'Libraries the host loads before the view runs; omitted when it uses none',
        },
      ),
    ),
    html: t.Optional(t.String()),
    created_at: t.Optional(t.Date()),
    created_by: t.Optional(t.String()),
  },
  { description: 'An immutable version of a view' },
)

export const ViewSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    area: t.Optional(t.Literal('widget')),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    current_version: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    created_at: t.Optional(t.Date()),
    created_by: t.Optional(t.String()),
    last_updated_at: t.Optional(t.Date()),
    last_updated_by: t.Optional(t.String()),
    version: t.Optional(ViewVersionSchema),
  },
  { description: 'A generated view and the version that renders' },
)

export const ViewCreateSchema = t.Object({
  area: t.Literal('widget', {
    description: 'The content area the view is written for; fixed after creation',
  }),
  name: t.String({ minLength: 0, maxLength: 150 }),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
  summary: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 500,
      description: 'What the first version shows, one line',
    }),
  ),
  author: t.Optional(
    t.UnionEnum(['user', 'ollie', 'agent'], {
      description: 'Who produced the version: user (default), ollie or agent. Informational only',
      default: undefined,
    }),
  ),
  type: t.Literal('html', { description: 'View type' }),
  engine_version: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: 'HTML contract version the view was written against',
  }),
  libraries: t.Optional(
    t.Array(
      t.String({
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
  inputs: t.Record(t.String(), ViewInputSchema, {
    minProperties: 1,
    description:
      'Input name to data source, one or several; the view receives one data object with a key per input',
  }),
  html: t.String({
    minLength: 0,
    maxLength: 1000000,
    description: 'The view: HTML, CSS and script rendered in a sandboxed iframe',
  }),
})

export const ViewVersionCreateSchema = t.Object({
  summary: t.Optional(
    t.String({ minLength: 0, maxLength: 500, description: 'What changed, one line' }),
  ),
  author: t.Optional(
    t.UnionEnum(['user', 'ollie', 'agent'], {
      description: 'Who produced the version: user (default), ollie or agent. Informational only',
      default: undefined,
    }),
  ),
  type: t.Literal('html', { description: 'View type' }),
  engine_version: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: 'HTML contract version the view was written against',
  }),
  libraries: t.Optional(
    t.Array(
      t.String({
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
  inputs: t.Record(t.String(), ViewInputSchema, {
    minProperties: 1,
    description:
      'Input name to data source, one or several; the view receives one data object with a key per input',
  }),
  html: t.String({
    minLength: 0,
    maxLength: 1000000,
    description: 'The view: HTML, CSS and script rendered in a sandboxed iframe',
  }),
})

export const ViewVersionSummarySchema = t.Object(
  {
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    author: t.Optional(t.UnionEnum(['user', 'ollie', 'agent'], { default: undefined })),
    summary: t.Optional(
      t.String({ description: 'Change summary; omitted when the author gave none' }),
    ),
    created_at: t.Optional(t.Date()),
    created_by: t.Optional(t.String()),
  },
  { description: 'A version of a view without its HTML' },
)

export const ViewVersionPageSchema = t.Object(
  {
    content: t.Optional(t.Array(ViewVersionSummarySchema)),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of versions in this page',
      }),
    ),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: "A page of a view's versions, newest first" },
)

export const ViewCurrentVersionSchema = t.Object(
  {
    version: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      description: 'An existing version number of the view, starting at 1',
    }),
  },
  { description: 'The version to make current' },
)

export const ViewUpdateSchema = t.Object({
  name: t.Optional(
    t.String({ pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$', minLength: 0, maxLength: 150 }),
  ),
  description: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1000,
      description: 'Omit to keep the description; an empty or blank string clears it',
    }),
  ),
})

export const WelcomeWizardTrackingSchema = t.Object({
  completed: t.Optional(
    t.Boolean({ description: 'Whether the welcome wizard has been completed' }),
  ),
})

export const WelcomeWizardSubmissionSchema = t.Object({
  role: t.Optional(t.String({ minLength: 0, maxLength: 100, description: 'Optional user role' })),
  integrations: t.Optional(
    t.Array(t.String({ description: 'List of integrations the user selected' }), {
      description: 'List of integrations the user selected',
    }),
  ),
  email: t.Optional(
    t.String({ format: 'email', minLength: 0, maxLength: 255, description: 'Optional user email' }),
  ),
  join_beta_program: t.Optional(
    t.Boolean({ description: 'Whether user wants to join beta programs' }),
  ),
})

export const PermissionSchema = t.Object({
  permissionName: t.Optional(t.String()),
  permissionValue: t.Optional(t.String()),
})

export const WorkspaceUserPermissionsSchema = t.Object({
  userName: t.Optional(t.String()),
  workspaceName: t.Optional(t.String()),
  permissions: t.Optional(t.Array(PermissionSchema)),
})

export const WorkspaceMetricsSummaryRequestSchema = t.Object({
  project_ids: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
  interval_start: t.Date(),
  interval_end: t.Date(),
  start_before_end: t.Optional(t.Boolean()),
})

export const DataPointDoubleSchema = t.Object({
  time: t.Date(),
  value: t.Optional(t.Number({ format: 'double' })),
})

export const WorkspaceMetricResponseSchema = t.Object({
  results: t.Optional(t.Array(ResultSchema)),
})

export const WorkspaceMetricRequestSchema = t.Object({
  project_ids: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
  name: t.Optional(t.String()),
  interval_start: t.Date(),
  interval_end: t.Date(),
  start_before_end: t.Optional(t.Boolean()),
})

export const WorkspaceConfigurationSchema = t.Object({
  timeout_to_mark_thread_as_inactive: t.Optional(
    t.String({
      description:
        'Duration in ISO-8601 format (e.g., PT30M for 30 minutes, PT2H for 2 hours, P1D for 1 day). Minimum precision supported is seconds, please use a duration with seconds precision or higher. Also, the max duration allowed is 7 days.',
    }),
  ),
  truncation_on_tables: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Enable or disable data truncation in table views. When disabled, the frontend will limit pagination to prevent performance issues. Default: true (truncation enabled).',
    }),
  ),
  color_map: t.Optional(
    t.Record(
      t.String(),
      t.String({
        description:
          'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
      }),
      {
        description:
          'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
      },
    ),
  ),
})

export const BreakdownConfigSchema = t.Object({
  field: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
        default: undefined,
      },
    ),
  ),
  metadata_key: t.Optional(t.String()),
  sub_metric: t.Optional(t.String()),
})

export const WorkspaceSpanMetricRequestSchema = t.Object({
  project_ids: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
  metric_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  interval: t.Optional(t.UnionEnum(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'], { default: undefined })),
  breakdown: t.Optional(BreakdownConfigSchema),
  filters: t.Optional(t.Array(SpanFilterSchema)),
  interval_start: t.Date(),
  interval_end: t.Optional(t.Date()),
  start_before_end: t.Optional(t.Boolean()),
})

export const WorkspaceTokenUsageNamesRequestSchema = t.Object({
  project_ids: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
})

export const WorkspaceMetricsSummaryResponseSchema = t.Object({
  results: t.Optional(t.Array(ResultSchema)),
})
