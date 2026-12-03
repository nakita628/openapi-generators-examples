import * as z from 'zod'

export const ConsentResponseSchema = z
  .object({ redirect_to: z.string().exactOptional() })
  .meta({ ref: 'ConsentResponse' })

export type ConsentResponse = z.infer<typeof ConsentResponseSchema>

export const ConsentRequestSchema = z
  .object({
    client_id: z.string().min(1),
    redirect_uri: z.string().min(1),
    code_challenge: z.string().min(1),
    code_challenge_method: z.string().regex(/S256/).min(1),
    resource: z.string().min(1),
    state: z.string().exactOptional(),
    workspace_id: z.string().exactOptional(),
    workspace_name: z.string().exactOptional(),
    csrf: z.string().exactOptional(),
  })
  .meta({ ref: 'ConsentRequest' })

export type ConsentRequest = z.infer<typeof ConsentRequestSchema>

export const WorkspaceInfoSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    is_default: z.boolean().exactOptional(),
  })
  .meta({ ref: 'WorkspaceInfo' })

export type WorkspaceInfo = z.infer<typeof WorkspaceInfoSchema>

export const AuthorizeContextSchema = z
  .object({
    client_name: z.string().exactOptional(),
    client_logo_uri: z.string().exactOptional(),
    workspaces: z.array(WorkspaceInfoSchema).exactOptional(),
    csrf_token: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthorizeContext' })

export type AuthorizeContext = z.infer<typeof AuthorizeContextSchema>

export const AuthorizationServerMetadataSchema = z
  .object({
    issuer: z.string().exactOptional(),
    authorization_endpoint: z.string().exactOptional(),
    token_endpoint: z.string().exactOptional(),
    revocation_endpoint: z.string().exactOptional(),
    registration_endpoint: z.string().exactOptional(),
    response_types_supported: z.array(z.string()).exactOptional(),
    grant_types_supported: z.array(z.string()).exactOptional(),
    code_challenge_methods_supported: z.array(z.string()).exactOptional(),
    token_endpoint_auth_methods_supported: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'AuthorizationServerMetadata' })

export type AuthorizationServerMetadata = z.infer<typeof AuthorizationServerMetadataSchema>

export const ClientRegistrationResponseSchema = z
  .object({
    client_id: z.string().exactOptional(),
    client_id_issued_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    client_name: z.string().exactOptional(),
    logo_uri: z.string().exactOptional(),
    software_id: z.string().exactOptional(),
    software_version: z.string().exactOptional(),
    client_uri: z.string().exactOptional(),
    redirect_uris: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    token_endpoint_auth_method: z.string().exactOptional(),
    grant_types: z.array(z.string()).exactOptional(),
    response_types: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ClientRegistrationResponse' })

export type ClientRegistrationResponse = z.infer<typeof ClientRegistrationResponseSchema>

export const ClientRegistrationRequestSchema = z
  .object({
    client_name: z.string().min(0).max(255),
    redirect_uris: z
      .array(z.string().min(0).max(2048))
      .min(0)
      .max(10)
      .refine((val) => new Set(val).size === val.length),
    logo_uri: z.string().exactOptional(),
    software_id: z.string().exactOptional(),
    software_version: z.string().exactOptional(),
    client_uri: z.string().exactOptional(),
  })
  .meta({ ref: 'ClientRegistrationRequest' })

export type ClientRegistrationRequest = z.infer<typeof ClientRegistrationRequestSchema>

export const TokenResponseSchema = z
  .object({
    access_token: z.string().exactOptional(),
    refresh_token: z.string().exactOptional(),
    token_type: z.string().exactOptional(),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    workspace_id: z.string().exactOptional(),
    workspace_name: z.string().exactOptional(),
  })
  .meta({ ref: 'TokenResponse' })

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const OAuthErrorSchema = z
  .object({ error: z.string().exactOptional(), error_description: z.string().exactOptional() })
  .meta({ ref: 'OAuthError' })

export type OAuthError = z.infer<typeof OAuthErrorSchema>

export const ValidatedTokenSchema = z
  .object({
    user_name: z.string().exactOptional(),
    workspace_id: z.string().exactOptional(),
    workspace_name: z.string().exactOptional(),
    resource: z.string().exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ValidatedToken' })

export type ValidatedToken = z.infer<typeof ValidatedTokenSchema>

export const ResponseSchema = z
  .object({
    enrolled: z.int32().exactOptional(),
    cleared: z.int32().exactOptional(),
    unknown_project_ids: z
      .array(z.uuid().meta({ description: 'Ids that match no project' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Ids that match no project' })
      .exactOptional(),
    already_run_project_ids: z
      .array(
        z
          .uuid()
          .meta({
            description: 'Ids whose automatic run already happened, so enrolling has no effect',
          }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Ids whose automatic run already happened, so enrolling has no effect' })
      .exactOptional(),
    reset_project_ids: z
      .array(
        z
          .uuid()
          .meta({
            description:
              'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
          }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Response' })

export type Response = z.infer<typeof ResponseSchema>

export const RequestSchema = z
  .object({
    enrolled: z
      .boolean()
      .meta({ description: 'True enrols the given projects, false clears their enrolment' }),
    project_ids: z.array(z.uuid()).min(0).max(500),
  })
  .meta({ ref: 'Request' })

export type Request = z.infer<typeof RequestSchema>

export const JsonNodeSchema = z.object({}).meta({ ref: 'JsonNode' })

export type JsonNode = z.infer<typeof JsonNodeSchema>

export const AnalyticsQueryResponseSchema = z
  .object({ results: z.array(JsonNodeSchema).exactOptional() })
  .meta({ ref: 'AnalyticsQueryResponse' })

export type AnalyticsQueryResponse = z.infer<typeof AnalyticsQueryResponseSchema>

export const ErrorMessageSchema = z
  .object({
    code: z.int32().exactOptional(),
    message: z.string().exactOptional(),
    details: z.string().exactOptional(),
  })
  .meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const AnalyticsQueryRequestSchema = z
  .object({
    query: z
      .string()
      .min(1)
      .meta({
        description:
          'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
      }),
  })
  .meta({ ref: 'AnalyticsQueryRequest' })

export type AnalyticsQueryRequest = z.infer<typeof AnalyticsQueryRequestSchema>

export const ScopedAnalyticsQueryRequestSchema = z
  .object({
    query: z
      .string()
      .min(0)
      .max(65536)
      .meta({
        description:
          'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
      }),
    project_id: z
      .uuid()
      .meta({ description: 'Restrict query to this project. Omit to query the whole workspace.' })
      .exactOptional(),
  })
  .meta({ ref: 'ScopedAnalyticsQueryRequest' })

export type ScopedAnalyticsQueryRequest = z.infer<typeof ScopedAnalyticsQueryRequestSchema>

export const DashboardSavedQuerySchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description: 'Project the query is bounded to. Omit for every project in the workspace.',
      })
      .exactOptional(),
    sql: z.string().min(0).max(65536),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DashboardSavedQuery' })

export type DashboardSavedQuery = z.infer<typeof DashboardSavedQuerySchema>

export const WorkspaceProjectNameSchema = z
  .object({
    workspace_id: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'WorkspaceProjectName' })

export type WorkspaceProjectName = z.infer<typeof WorkspaceProjectNameSchema>

export const UsageProjectsResponseSchema = z
  .object({ projects: z.array(WorkspaceProjectNameSchema).exactOptional() })
  .meta({ ref: 'UsageProjectsResponse' })

export type UsageProjectsResponse = z.infer<typeof UsageProjectsResponseSchema>

export const UsageProjectsRequestSchema = z
  .object({
    workspace_ids: z
      .array(z.string().min(1))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
    project_ids: z
      .array(z.uuid())
      .min(0)
      .max(100)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().min(0).max(150).exactOptional(),
    limit: z.int32().min(1).max(1000).exactOptional(),
  })
  .meta({ ref: 'UsageProjectsRequest' })

export type UsageProjectsRequest = z.infer<typeof UsageProjectsRequestSchema>

export const BiInformationSchema = z
  .object({
    workspace_id: z.string().exactOptional(),
    user: z.string().exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'BiInformation' })

export type BiInformation = z.infer<typeof BiInformationSchema>

export const BiInformationResponseSchema = z
  .object({ bi_information: z.array(BiInformationSchema).exactOptional() })
  .meta({ ref: 'BiInformationResponse' })

export type BiInformationResponse = z.infer<typeof BiInformationResponseSchema>

export const WorkspaceProjectUserCountSchema = z
  .object({
    workspace_id: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    project_name: z.string().exactOptional(),
    user: z.string().exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'WorkspaceProjectUserCount' })

export type WorkspaceProjectUserCount = z.infer<typeof WorkspaceProjectUserCountSchema>

export const UsageByWorkspaceProjectUserResponseSchema = z
  .object({ breakdown: z.array(WorkspaceProjectUserCountSchema).exactOptional() })
  .meta({ ref: 'UsageByWorkspaceProjectUserResponse' })

export type UsageByWorkspaceProjectUserResponse = z.infer<
  typeof UsageByWorkspaceProjectUserResponseSchema
>

export const WorkspaceSpansCountSchema = z
  .object({ workspace: z.string().exactOptional(), span_count: z.int32().exactOptional() })
  .meta({ ref: 'WorkspaceSpansCount' })

export type WorkspaceSpansCount = z.infer<typeof WorkspaceSpansCountSchema>

export const SpansCountResponseSchema = z
  .object({ workspaces_spans_count: z.array(WorkspaceSpansCountSchema).exactOptional() })
  .meta({ ref: 'SpansCountResponse' })

export type SpansCountResponse = z.infer<typeof SpansCountResponseSchema>

export const WorkspaceTraceCountSchema = z
  .object({ workspace: z.string().exactOptional(), trace_count: z.int32().exactOptional() })
  .meta({ ref: 'WorkspaceTraceCount' })

export type WorkspaceTraceCount = z.infer<typeof WorkspaceTraceCountSchema>

export const TraceCountResponseSchema = z
  .object({ workspaces_traces_count: z.array(WorkspaceTraceCountSchema).exactOptional() })
  .meta({ ref: 'TraceCountResponse' })

export type TraceCountResponse = z.infer<typeof TraceCountResponseSchema>

export const ErrorMessageWriteSchema = z
  .object({ errors: z.array(z.string()).exactOptional() })
  .meta({ ref: 'ErrorMessage_Write' })

export type ErrorMessageWrite = z.infer<typeof ErrorMessageWriteSchema>

export const AgentConfigValueWriteSchema = z
  .object({
    key: z.string().min(0).max(255),
    value: z.string().exactOptional(),
    type: z.enum(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
    description: z.string().exactOptional(),
  })
  .meta({ ref: 'AgentConfigValue_Write' })

export type AgentConfigValueWrite = z.infer<typeof AgentConfigValueWriteSchema>

export const AgentBlueprintWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    type: z.enum(['blueprint', 'mask']),
    description: z.string().min(0).max(255).exactOptional(),
    values: z.array(AgentConfigValueWriteSchema).min(1).max(250),
  })
  .meta({ ref: 'AgentBlueprint_Write' })

export type AgentBlueprintWrite = z.infer<typeof AgentBlueprintWriteSchema>

export const AgentConfigCreateWriteSchema = z
  .object({
    project_id: z
      .uuid()
      .meta({ description: 'Project ID. Either project_id or project_name must be provided' })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'Project name. Either project_id or project_name must be provided' })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Agent config ID. Generated automatically if not provided' })
      .exactOptional(),
    blueprint: AgentBlueprintWriteSchema,
  })
  .meta({ ref: 'AgentConfigCreate_Write' })

export type AgentConfigCreateWrite = z.infer<typeof AgentConfigCreateWriteSchema>

export const AgentConfigEnvSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    env_name: z.string().min(0).max(50),
    blueprint_id: z.uuid(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    ended_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AgentConfigEnv' })

export type AgentConfigEnv = z.infer<typeof AgentConfigEnvSchema>

export const AgentConfigEnvUpdateSchema = z
  .object({ project_id: z.uuid(), envs: z.array(AgentConfigEnvSchema).min(1).max(100) })
  .meta({ ref: 'AgentConfigEnvUpdate' })

export type AgentConfigEnvUpdate = z.infer<typeof AgentConfigEnvUpdateSchema>

export const AgentConfigValuePublicSchema = z
  .object({
    key: z.string().min(0).max(255),
    value: z.string().exactOptional(),
    type: z.enum(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
    description: z.string().exactOptional(),
  })
  .meta({ ref: 'AgentConfigValue_Public' })

export type AgentConfigValuePublic = z.infer<typeof AgentConfigValuePublicSchema>

export const AgentBlueprintPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().meta({ readOnly: true }).exactOptional(),
    type: z.enum(['blueprint', 'mask']),
    description: z.string().min(0).max(255).exactOptional(),
    envs: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    values: z.array(AgentConfigValuePublicSchema).min(1).max(250),
  })
  .meta({ ref: 'AgentBlueprint_Public' })

export type AgentBlueprintPublic = z.infer<typeof AgentBlueprintPublicSchema>

export const ErrorMessagePublicSchema = z
  .object({
    code: z.int32().exactOptional(),
    message: z.string().exactOptional(),
    details: z.string().exactOptional(),
  })
  .meta({ ref: 'ErrorMessage_Public' })

export type ErrorMessagePublic = z.infer<typeof ErrorMessagePublicSchema>

export const AgentConfigValueHistorySchema = z
  .object({
    key: z.string().min(0).max(255),
    value: z.string().exactOptional(),
    type: z.enum(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
    description: z.string().exactOptional(),
  })
  .meta({ ref: 'AgentConfigValue_History' })

export type AgentConfigValueHistory = z.infer<typeof AgentConfigValueHistorySchema>

export const AgentBlueprintHistorySchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().meta({ readOnly: true }).exactOptional(),
    type: z.enum(['blueprint', 'mask']),
    description: z.string().min(0).max(255).exactOptional(),
    envs: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    values: z.array(AgentConfigValueHistorySchema).min(1).max(250),
  })
  .meta({ ref: 'AgentBlueprint_History' })

export type AgentBlueprintHistory = z.infer<typeof AgentBlueprintHistorySchema>

export const BlueprintPageHistorySchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(AgentBlueprintHistorySchema).exactOptional(),
  })
  .meta({ ref: 'BlueprintPage_History' })

export type BlueprintPageHistory = z.infer<typeof BlueprintPageHistorySchema>

export const ErrorMessageHistorySchema = z
  .object({ errors: z.array(z.string()).exactOptional() })
  .meta({ ref: 'ErrorMessage_History' })

export type ErrorMessageHistory = z.infer<typeof ErrorMessageHistorySchema>

export const AgentConfigRemoveValuesSchema = z
  .object({
    project_id: z
      .uuid()
      .meta({ description: 'Project ID. Either project_id or project_name must be provided' })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'Project name. Either project_id or project_name must be provided' })
      .exactOptional(),
    keys: z
      .array(z.string().min(1))
      .min(0)
      .max(250)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'AgentConfigRemoveValues' })

export type AgentConfigRemoveValues = z.infer<typeof AgentConfigRemoveValuesSchema>

export const AgentConfigEnvSetByNameSchema = z
  .object({ blueprint_name: z.string() })
  .meta({ ref: 'AgentConfigEnvSetByName' })

export type AgentConfigEnvSetByName = z.infer<typeof AgentConfigEnvSetByNameSchema>

export const AgentInsightsJobSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_id: z.uuid().meta({ readOnly: true }),
    status: z.enum(['enabled', 'disabled']).meta({ readOnly: true }).exactOptional(),
    auto_first_run_enrolled: z.boolean().meta({ readOnly: true }).exactOptional(),
    auto_first_run_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_scan_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_failure_reason: z.string().meta({ readOnly: true }).exactOptional(),
    last_failure_detail: z.string().meta({ readOnly: true }).exactOptional(),
    last_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    guidance: z
      .string()
      .meta({ description: 'Project guidance sent to every run; null when none', readOnly: true })
      .exactOptional(),
    guidance_updated_by: z
      .string()
      .meta({ description: 'Who last saved the guidance', readOnly: true })
      .exactOptional(),
    guidance_updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the guidance was last saved', readOnly: true })
      .exactOptional(),
    guidance_version: z
      .int32()
      .meta({
        description: 'Bumped each time the guidance text changes; 0 = never saved',
        readOnly: true,
      })
      .exactOptional(),
    results_guidance_version: z
      .int32()
      .meta({
        description:
          'Guidance version the current results were produced with; null = no run since guidance existed',
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AgentInsightsJob' })

export type AgentInsightsJob = z.infer<typeof AgentInsightsJobSchema>

export const AgentInsightsJobUpdateSchema = z
  .object({
    status: z.enum(['enabled', 'disabled']).meta({ description: 'New status for the job' }),
  })
  .meta({ ref: 'AgentInsightsJobUpdate' })

export type AgentInsightsJobUpdate = z.infer<typeof AgentInsightsJobUpdateSchema>

export const AgentInsightsGuidanceUpdateSchema = z
  .object({
    guidance: z
      .string()
      .min(0)
      .max(5000)
      .meta({
        description: 'Project guidance for Agent Insights runs. Empty or whitespace-only clears it',
      }),
  })
  .meta({ ref: 'AgentInsightsGuidanceUpdate' })

export type AgentInsightsGuidanceUpdate = z.infer<typeof AgentInsightsGuidanceUpdateSchema>

export const AgentInsightsIssueSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cause: z.string().exactOptional(),
    suggested_fix: z.string().exactOptional(),
    status: z.enum(['open', 'resolved', 'closed']).exactOptional(),
    severity: z.enum(['critical', 'high', 'medium', 'low']).exactOptional(),
    traces_query: z.string().exactOptional(),
    total_occurrences: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'SUM(count) over the requested window' })
      .exactOptional(),
    latest_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Occurrences on the latest report day in the window only. The issue's description/cause narrate that most recent run, so this is the count consistent with them; totalOccurrences instead sums every day in the window.",
      })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'SUM(total_count) over the requested window' })
      .exactOptional(),
    users_impacted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'SUM(users_impacted) over the requested window' })
      .exactOptional(),
    total_users: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'SUM(total_users) over the requested window' })
      .exactOptional(),
    first_seen: z.iso
      .date()
      .meta({ description: 'MIN(report_day) in the requested window' })
      .exactOptional(),
    last_seen: z.iso
      .date()
      .meta({ description: 'MAX(report_day) in the requested window' })
      .exactOptional(),
    days_reported: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'COUNT(DISTINCT report_day) in the requested window' })
      .exactOptional(),
    close_note: z
      .string()
      .meta({
        description:
          "The team's reason for closing the issue as not useful; set only while status is closed",
      })
      .exactOptional(),
    status_changed_by: z
      .string()
      .meta({ description: 'Who last changed the status' })
      .exactOptional(),
    status_changed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the status was last changed' })
      .exactOptional(),
    created_by: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_updated_by: z.string().exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'AgentInsightsIssue' })

export type AgentInsightsIssue = z.infer<typeof AgentInsightsIssueSchema>

export const AgentInsightsIssuePageSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(AgentInsightsIssueSchema).exactOptional(),
  })
  .meta({ ref: 'AgentInsightsIssuePage' })

export type AgentInsightsIssuePage = z.infer<typeof AgentInsightsIssuePageSchema>

export const AgentInsightsIssueDetailSchema = z
  .object({
    report_day: z.iso.date().exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    users_impacted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total_users: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    metadata: JsonNodeSchema.exactOptional(),
  })
  .meta({
    description: 'Per-day breakdown within the requested window, ordered by report_day ascending',
  })
  .meta({ ref: 'AgentInsightsIssueDetail' })

export type AgentInsightsIssueDetail = z.infer<typeof AgentInsightsIssueDetailSchema>

export const AgentInsightsIssueWithDetailsSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    cause: z.string().exactOptional(),
    suggested_fix: z.string().exactOptional(),
    status: z.enum(['open', 'resolved', 'closed']).exactOptional(),
    severity: z.enum(['critical', 'high', 'medium', 'low']).exactOptional(),
    traces_query: z.string().exactOptional(),
    close_note: z
      .string()
      .meta({
        description:
          "The team's reason for closing the issue as not useful; set only while status is closed",
      })
      .exactOptional(),
    status_changed_by: z
      .string()
      .meta({ description: 'Who last changed the status' })
      .exactOptional(),
    status_changed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the status was last changed' })
      .exactOptional(),
    created_by: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_updated_by: z.string().exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    details: z
      .array(AgentInsightsIssueDetailSchema)
      .meta({
        description:
          'Per-day breakdown within the requested window, ordered by report_day ascending',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AgentInsightsIssueWithDetails' })

export type AgentInsightsIssueWithDetails = z.infer<typeof AgentInsightsIssueWithDetailsSchema>

export const ReportedIssueSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(0).max(255),
    description: z.string().exactOptional(),
    cause: z.string().exactOptional(),
    suggested_fix: z.string().exactOptional(),
    traces_query: z.string().exactOptional(),
    severity: z.enum(['critical', 'high', 'medium', 'low']),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    users_impacted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    total_users: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    metadata: JsonNodeSchema.exactOptional(),
  })
  .meta({ ref: 'ReportedIssue' })

export type ReportedIssue = z.infer<typeof ReportedIssueSchema>

export const AgentInsightsReportSchema = z
  .object({ project_id: z.uuid(), report_day: z.iso.date(), issues: z.array(ReportedIssueSchema) })
  .meta({ ref: 'AgentInsightsReport' })

export type AgentInsightsReport = z.infer<typeof AgentInsightsReportSchema>

export const AgentInsightsIssueUpdateSchema = z
  .object({
    project_id: z.uuid(),
    status: z.enum(['open', 'resolved', 'closed']),
    close_note: z
      .string()
      .min(0)
      .max(500)
      .meta({
        description:
          'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AgentInsightsIssueUpdate' })

export type AgentInsightsIssueUpdate = z.infer<typeof AgentInsightsIssueUpdateSchema>

export const WebhookSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    url: z.string().min(1),
    secret_token: z.string().min(0).max(250).exactOptional(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const AlertTriggerConfigSchema = z
  .object({
    id: z.uuid().exactOptional(),
    alert_trigger_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    type: z.enum([
      'scope:project',
      'threshold:feedback_score',
      'threshold:cost',
      'threshold:latency',
      'threshold:errors',
      'filter:guardrail_type',
    ]),
    config_value: z.record(z.string(), z.string()).exactOptional(),
    group_index: z
      .int32()
      .meta({
        description:
          'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AlertTriggerConfig' })

export type AlertTriggerConfig = z.infer<typeof AlertTriggerConfigSchema>

export const AlertTriggerSchema = z
  .object({
    id: z.uuid().exactOptional(),
    alert_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    event_type: z.enum([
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
    trigger_configs: z.array(AlertTriggerConfigSchema).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AlertTrigger' })

export type AlertTrigger = z.infer<typeof AlertTriggerSchema>

export const AlertSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(0).max(255).exactOptional(),
    enabled: z.boolean().exactOptional(),
    alert_type: z.enum(['general', 'slack', 'pagerduty']).exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    custom_fields: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
          }),
      )
      .meta({
        description:
          "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      })
      .exactOptional(),
    webhook: WebhookSchema,
    triggers: z.array(AlertTriggerSchema).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description:
          "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Alert' })

export type Alert = z.infer<typeof AlertSchema>

export const AlertTriggerConfigWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    type: z.enum([
      'scope:project',
      'threshold:feedback_score',
      'threshold:cost',
      'threshold:latency',
      'threshold:errors',
      'filter:guardrail_type',
    ]),
    config_value: z.record(z.string(), z.string()).exactOptional(),
    group_index: z
      .int32()
      .meta({
        description:
          'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AlertTriggerConfig_Write' })

export type AlertTriggerConfigWrite = z.infer<typeof AlertTriggerConfigWriteSchema>

export const AlertTriggerWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    event_type: z.enum([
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
    trigger_configs: z.array(AlertTriggerConfigWriteSchema).exactOptional(),
  })
  .meta({ ref: 'AlertTrigger_Write' })

export type AlertTriggerWrite = z.infer<typeof AlertTriggerWriteSchema>

export const WebhookWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    url: z.string().min(1),
    secret_token: z.string().min(0).max(250).exactOptional(),
    headers: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'Webhook_Write' })

export type WebhookWrite = z.infer<typeof WebhookWriteSchema>

export const AlertWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(0).max(255).exactOptional(),
    enabled: z.boolean().exactOptional(),
    alert_type: z.enum(['general', 'slack', 'pagerduty']).exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    custom_fields: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
          }),
      )
      .meta({
        description:
          "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      })
      .exactOptional(),
    webhook: WebhookWriteSchema,
    triggers: z.array(AlertTriggerWriteSchema).exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description:
          "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Alert_Write' })

export type AlertWrite = z.infer<typeof AlertWriteSchema>

export const BatchDeleteSchema = z
  .object({
    ids: z
      .array(z.uuid())
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'BatchDelete' })

export type BatchDelete = z.infer<typeof BatchDeleteSchema>

export const WebhookPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    url: z.string().min(1),
    secret_token: z.string().min(0).max(250).exactOptional(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Webhook_Public' })

export type WebhookPublic = z.infer<typeof WebhookPublicSchema>

export const AlertTriggerConfigPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    alert_trigger_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    type: z.enum([
      'scope:project',
      'threshold:feedback_score',
      'threshold:cost',
      'threshold:latency',
      'threshold:errors',
      'filter:guardrail_type',
    ]),
    config_value: z.record(z.string(), z.string()).exactOptional(),
    group_index: z
      .int32()
      .meta({
        description:
          'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AlertTriggerConfig_Public' })

export type AlertTriggerConfigPublic = z.infer<typeof AlertTriggerConfigPublicSchema>

export const AlertTriggerPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    alert_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    event_type: z.enum([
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
    trigger_configs: z.array(AlertTriggerConfigPublicSchema).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AlertTrigger_Public' })

export type AlertTriggerPublic = z.infer<typeof AlertTriggerPublicSchema>

export const AlertPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(0).max(255).exactOptional(),
    enabled: z.boolean().exactOptional(),
    alert_type: z.enum(['general', 'slack', 'pagerduty']).exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    custom_fields: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
          }),
      )
      .meta({
        description:
          "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      })
      .exactOptional(),
    webhook: WebhookPublicSchema,
    triggers: z.array(AlertTriggerPublicSchema).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description:
          "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Alert_Public' })

export type AlertPublic = z.infer<typeof AlertPublicSchema>

export const AlertPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(AlertPublicSchema).exactOptional(),
    sortable_by: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'AlertPage_Public' })

export type AlertPagePublic = z.infer<typeof AlertPagePublicSchema>

export const WebhookExamplesSchema = z
  .object({ response_examples: z.record(z.string(), z.object({})).exactOptional() })
  .meta({ ref: 'WebhookExamples' })

export type WebhookExamples = z.infer<typeof WebhookExamplesSchema>

export const WebhookTestResultSchema = z
  .object({
    status: z.enum(['success', 'failure']).exactOptional(),
    status_code: z.int32().exactOptional(),
    request_body: z.string().exactOptional(),
    error_message: z.string().exactOptional(),
  })
  .meta({ ref: 'WebhookTestResult' })

export type WebhookTestResult = z.infer<typeof WebhookTestResultSchema>

export const AnnotationQueueItemIdsSchema = z
  .object({
    ids: z
      .array(z.uuid())
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'AnnotationQueueItemIds' })

export type AnnotationQueueItemIds = z.infer<typeof AnnotationQueueItemIdsSchema>

export const AutomationFilterSchema = z
  .object({
    field: z
      .string()
      .min(1)
      .meta({
        description:
          'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
      }),
    operator: z.enum([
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
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  })
  .meta({ ref: 'AutomationFilter' })

export type AutomationFilter = z.infer<typeof AutomationFilterSchema>

export const AnnotationQueueAutomationSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    filter_groups: z
      .array(
        z
          .array(AutomationFilterSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
          }),
      )
      .min(0)
      .max(5)
      .meta({
        description:
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      })
      .exactOptional(),
    max_items_in_queue: z.int32().exactOptional(),
    clear_max_items_in_queue: z
      .boolean()
      .meta({ description: 'When true, removes the item ceiling so automation adds without bound' })
      .exactOptional(),
  })
  .meta({ ref: 'AnnotationQueueAutomation' })

export type AnnotationQueueAutomation = z.infer<typeof AnnotationQueueAutomationSchema>

export const AnnotationQueueAnnotatorViewSchema = z
  .object({
    html: z
      .string()
      .min(0)
      .max(200000)
      .meta({
        description:
          'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      })
      .exactOptional(),
    kit_version: z
      .int32()
      .min(1)
      .max(1)
      .meta({ description: 'Version of the view kit the html was written for' })
      .exactOptional(),
    summary: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'What annotators see in the view, in one or two sentences' })
      .exactOptional(),
  })
  .meta({ ref: 'AnnotationQueueAnnotatorView' })

export type AnnotationQueueAnnotatorView = z.infer<typeof AnnotationQueueAnnotatorViewSchema>

export const AnnotationQueueReviewerSchema = z
  .object({
    username: z.string().exactOptional(),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'AnnotationQueueReviewer' })

export type AnnotationQueueReviewer = z.infer<typeof AnnotationQueueReviewerSchema>

export const FeedbackScoreAverageSchema = z
  .object({ name: z.string().min(1), value: z.number() })
  .meta({ ref: 'FeedbackScoreAverage' })

export type FeedbackScoreAverage = z.infer<typeof FeedbackScoreAverageSchema>

export const AnnotationQueueSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_id: z.uuid(),
    project_name: z.string().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    description: z.string().exactOptional(),
    instructions: z.string().exactOptional(),
    scope: z.enum(['trace', 'thread']),
    comments_enabled: z.boolean().exactOptional(),
    feedback_definition_names: z.array(z.string()).exactOptional(),
    annotators_per_item: z.int32().min(1).max(1000).exactOptional(),
    lock_timeout_seconds: z.int32().min(1).max(3600).exactOptional(),
    automation: AnnotationQueueAutomationSchema.exactOptional(),
    annotator_view: AnnotationQueueAnnotatorViewSchema.exactOptional(),
    reviewers: z.array(AnnotationQueueReviewerSchema).meta({ readOnly: true }).exactOptional(),
    feedback_scores: z.array(FeedbackScoreAverageSchema).meta({ readOnly: true }).exactOptional(),
    items_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'List of annotation queues to create' })
  .meta({ ref: 'AnnotationQueue' })

export type AnnotationQueue = z.infer<typeof AnnotationQueueSchema>

export const AnnotationQueueAnnotatorViewWriteSchema = z
  .object({
    html: z
      .string()
      .min(0)
      .max(200000)
      .meta({
        description:
          'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      })
      .exactOptional(),
    kit_version: z
      .int32()
      .min(1)
      .max(1)
      .meta({ description: 'Version of the view kit the html was written for' })
      .exactOptional(),
    summary: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'What annotators see in the view, in one or two sentences' })
      .exactOptional(),
  })
  .meta({ ref: 'AnnotationQueueAnnotatorView_Write' })

export type AnnotationQueueAnnotatorViewWrite = z.infer<
  typeof AnnotationQueueAnnotatorViewWriteSchema
>

export const AutomationFilterWriteSchema = z
  .object({
    field: z
      .string()
      .min(1)
      .meta({
        description:
          'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
      }),
    operator: z.enum([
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
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  })
  .meta({ ref: 'AutomationFilter_Write' })

export type AutomationFilterWrite = z.infer<typeof AutomationFilterWriteSchema>

export const AnnotationQueueAutomationWriteSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    filter_groups: z
      .array(
        z
          .array(AutomationFilterWriteSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
          }),
      )
      .min(0)
      .max(5)
      .meta({
        description:
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      })
      .exactOptional(),
    max_items_in_queue: z.int32().exactOptional(),
    clear_max_items_in_queue: z
      .boolean()
      .meta({ description: 'When true, removes the item ceiling so automation adds without bound' })
      .exactOptional(),
  })
  .meta({ ref: 'AnnotationQueueAutomation_Write' })

export type AnnotationQueueAutomationWrite = z.infer<typeof AnnotationQueueAutomationWriteSchema>

export const AnnotationQueueWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_id: z.uuid(),
    name: z.string().min(1),
    description: z.string().exactOptional(),
    instructions: z.string().exactOptional(),
    scope: z.enum(['trace', 'thread']),
    comments_enabled: z.boolean().exactOptional(),
    feedback_definition_names: z.array(z.string()).exactOptional(),
    annotators_per_item: z.int32().min(1).max(1000).exactOptional(),
    lock_timeout_seconds: z.int32().min(1).max(3600).exactOptional(),
    automation: AnnotationQueueAutomationWriteSchema.exactOptional(),
    annotator_view: AnnotationQueueAnnotatorViewWriteSchema.exactOptional(),
  })
  .meta({ description: 'List of annotation queues to create' })
  .meta({ ref: 'AnnotationQueue_Write' })

export type AnnotationQueueWrite = z.infer<typeof AnnotationQueueWriteSchema>

export const AnnotationQueueBatchSchema = z
  .object({
    annotation_queues: z
      .array(AnnotationQueueSchema)
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of annotation queues to create' }),
  })
  .meta({ description: 'Batch of annotation queues to create' })
  .meta({ ref: 'AnnotationQueueBatch' })

export type AnnotationQueueBatch = z.infer<typeof AnnotationQueueBatchSchema>

export const AnnotationQueueBatchWriteSchema = z
  .object({
    annotation_queues: z
      .array(AnnotationQueueWriteSchema)
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of annotation queues to create' }),
  })
  .meta({ description: 'Batch of annotation queues to create' })
  .meta({ ref: 'AnnotationQueueBatch_Write' })

export type AnnotationQueueBatchWrite = z.infer<typeof AnnotationQueueBatchWriteSchema>

export const AnnotationQueueAnnotatorViewPublicSchema = z
  .object({
    html: z
      .string()
      .min(0)
      .max(200000)
      .meta({
        description:
          'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      })
      .exactOptional(),
    kit_version: z
      .int32()
      .min(1)
      .max(1)
      .meta({ description: 'Version of the view kit the html was written for' })
      .exactOptional(),
    summary: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'What annotators see in the view, in one or two sentences' })
      .exactOptional(),
  })
  .meta({ ref: 'AnnotationQueueAnnotatorView_Public' })

export type AnnotationQueueAnnotatorViewPublic = z.infer<
  typeof AnnotationQueueAnnotatorViewPublicSchema
>

export const AutomationFilterPublicSchema = z
  .object({
    field: z
      .string()
      .min(1)
      .meta({
        description:
          'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
      }),
    operator: z.enum([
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
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({
    description:
      'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  })
  .meta({ ref: 'AutomationFilter_Public' })

export type AutomationFilterPublic = z.infer<typeof AutomationFilterPublicSchema>

export const AnnotationQueueAutomationPublicSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    filter_groups: z
      .array(
        z
          .array(AutomationFilterPublicSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
          }),
      )
      .min(0)
      .max(5)
      .meta({
        description:
          'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      })
      .exactOptional(),
    max_items_in_queue: z.int32().exactOptional(),
  })
  .meta({ ref: 'AnnotationQueueAutomation_Public' })

export type AnnotationQueueAutomationPublic = z.infer<typeof AnnotationQueueAutomationPublicSchema>

export const AnnotationQueueReviewerPublicSchema = z
  .object({
    username: z.string().exactOptional(),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'AnnotationQueueReviewer_Public' })

export type AnnotationQueueReviewerPublic = z.infer<typeof AnnotationQueueReviewerPublicSchema>

export const FeedbackScoreAveragePublicSchema = z
  .object({ name: z.string().min(1), value: z.number() })
  .meta({ readOnly: true })
  .meta({ ref: 'FeedbackScoreAverage_Public' })

export type FeedbackScoreAveragePublic = z.infer<typeof FeedbackScoreAveragePublicSchema>

export const AnnotationQueuePublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_id: z.uuid(),
    project_name: z.string().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    description: z.string().exactOptional(),
    instructions: z.string().exactOptional(),
    scope: z.enum(['trace', 'thread']),
    comments_enabled: z.boolean().exactOptional(),
    feedback_definition_names: z.array(z.string()).exactOptional(),
    annotators_per_item: z.int32().min(1).max(1000).exactOptional(),
    lock_timeout_seconds: z.int32().min(1).max(3600).exactOptional(),
    automation: AnnotationQueueAutomationPublicSchema.exactOptional(),
    annotator_view: AnnotationQueueAnnotatorViewPublicSchema.exactOptional(),
    reviewers: z
      .array(AnnotationQueueReviewerPublicSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    feedback_scores: z
      .array(FeedbackScoreAveragePublicSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    items_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AnnotationQueue_Public' })

export type AnnotationQueuePublic = z.infer<typeof AnnotationQueuePublicSchema>

export const AnnotationQueuePagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(AnnotationQueuePublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'AnnotationQueuePage_Public' })

export type AnnotationQueuePagePublic = z.infer<typeof AnnotationQueuePagePublicSchema>

export const ItemLockInfoSchema = z
  .object({
    active_locks: z.int32().exactOptional(),
    locked_by: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ItemLockInfo' })

export type ItemLockInfo = z.infer<typeof ItemLockInfoSchema>

export const LocksResponseSchema = z
  .object({ locks: z.record(z.string(), ItemLockInfoSchema).exactOptional() })
  .meta({ ref: 'LocksResponse' })

export type LocksResponse = z.infer<typeof LocksResponseSchema>

export const LockResponseSchema = z
  .object({
    acquired: z.boolean().exactOptional(),
    item_id: z.uuid().exactOptional(),
    locked_by: z.string().exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'LockResponse' })

export type LockResponse = z.infer<typeof LockResponseSchema>

export const AnnotationQueueItemPublicSchema = z
  .object({ id: z.uuid().exactOptional(), source: z.enum(['manual', 'automated']).exactOptional() })
  .meta({ ref: 'AnnotationQueueItem_Public' })

export type AnnotationQueueItemPublic = z.infer<typeof AnnotationQueueItemPublicSchema>

export const AnnotationQueueItemsPublicSchema = z
  .object({ content: z.array(AnnotationQueueItemPublicSchema).exactOptional() })
  .meta({ ref: 'AnnotationQueueItems_Public' })

export type AnnotationQueueItemsPublic = z.infer<typeof AnnotationQueueItemsPublicSchema>

export const AnnotationQueueItemIdsPublicSchema = z
  .object({
    ids: z
      .array(z.uuid())
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'AnnotationQueueItemIds_Public' })

export type AnnotationQueueItemIdsPublic = z.infer<typeof AnnotationQueueItemIdsPublicSchema>

export const AnnotationQueueUpdateSchema = z
  .object({
    name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    description: z.string().exactOptional(),
    instructions: z.string().exactOptional(),
    comments_enabled: z.boolean().exactOptional(),
    feedback_definition_names: z.array(z.string().min(1)).exactOptional(),
    annotators_per_item: z.int32().min(1).max(1000).exactOptional(),
    lock_timeout_seconds: z.int32().min(1).max(3600).exactOptional(),
    automation: AnnotationQueueAutomationSchema.exactOptional(),
    annotator_view: AnnotationQueueAnnotatorViewSchema.exactOptional(),
  })
  .meta({ ref: 'AnnotationQueueUpdate' })

export type AnnotationQueueUpdate = z.infer<typeof AnnotationQueueUpdateSchema>

export const AssertionResultBatchItemSchema = z
  .object({
    entity_id: z.uuid(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    project_id: z.uuid().exactOptional(),
    name: z.string().min(1),
    status: z.enum(['passed', 'failed']),
    reason: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']),
  })
  .meta({ ref: 'AssertionResultBatchItem' })

export type AssertionResultBatchItem = z.infer<typeof AssertionResultBatchItemSchema>

export const AssertionResultBatchSchema = z
  .object({
    entity_type: z.enum(['TRACE', 'SPAN', 'THREAD']),
    assertion_results: z.array(AssertionResultBatchItemSchema).min(1).max(1000),
  })
  .meta({ ref: 'AssertionResultBatch' })

export type AssertionResultBatch = z.infer<typeof AssertionResultBatchSchema>

export const AttachmentSchema = z
  .object({
    link: z.string().exactOptional(),
    file_name: z.string(),
    file_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    mime_type: z.string(),
  })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AttachmentPageSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(AttachmentSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'AttachmentPage' })

export type AttachmentPage = z.infer<typeof AttachmentPageSchema>

export const MultipartUploadPartSchema = z
  .object({ e_tag: z.string().min(1), part_number: z.int32() })
  .meta({ ref: 'MultipartUploadPart' })

export type MultipartUploadPart = z.infer<typeof MultipartUploadPartSchema>

export const CompleteMultipartUploadRequestSchema = z
  .object({
    file_name: z.string().min(1),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    entity_type: z.enum(['trace', 'span']),
    entity_id: z.uuid(),
    container_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    file_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    mime_type: z.string().exactOptional(),
    upload_id: z.string().min(1),
    uploaded_file_parts: z.array(MultipartUploadPartSchema).min(1),
  })
  .meta({ ref: 'CompleteMultipartUploadRequest' })

export type CompleteMultipartUploadRequest = z.infer<typeof CompleteMultipartUploadRequestSchema>

export const DeleteAttachmentsRequestSchema = z
  .object({
    file_names: z.array(z.string()).refine((val) => new Set(val).size === val.length),
    entity_type: z.enum(['trace', 'span']),
    entity_id: z.uuid(),
    container_id: z.uuid(),
  })
  .meta({ ref: 'DeleteAttachmentsRequest' })

export type DeleteAttachmentsRequest = z.infer<typeof DeleteAttachmentsRequestSchema>

export const StartMultipartUploadResponseSchema = z
  .object({ upload_id: z.string().min(1), pre_sign_urls: z.array(z.string()) })
  .meta({ ref: 'StartMultipartUploadResponse' })

export type StartMultipartUploadResponse = z.infer<typeof StartMultipartUploadResponseSchema>

export const StartMultipartUploadRequestSchema = z
  .object({
    file_name: z.string().min(1),
    num_of_file_parts: z.int32(),
    mime_type: z.string().exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    entity_type: z.enum(['trace', 'span']),
    entity_id: z.uuid(),
    container_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    path: z.string().min(1),
  })
  .meta({ ref: 'StartMultipartUploadRequest' })

export type StartMultipartUploadRequest = z.infer<typeof StartMultipartUploadRequestSchema>

export const AuthDetailsHolderSchema = z.object({}).meta({ ref: 'AuthDetailsHolder' })

export type AuthDetailsHolder = z.infer<typeof AuthDetailsHolderSchema>

export const WorkspaceNameHolderSchema = z
  .object({ workspace_name: z.string().exactOptional() })
  .meta({ ref: 'WorkspaceNameHolder' })

export type WorkspaceNameHolder = z.infer<typeof WorkspaceNameHolderSchema>

export const AudioUrlSchema = z.object({ url: z.string() }).meta({ ref: 'AudioUrl' })

export type AudioUrl = z.infer<typeof AudioUrlSchema>

export const ProjectReferenceSchema = z
  .object({
    project_id: z.uuid().meta({ description: 'Project ID' }),
    project_name: z.string().meta({ description: 'Project name' }),
  })
  .meta({ description: 'Project reference with ID and name', readOnly: true })
  .meta({ ref: 'ProjectReference' })

export type ProjectReference = z.infer<typeof ProjectReferenceSchema>

export const AutomationRuleEvaluatorSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({ description: 'Primary project ID (legacy field for backwards compatibility)' })
      .exactOptional(),
    project_name: z
      .string()
      .meta({
        description: 'Primary project name (legacy field for backwards compatibility)',
        readOnly: true,
      })
      .exactOptional(),
    projects: z
      .array(ProjectReferenceSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      })
      .exactOptional(),
    project_ids: z
      .array(
        z
          .uuid()
          .meta({
            description: 'Project IDs for write operations (used when creating/updating rules)',
          }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Project IDs for write operations (used when creating/updating rules)' })
      .exactOptional(),
    name: z.string().min(0).max(150),
    sampling_rate: z
      .float32()
      .nonnegative()
      .max(1)
      .meta({
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    trigger_scope: z
      .enum(['production', 'experiment', 'both'])
      .meta({
        description:
          "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    type: z.enum([
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ]),
    action: z.enum(['evaluator', 'annotation_queue_router']),
  })
  .meta({ ref: 'AutomationRuleEvaluator' })

export type AutomationRuleEvaluator = z.infer<typeof AutomationRuleEvaluatorSchema>

export const TraceFilterSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'TraceFilter' })

export type TraceFilter = z.infer<typeof TraceFilterSchema>

export const LlmAsJudgeModelParametersSchema = z
  .object({
    name: z.string(),
    temperature: z.number().exactOptional(),
    seed: z.int32().exactOptional(),
    custom_parameters: JsonNodeSchema.exactOptional(),
    api: z.literal('decisions').exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeModelParameters' })

export type LlmAsJudgeModelParameters = z.infer<typeof LlmAsJudgeModelParametersSchema>

export const ImageUrlSchema = z
  .object({ url: z.string(), detail: z.string().exactOptional() })
  .meta({ ref: 'ImageUrl' })

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const VideoUrlSchema = z.object({ url: z.string() }).meta({ ref: 'VideoUrl' })

export type VideoUrl = z.infer<typeof VideoUrlSchema>

export const LlmAsJudgeMessageContentSchema = z
  .object({
    type: z.string(),
    text: z.string().exactOptional(),
    image_url: ImageUrlSchema.exactOptional(),
    video_url: VideoUrlSchema.exactOptional(),
    audio_url: AudioUrlSchema.exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeMessageContent' })

export type LlmAsJudgeMessageContent = z.infer<typeof LlmAsJudgeMessageContentSchema>

export const LlmAsJudgeMessageSchema = z
  .object({
    role: z.enum(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
    content: z.string().exactOptional(),
    content_array: z.array(LlmAsJudgeMessageContentSchema).exactOptional(),
    string_content: z.boolean().exactOptional(),
    structured_content: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeMessage' })

export type LlmAsJudgeMessage = z.infer<typeof LlmAsJudgeMessageSchema>

export const LlmAsJudgeOutputSchemaSchema = z
  .object({
    name: z.string(),
    type: z.enum(['BOOLEAN', 'INTEGER', 'DOUBLE']),
    description: z.string(),
  })
  .meta({ ref: 'LlmAsJudgeOutputSchema' })

export type LlmAsJudgeOutputSchema = z.infer<typeof LlmAsJudgeOutputSchemaSchema>

export const LlmAsJudgeCodeSchema = z
  .object({
    model: LlmAsJudgeModelParametersSchema,
    messages: z.array(LlmAsJudgeMessageSchema),
    variables: z.record(z.string(), z.string()),
    schema: z.array(LlmAsJudgeOutputSchemaSchema),
    max_cost_usd: z.number().exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeCode' })

export type LlmAsJudgeCode = z.infer<typeof LlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorLlmAsJudgeSchema = z
  .intersection(
    AutomationRuleEvaluatorSchema,
    z.object({
      filters: z.array(TraceFilterSchema).exactOptional(),
      code: LlmAsJudgeCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorLlmAsJudge' })

export type AutomationRuleEvaluatorLlmAsJudge = z.infer<
  typeof AutomationRuleEvaluatorLlmAsJudgeSchema
>

export const SpanFilterSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'SpanFilter' })

export type SpanFilter = z.infer<typeof SpanFilterSchema>

export const SpanLlmAsJudgeCodeSchema = z
  .object({
    model: LlmAsJudgeModelParametersSchema,
    messages: z.array(LlmAsJudgeMessageSchema),
    variables: z.record(z.string(), z.string()),
    schema: z.array(LlmAsJudgeOutputSchemaSchema),
  })
  .meta({ ref: 'SpanLlmAsJudgeCode' })

export type SpanLlmAsJudgeCode = z.infer<typeof SpanLlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgeSchema = z
  .intersection(
    AutomationRuleEvaluatorSchema,
    z.object({
      filters: z.array(SpanFilterSchema).exactOptional(),
      code: SpanLlmAsJudgeCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorSpanLlmAsJudge' })

export type AutomationRuleEvaluatorSpanLlmAsJudge = z.infer<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeSchema
>

export const SpanUserDefinedMetricPythonCodeSchema = z
  .object({ metric: z.string(), arguments: z.record(z.string(), z.string()) })
  .meta({ ref: 'SpanUserDefinedMetricPythonCode' })

export type SpanUserDefinedMetricPythonCode = z.infer<typeof SpanUserDefinedMetricPythonCodeSchema>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema = z
  .intersection(
    AutomationRuleEvaluatorSchema,
    z.object({
      filters: z.array(SpanFilterSchema).exactOptional(),
      code: SpanUserDefinedMetricPythonCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorSpanUserDefinedMetricPython' })

export type AutomationRuleEvaluatorSpanUserDefinedMetricPython = z.infer<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema
>

export const TraceThreadFilterSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'TraceThreadFilter' })

export type TraceThreadFilter = z.infer<typeof TraceThreadFilterSchema>

export const TraceThreadLlmAsJudgeCodeSchema = z
  .object({
    model: LlmAsJudgeModelParametersSchema,
    messages: z.array(LlmAsJudgeMessageSchema),
    schema: z.array(LlmAsJudgeOutputSchemaSchema),
    max_cost_usd: z.number().exactOptional(),
  })
  .meta({ ref: 'TraceThreadLlmAsJudgeCode' })

export type TraceThreadLlmAsJudgeCode = z.infer<typeof TraceThreadLlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema = z
  .intersection(
    AutomationRuleEvaluatorSchema,
    z.object({
      filters: z.array(TraceThreadFilterSchema).exactOptional(),
      code: TraceThreadLlmAsJudgeCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorTraceThreadLlmAsJudge' })

export type AutomationRuleEvaluatorTraceThreadLlmAsJudge = z.infer<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema
>

export const TraceThreadUserDefinedMetricPythonCodeSchema = z
  .object({ metric: z.string() })
  .meta({ ref: 'TraceThreadUserDefinedMetricPythonCode' })

export type TraceThreadUserDefinedMetricPythonCode = z.infer<
  typeof TraceThreadUserDefinedMetricPythonCodeSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema = z
  .intersection(
    AutomationRuleEvaluatorSchema,
    z.object({
      filters: z.array(TraceThreadFilterSchema).exactOptional(),
      code: TraceThreadUserDefinedMetricPythonCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython' })

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython = z.infer<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema
>

export const UserDefinedMetricPythonCodeSchema = z
  .object({ metric: z.string(), arguments: z.record(z.string(), z.string()) })
  .meta({ ref: 'UserDefinedMetricPythonCode' })

export type UserDefinedMetricPythonCode = z.infer<typeof UserDefinedMetricPythonCodeSchema>

export const AutomationRuleEvaluatorUserDefinedMetricPythonSchema = z
  .intersection(
    AutomationRuleEvaluatorSchema,
    z.object({
      filters: z.array(TraceFilterSchema).exactOptional(),
      code: UserDefinedMetricPythonCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUserDefinedMetricPython' })

export type AutomationRuleEvaluatorUserDefinedMetricPython = z.infer<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonSchema
>

export const AudioUrlWriteSchema = z.object({ url: z.string() }).meta({ ref: 'AudioUrl_Write' })

export type AudioUrlWrite = z.infer<typeof AudioUrlWriteSchema>

export const AutomationRuleEvaluatorWriteSchema = z
  .object({
    project_id: z
      .uuid()
      .meta({ description: 'Primary project ID (legacy field for backwards compatibility)' })
      .exactOptional(),
    project_ids: z
      .array(
        z
          .uuid()
          .meta({
            description: 'Project IDs for write operations (used when creating/updating rules)',
          }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Project IDs for write operations (used when creating/updating rules)' })
      .exactOptional(),
    name: z.string().min(0).max(150),
    sampling_rate: z
      .float32()
      .nonnegative()
      .max(1)
      .meta({
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    trigger_scope: z
      .enum(['production', 'experiment', 'both'])
      .meta({
        description:
          "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      })
      .exactOptional(),
    type: z.enum([
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ]),
    action: z.enum(['evaluator', 'annotation_queue_router']),
  })
  .meta({ ref: 'AutomationRuleEvaluator_Write' })

export type AutomationRuleEvaluatorWrite = z.infer<typeof AutomationRuleEvaluatorWriteSchema>

export const TraceFilterWriteSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'TraceFilter_Write' })

export type TraceFilterWrite = z.infer<typeof TraceFilterWriteSchema>

export const JsonNodeWriteSchema = z.object({}).meta({ ref: 'JsonNode_Write' })

export type JsonNodeWrite = z.infer<typeof JsonNodeWriteSchema>

export const LlmAsJudgeModelParametersWriteSchema = z
  .object({
    name: z.string(),
    temperature: z.number().exactOptional(),
    seed: z.int32().exactOptional(),
    custom_parameters: JsonNodeWriteSchema.exactOptional(),
    api: z.literal('decisions').exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeModelParameters_Write' })

export type LlmAsJudgeModelParametersWrite = z.infer<typeof LlmAsJudgeModelParametersWriteSchema>

export const ImageUrlWriteSchema = z
  .object({ url: z.string(), detail: z.string().exactOptional() })
  .meta({ ref: 'ImageUrl_Write' })

export type ImageUrlWrite = z.infer<typeof ImageUrlWriteSchema>

export const VideoUrlWriteSchema = z.object({ url: z.string() }).meta({ ref: 'VideoUrl_Write' })

export type VideoUrlWrite = z.infer<typeof VideoUrlWriteSchema>

export const LlmAsJudgeMessageContentWriteSchema = z
  .object({
    type: z.string(),
    text: z.string().exactOptional(),
    image_url: ImageUrlWriteSchema.exactOptional(),
    video_url: VideoUrlWriteSchema.exactOptional(),
    audio_url: AudioUrlWriteSchema.exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeMessageContent_Write' })

export type LlmAsJudgeMessageContentWrite = z.infer<typeof LlmAsJudgeMessageContentWriteSchema>

export const LlmAsJudgeMessageWriteSchema = z
  .object({
    role: z.enum(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
    content: z.string().exactOptional(),
    content_array: z.array(LlmAsJudgeMessageContentWriteSchema).exactOptional(),
    string_content: z.boolean().exactOptional(),
    structured_content: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeMessage_Write' })

export type LlmAsJudgeMessageWrite = z.infer<typeof LlmAsJudgeMessageWriteSchema>

export const LlmAsJudgeOutputSchemaWriteSchema = z
  .object({
    name: z.string(),
    type: z.enum(['BOOLEAN', 'INTEGER', 'DOUBLE']),
    description: z.string(),
  })
  .meta({ ref: 'LlmAsJudgeOutputSchema_Write' })

export type LlmAsJudgeOutputSchemaWrite = z.infer<typeof LlmAsJudgeOutputSchemaWriteSchema>

export const LlmAsJudgeCodeWriteSchema = z
  .object({
    model: LlmAsJudgeModelParametersWriteSchema,
    messages: z.array(LlmAsJudgeMessageWriteSchema),
    variables: z.record(z.string(), z.string()),
    schema: z.array(LlmAsJudgeOutputSchemaWriteSchema),
    max_cost_usd: z.number().exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeCode_Write' })

export type LlmAsJudgeCodeWrite = z.infer<typeof LlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorLlmAsJudgeWriteSchema = z
  .intersection(
    AutomationRuleEvaluatorWriteSchema,
    z.object({
      filters: z.array(TraceFilterWriteSchema).exactOptional(),
      code: LlmAsJudgeCodeWriteSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorLlmAsJudge_Write' })

export type AutomationRuleEvaluatorLlmAsJudgeWrite = z.infer<
  typeof AutomationRuleEvaluatorLlmAsJudgeWriteSchema
>

export const SpanFilterWriteSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'SpanFilter_Write' })

export type SpanFilterWrite = z.infer<typeof SpanFilterWriteSchema>

export const SpanLlmAsJudgeCodeWriteSchema = z
  .object({
    model: LlmAsJudgeModelParametersWriteSchema,
    messages: z.array(LlmAsJudgeMessageWriteSchema),
    variables: z.record(z.string(), z.string()),
    schema: z.array(LlmAsJudgeOutputSchemaWriteSchema),
  })
  .meta({ ref: 'SpanLlmAsJudgeCode_Write' })

export type SpanLlmAsJudgeCodeWrite = z.infer<typeof SpanLlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema = z
  .intersection(
    AutomationRuleEvaluatorWriteSchema,
    z.object({
      filters: z.array(SpanFilterWriteSchema).exactOptional(),
      code: SpanLlmAsJudgeCodeWriteSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorSpanLlmAsJudge_Write' })

export type AutomationRuleEvaluatorSpanLlmAsJudgeWrite = z.infer<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema
>

export const SpanUserDefinedMetricPythonCodeWriteSchema = z
  .object({ metric: z.string(), arguments: z.record(z.string(), z.string()) })
  .meta({ ref: 'SpanUserDefinedMetricPythonCode_Write' })

export type SpanUserDefinedMetricPythonCodeWrite = z.infer<
  typeof SpanUserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema = z
  .intersection(
    AutomationRuleEvaluatorWriteSchema,
    z.object({
      filters: z.array(SpanFilterWriteSchema).exactOptional(),
      code: SpanUserDefinedMetricPythonCodeWriteSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorSpanUserDefinedMetricPython_Write' })

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonWrite = z.infer<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema
>

export const TraceThreadFilterWriteSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'TraceThreadFilter_Write' })

export type TraceThreadFilterWrite = z.infer<typeof TraceThreadFilterWriteSchema>

export const TraceThreadLlmAsJudgeCodeWriteSchema = z
  .object({
    model: LlmAsJudgeModelParametersWriteSchema,
    messages: z.array(LlmAsJudgeMessageWriteSchema),
    schema: z.array(LlmAsJudgeOutputSchemaWriteSchema),
    max_cost_usd: z.number().exactOptional(),
  })
  .meta({ ref: 'TraceThreadLlmAsJudgeCode_Write' })

export type TraceThreadLlmAsJudgeCodeWrite = z.infer<typeof TraceThreadLlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema = z
  .intersection(
    AutomationRuleEvaluatorWriteSchema,
    z.object({
      filters: z.array(TraceThreadFilterWriteSchema).exactOptional(),
      code: TraceThreadLlmAsJudgeCodeWriteSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorTraceThreadLlmAsJudge_Write' })

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgeWrite = z.infer<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema
>

export const TraceThreadUserDefinedMetricPythonCodeWriteSchema = z
  .object({ metric: z.string() })
  .meta({ ref: 'TraceThreadUserDefinedMetricPythonCode_Write' })

export type TraceThreadUserDefinedMetricPythonCodeWrite = z.infer<
  typeof TraceThreadUserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema = z
  .intersection(
    AutomationRuleEvaluatorWriteSchema,
    z.object({
      filters: z.array(TraceThreadFilterWriteSchema).exactOptional(),
      code: TraceThreadUserDefinedMetricPythonCodeWriteSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython_Write' })

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWrite = z.infer<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema
>

export const UserDefinedMetricPythonCodeWriteSchema = z
  .object({ metric: z.string(), arguments: z.record(z.string(), z.string()) })
  .meta({ ref: 'UserDefinedMetricPythonCode_Write' })

export type UserDefinedMetricPythonCodeWrite = z.infer<
  typeof UserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema = z
  .intersection(
    AutomationRuleEvaluatorWriteSchema,
    z.object({
      filters: z.array(TraceFilterWriteSchema).exactOptional(),
      code: UserDefinedMetricPythonCodeWriteSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUserDefinedMetricPython_Write' })

export type AutomationRuleEvaluatorUserDefinedMetricPythonWrite = z.infer<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema
>

export const AudioUrlPublicSchema = z.object({ url: z.string() }).meta({ ref: 'AudioUrl_Public' })

export type AudioUrlPublic = z.infer<typeof AudioUrlPublicSchema>

export const ProjectReferencePublicSchema = z
  .object({
    project_id: z.uuid().meta({ description: 'Project ID' }),
    project_name: z.string().meta({ description: 'Project name' }),
  })
  .meta({ description: 'Project reference with ID and name', readOnly: true })
  .meta({ ref: 'ProjectReference_Public' })

export type ProjectReferencePublic = z.infer<typeof ProjectReferencePublicSchema>

export const AutomationRuleEvaluatorPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({ description: 'Primary project ID (legacy field for backwards compatibility)' })
      .exactOptional(),
    project_name: z
      .string()
      .meta({
        description: 'Primary project name (legacy field for backwards compatibility)',
        readOnly: true,
      })
      .exactOptional(),
    projects: z
      .array(ProjectReferencePublicSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().min(0).max(150),
    sampling_rate: z
      .float32()
      .nonnegative()
      .max(1)
      .meta({
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    trigger_scope: z
      .enum(['production', 'experiment', 'both'])
      .meta({
        description:
          "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    type: z.enum([
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ]),
    action: z.enum(['evaluator', 'annotation_queue_router']),
  })
  .meta({ ref: 'AutomationRuleEvaluator_Public' })

export type AutomationRuleEvaluatorPublic = z.infer<typeof AutomationRuleEvaluatorPublicSchema>

export const TraceFilterPublicSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'TraceFilter_Public' })

export type TraceFilterPublic = z.infer<typeof TraceFilterPublicSchema>

export const JsonNodePublicSchema = z.object({}).meta({ ref: 'JsonNode_Public' })

export type JsonNodePublic = z.infer<typeof JsonNodePublicSchema>

export const LlmAsJudgeModelParametersPublicSchema = z
  .object({
    name: z.string(),
    temperature: z.number().exactOptional(),
    seed: z.int32().exactOptional(),
    custom_parameters: JsonNodePublicSchema.exactOptional(),
    api: z.literal('decisions').exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeModelParameters_Public' })

export type LlmAsJudgeModelParametersPublic = z.infer<typeof LlmAsJudgeModelParametersPublicSchema>

export const ImageUrlPublicSchema = z
  .object({ url: z.string(), detail: z.string().exactOptional() })
  .meta({ ref: 'ImageUrl_Public' })

export type ImageUrlPublic = z.infer<typeof ImageUrlPublicSchema>

export const VideoUrlPublicSchema = z.object({ url: z.string() }).meta({ ref: 'VideoUrl_Public' })

export type VideoUrlPublic = z.infer<typeof VideoUrlPublicSchema>

export const LlmAsJudgeMessageContentPublicSchema = z
  .object({
    type: z.string(),
    text: z.string().exactOptional(),
    image_url: ImageUrlPublicSchema.exactOptional(),
    video_url: VideoUrlPublicSchema.exactOptional(),
    audio_url: AudioUrlPublicSchema.exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeMessageContent_Public' })

export type LlmAsJudgeMessageContentPublic = z.infer<typeof LlmAsJudgeMessageContentPublicSchema>

export const LlmAsJudgeMessagePublicSchema = z
  .object({
    role: z.enum(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
    content: z.string().exactOptional(),
    content_array: z.array(LlmAsJudgeMessageContentPublicSchema).exactOptional(),
    string_content: z.boolean().exactOptional(),
    structured_content: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeMessage_Public' })

export type LlmAsJudgeMessagePublic = z.infer<typeof LlmAsJudgeMessagePublicSchema>

export const LlmAsJudgeOutputSchemaPublicSchema = z
  .object({
    name: z.string(),
    type: z.enum(['BOOLEAN', 'INTEGER', 'DOUBLE']),
    description: z.string(),
  })
  .meta({ ref: 'LlmAsJudgeOutputSchema_Public' })

export type LlmAsJudgeOutputSchemaPublic = z.infer<typeof LlmAsJudgeOutputSchemaPublicSchema>

export const LlmAsJudgeCodePublicSchema = z
  .object({
    model: LlmAsJudgeModelParametersPublicSchema,
    messages: z.array(LlmAsJudgeMessagePublicSchema),
    variables: z.record(z.string(), z.string()),
    schema: z.array(LlmAsJudgeOutputSchemaPublicSchema),
    max_cost_usd: z.number().exactOptional(),
  })
  .meta({ ref: 'LlmAsJudgeCode_Public' })

export type LlmAsJudgeCodePublic = z.infer<typeof LlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorLlmAsJudgePublicSchema = z
  .intersection(
    AutomationRuleEvaluatorPublicSchema,
    z.object({
      filters: z.array(TraceFilterPublicSchema).exactOptional(),
      code: LlmAsJudgeCodePublicSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorLlmAsJudge_Public' })

export type AutomationRuleEvaluatorLlmAsJudgePublic = z.infer<
  typeof AutomationRuleEvaluatorLlmAsJudgePublicSchema
>

export const AutomationRuleEvaluatorObjectObjectPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({ description: 'Primary project ID (legacy field for backwards compatibility)' })
      .exactOptional(),
    project_name: z
      .string()
      .meta({
        description: 'Primary project name (legacy field for backwards compatibility)',
        readOnly: true,
      })
      .exactOptional(),
    projects: z
      .array(ProjectReferencePublicSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Projects assigned to this rule (unique, sorted alphabetically by name)',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().min(0).max(150),
    sampling_rate: z
      .float32()
      .nonnegative()
      .max(1)
      .meta({
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    trigger_scope: z
      .enum(['production', 'experiment', 'both'])
      .meta({
        description:
          "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    type: z.enum([
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ]),
    action: z.enum(['evaluator', 'annotation_queue_router']),
  })
  .meta({ ref: 'AutomationRuleEvaluatorObjectObject_Public' })

export type AutomationRuleEvaluatorObjectObjectPublic = z.infer<
  typeof AutomationRuleEvaluatorObjectObjectPublicSchema
>

export const AutomationRuleEvaluatorPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(AutomationRuleEvaluatorObjectObjectPublicSchema).exactOptional(),
    sortable_by: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'AutomationRuleEvaluatorPage_Public' })

export type AutomationRuleEvaluatorPagePublic = z.infer<
  typeof AutomationRuleEvaluatorPagePublicSchema
>

export const SpanFilterPublicSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'SpanFilter_Public' })

export type SpanFilterPublic = z.infer<typeof SpanFilterPublicSchema>

export const SpanLlmAsJudgeCodePublicSchema = z
  .object({
    model: LlmAsJudgeModelParametersPublicSchema,
    messages: z.array(LlmAsJudgeMessagePublicSchema),
    variables: z.record(z.string(), z.string()),
    schema: z.array(LlmAsJudgeOutputSchemaPublicSchema),
  })
  .meta({ ref: 'SpanLlmAsJudgeCode_Public' })

export type SpanLlmAsJudgeCodePublic = z.infer<typeof SpanLlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema = z
  .intersection(
    AutomationRuleEvaluatorPublicSchema,
    z.object({
      filters: z.array(SpanFilterPublicSchema).exactOptional(),
      code: SpanLlmAsJudgeCodePublicSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorSpanLlmAsJudge_Public' })

export type AutomationRuleEvaluatorSpanLlmAsJudgePublic = z.infer<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema
>

export const SpanUserDefinedMetricPythonCodePublicSchema = z
  .object({ metric: z.string(), arguments: z.record(z.string(), z.string()) })
  .meta({ ref: 'SpanUserDefinedMetricPythonCode_Public' })

export type SpanUserDefinedMetricPythonCodePublic = z.infer<
  typeof SpanUserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema = z
  .intersection(
    AutomationRuleEvaluatorPublicSchema,
    z.object({
      filters: z.array(SpanFilterPublicSchema).exactOptional(),
      code: SpanUserDefinedMetricPythonCodePublicSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorSpanUserDefinedMetricPython_Public' })

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublic = z.infer<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema
>

export const TraceThreadFilterPublicSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'TraceThreadFilter_Public' })

export type TraceThreadFilterPublic = z.infer<typeof TraceThreadFilterPublicSchema>

export const TraceThreadLlmAsJudgeCodePublicSchema = z
  .object({
    model: LlmAsJudgeModelParametersPublicSchema,
    messages: z.array(LlmAsJudgeMessagePublicSchema),
    schema: z.array(LlmAsJudgeOutputSchemaPublicSchema),
    max_cost_usd: z.number().exactOptional(),
  })
  .meta({ ref: 'TraceThreadLlmAsJudgeCode_Public' })

export type TraceThreadLlmAsJudgeCodePublic = z.infer<typeof TraceThreadLlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema = z
  .intersection(
    AutomationRuleEvaluatorPublicSchema,
    z.object({
      filters: z.array(TraceThreadFilterPublicSchema).exactOptional(),
      code: TraceThreadLlmAsJudgeCodePublicSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorTraceThreadLlmAsJudge_Public' })

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgePublic = z.infer<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema
>

export const TraceThreadUserDefinedMetricPythonCodePublicSchema = z
  .object({ metric: z.string() })
  .meta({ ref: 'TraceThreadUserDefinedMetricPythonCode_Public' })

export type TraceThreadUserDefinedMetricPythonCodePublic = z.infer<
  typeof TraceThreadUserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema = z
  .intersection(
    AutomationRuleEvaluatorPublicSchema,
    z.object({
      filters: z.array(TraceThreadFilterPublicSchema).exactOptional(),
      code: TraceThreadUserDefinedMetricPythonCodePublicSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorTraceThreadUserDefinedMetricPython_Public' })

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublic = z.infer<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema
>

export const UserDefinedMetricPythonCodePublicSchema = z
  .object({ metric: z.string(), arguments: z.record(z.string(), z.string()) })
  .meta({ ref: 'UserDefinedMetricPythonCode_Public' })

export type UserDefinedMetricPythonCodePublic = z.infer<
  typeof UserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema = z
  .intersection(
    AutomationRuleEvaluatorPublicSchema,
    z.object({
      filters: z.array(TraceFilterPublicSchema).exactOptional(),
      code: UserDefinedMetricPythonCodePublicSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUserDefinedMetricPython_Public' })

export type AutomationRuleEvaluatorUserDefinedMetricPythonPublic = z.infer<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema
>

export const LogItemSchema = z
  .object({
    timestamp: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    rule_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    level: z
      .enum(['INFO', 'WARN', 'ERROR', 'DEBUG', 'TRACE'])
      .meta({ readOnly: true })
      .exactOptional(),
    message: z.string().meta({ readOnly: true }).exactOptional(),
    markers: z
      .record(z.string(), z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'LogItem' })

export type LogItem = z.infer<typeof LogItemSchema>

export const LogPageSchema = z
  .object({
    content: z.array(LogItemSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'LogPage' })

export type LogPage = z.infer<typeof LogPageSchema>

export const OnlineScoringStatusSchema = z
  .object({
    rule_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    suite_assertion: z
      .boolean()
      .meta({
        description: "Set for a test suite's assertion judge, whose rule id is not stable",
        readOnly: true,
      })
      .exactOptional(),
    state: z.enum(['retrying', 'failed', 'skipped']).meta({ readOnly: true }).exactOptional(),
    reason: z
      .enum([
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
      ])
      .meta({ readOnly: true })
      .exactOptional(),
    attempt: z
      .int32()
      .meta({ description: 'The failed delivery while retrying; 0 otherwise', readOnly: true })
      .exactOptional(),
    max_attempts: z
      .int32()
      .meta({
        description: 'Deliveries before giving up while retrying; 0 otherwise',
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'OnlineScoringStatus' })

export type OnlineScoringStatus = z.infer<typeof OnlineScoringStatusSchema>

export const OnlineScoringStatusListSchema = z
  .object({ content: z.array(OnlineScoringStatusSchema).exactOptional() })
  .meta({ ref: 'OnlineScoringStatusList' })

export type OnlineScoringStatusList = z.infer<typeof OnlineScoringStatusListSchema>

export const AutomationRuleEvaluatorUpdateSchema = z
  .object({
    name: z.string().min(0).max(150),
    sampling_rate: z
      .float32()
      .nonnegative()
      .max(1)
      .meta({
        description:
          'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    trigger_scope: z.enum(['production', 'experiment', 'both']).exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description: 'Primary project ID (legacy field, maintained for backwards compatibility)',
      })
      .exactOptional(),
    project_ids: z
      .array(
        z
          .uuid()
          .meta({ description: 'Multiple project IDs (new field for multi-project support)' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Multiple project IDs (new field for multi-project support)' })
      .exactOptional(),
    type: z
      .enum([
        'llm_as_judge',
        'user_defined_metric_python',
        'trace_thread_llm_as_judge',
        'trace_thread_user_defined_metric_python',
        'span_llm_as_judge',
        'span_user_defined_metric_python',
      ])
      .exactOptional(),
    action: z.enum(['evaluator', 'annotation_queue_router']),
  })
  .meta({ ref: 'AutomationRuleEvaluatorUpdate' })

export type AutomationRuleEvaluatorUpdate = z.infer<typeof AutomationRuleEvaluatorUpdateSchema>

export const AutomationRuleEvaluatorUpdateLlmAsJudgeSchema = z
  .intersection(
    AutomationRuleEvaluatorUpdateSchema,
    z.object({
      filters: z.array(TraceFilterSchema).exactOptional(),
      code: LlmAsJudgeCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUpdateLlmAsJudge' })

export type AutomationRuleEvaluatorUpdateLlmAsJudge = z.infer<
  typeof AutomationRuleEvaluatorUpdateLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema = z
  .intersection(
    AutomationRuleEvaluatorUpdateSchema,
    z.object({
      filters: z.array(SpanFilterSchema).exactOptional(),
      code: SpanLlmAsJudgeCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUpdateSpanLlmAsJudge' })

export type AutomationRuleEvaluatorUpdateSpanLlmAsJudge = z.infer<
  typeof AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema = z
  .intersection(
    AutomationRuleEvaluatorUpdateSchema,
    z.object({
      filters: z.array(SpanFilterSchema).exactOptional(),
      code: SpanUserDefinedMetricPythonCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPython' })

export type AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPython = z.infer<
  typeof AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema
>

export const AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema = z
  .intersection(
    AutomationRuleEvaluatorUpdateSchema,
    z.object({
      filters: z.array(TraceThreadFilterSchema).exactOptional(),
      code: TraceThreadLlmAsJudgeCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudge' })

export type AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudge = z.infer<
  typeof AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema = z
  .intersection(
    AutomationRuleEvaluatorUpdateSchema,
    z.object({
      filters: z.array(TraceThreadFilterSchema).exactOptional(),
      code: TraceThreadUserDefinedMetricPythonCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPython' })

export type AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPython = z.infer<
  typeof AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema
>

export const AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema = z
  .intersection(
    AutomationRuleEvaluatorUpdateSchema,
    z.object({
      filters: z.array(TraceFilterSchema).exactOptional(),
      code: UserDefinedMetricPythonCodeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationRuleEvaluatorUpdateUserDefinedMetricPython' })

export type AutomationRuleEvaluatorUpdateUserDefinedMetricPython = z.infer<
  typeof AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema
>

export const FunctionCallSchema = z
  .object({ name: z.string().exactOptional(), arguments: z.string().exactOptional() })
  .meta({ ref: 'FunctionCall' })

export type FunctionCall = z.infer<typeof FunctionCallSchema>

export const ToolCallSchema = z
  .object({
    id: z.string().exactOptional(),
    index: z.int32().exactOptional(),
    type: z.literal('function').exactOptional(),
    function: FunctionCallSchema.exactOptional(),
  })
  .meta({ ref: 'ToolCall' })

export type ToolCall = z.infer<typeof ToolCallSchema>

export const AssistantMessageSchema = z
  .object({
    role: z.enum(['system', 'user', 'assistant', 'tool', 'function']).exactOptional(),
    content: z.string().exactOptional(),
    reasoningContent: z.string().exactOptional(),
    name: z.string().exactOptional(),
    toolCalls: z.array(ToolCallSchema).exactOptional(),
    refusal: z.string().exactOptional(),
    functionCall: FunctionCallSchema.exactOptional(),
  })
  .meta({ ref: 'AssistantMessage' })

export type AssistantMessage = z.infer<typeof AssistantMessageSchema>

export const DeltaSchema = z
  .object({
    role: z.string().exactOptional(),
    content: z.string().exactOptional(),
    reasoningContent: z.string().exactOptional(),
    toolCalls: z.array(ToolCallSchema).exactOptional(),
    functionCall: FunctionCallSchema.exactOptional(),
  })
  .meta({ ref: 'Delta' })

export type Delta = z.infer<typeof DeltaSchema>

export const LogProbSchema = z
  .object({
    token: z.string().exactOptional(),
    logprob: z.number().exactOptional(),
    bytes: z.array(z.int32()).exactOptional(),
  })
  .meta({ ref: 'LogProb' })

export type LogProb = z.infer<typeof LogProbSchema>

export const LogProbsSchema = z
  .object({ content: z.array(LogProbSchema).exactOptional() })
  .meta({ ref: 'LogProbs' })

export type LogProbs = z.infer<typeof LogProbsSchema>

export const ChatCompletionChoiceSchema = z
  .object({
    index: z.int32().exactOptional(),
    message: AssistantMessageSchema.exactOptional(),
    delta: DeltaSchema.exactOptional(),
    finishReason: z.string().exactOptional(),
    logprobs: LogProbsSchema.exactOptional(),
  })
  .meta({ ref: 'ChatCompletionChoice' })

export type ChatCompletionChoice = z.infer<typeof ChatCompletionChoiceSchema>

export const PromptTokensDetailsSchema = z
  .object({ cachedTokens: z.int32().exactOptional(), cacheWriteTokens: z.int32().exactOptional() })
  .meta({ ref: 'PromptTokensDetails' })

export type PromptTokensDetails = z.infer<typeof PromptTokensDetailsSchema>

export const CompletionTokensDetailsSchema = z
  .object({ reasoningTokens: z.int32().exactOptional() })
  .meta({ ref: 'CompletionTokensDetails' })

export type CompletionTokensDetails = z.infer<typeof CompletionTokensDetailsSchema>

export const UsageSchema = z
  .object({
    totalTokens: z.int32().exactOptional(),
    promptTokens: z.int32().exactOptional(),
    promptTokensDetails: PromptTokensDetailsSchema.exactOptional(),
    completionTokens: z.int32().exactOptional(),
    completionTokensDetails: CompletionTokensDetailsSchema.exactOptional(),
  })
  .meta({ ref: 'Usage' })

export type Usage = z.infer<typeof UsageSchema>

export const ChatCompletionResponseSchema = z
  .object({
    id: z.string().exactOptional(),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    model: z.string().exactOptional(),
    choices: z.array(ChatCompletionChoiceSchema).exactOptional(),
    usage: UsageSchema.exactOptional(),
    systemFingerprint: z.string().exactOptional(),
    serviceTier: z.string().exactOptional(),
  })
  .meta({ ref: 'ChatCompletionResponse' })

export type ChatCompletionResponse = z.infer<typeof ChatCompletionResponseSchema>

export const MessageSchema = z
  .object({ role: z.string().min(1), content: JsonNodeSchema })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const StreamOptionsSchema = z
  .object({ includeUsage: z.boolean().exactOptional() })
  .meta({ ref: 'StreamOptions' })

export type StreamOptions = z.infer<typeof StreamOptionsSchema>

export const JsonSchemaSchema = z
  .object({
    name: z.string().exactOptional(),
    strict: z.boolean().exactOptional(),
    schema: z.record(z.string(), z.object({})).exactOptional(),
  })
  .meta({ ref: 'JsonSchema' })

export type JsonSchema = z.infer<typeof JsonSchemaSchema>

export const ResponseFormatSchema = z
  .object({
    type: z.enum(['text', 'json_object', 'json_schema']).exactOptional(),
    jsonSchema: JsonSchemaSchema.exactOptional(),
  })
  .meta({ ref: 'ResponseFormat' })

export type ResponseFormat = z.infer<typeof ResponseFormatSchema>

export const FunctionSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    strict: z.boolean().exactOptional(),
    parameters: z.record(z.string(), z.object({})).exactOptional(),
  })
  .meta({ ref: 'Function' })

export type Function = z.infer<typeof FunctionSchema>

export const ToolSchema = z
  .object({ type: z.literal('function').exactOptional(), function: FunctionSchema.exactOptional() })
  .meta({ ref: 'Tool' })

export type Tool = z.infer<typeof ToolSchema>

export const PromptCacheOptionsSchema = z
  .object({ mode: z.string().exactOptional(), ttl: z.string().exactOptional() })
  .meta({ ref: 'PromptCacheOptions' })

export type PromptCacheOptions = z.infer<typeof PromptCacheOptionsSchema>

export const ChatCompletionRequestSchema = z
  .object({
    model: z.string().exactOptional(),
    messages: z.array(MessageSchema).exactOptional(),
    temperature: z.number().exactOptional(),
    topP: z.number().exactOptional(),
    n: z.int32().exactOptional(),
    stream: z.boolean().exactOptional(),
    streamOptions: StreamOptionsSchema.exactOptional(),
    stop: z.array(z.string()).exactOptional(),
    maxTokens: z.int32().exactOptional(),
    maxCompletionTokens: z.int32().exactOptional(),
    presencePenalty: z.number().exactOptional(),
    frequencyPenalty: z.number().exactOptional(),
    logitBias: z.record(z.string(), z.int32()).exactOptional(),
    user: z.string().exactOptional(),
    responseFormat: ResponseFormatSchema.exactOptional(),
    seed: z.int32().exactOptional(),
    tools: z.array(ToolSchema).exactOptional(),
    toolChoice: z.object({}).exactOptional(),
    parallelToolCalls: z.boolean().exactOptional(),
    store: z.boolean().exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    reasoningEffort: z.string().exactOptional(),
    serviceTier: z.string().exactOptional(),
    promptCacheKey: z.string().exactOptional(),
    promptCacheOptions: PromptCacheOptionsSchema.exactOptional(),
    logprobs: z.boolean().exactOptional(),
    topLogprobs: z.int32().exactOptional(),
    functions: z.array(FunctionSchema).exactOptional(),
    functionCall: FunctionCallSchema.exactOptional(),
  })
  .meta({ ref: 'ChatCompletionRequest' })

export type ChatCompletionRequest = z.infer<typeof ChatCompletionRequestSchema>

export const DashboardPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    workspace_id: z.string().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    name: z.string().min(1).max(120),
    type: z.enum(['multi_project', 'experiments']).exactOptional(),
    scope: z.enum(['workspace', 'insights']).meta({ readOnly: true }).exactOptional(),
    description: z.string().min(0).max(1000).exactOptional(),
    config: JsonNodePublicSchema,
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Dashboard_Public' })

export type DashboardPublic = z.infer<typeof DashboardPublicSchema>

export const DashboardWriteSchema = z
  .object({
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dashboard is created at workspace level.',
      })
      .exactOptional(),
    name: z.string().min(1).max(120),
    type: z.enum(['multi_project', 'experiments']).exactOptional(),
    description: z.string().min(0).max(1000).exactOptional(),
    config: JsonNodeWriteSchema,
  })
  .meta({ ref: 'Dashboard_Write' })

export type DashboardWrite = z.infer<typeof DashboardWriteSchema>

export const DashboardPagePublicSchema = z
  .object({
    content: z.array(DashboardPublicSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    sortable_by: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DashboardPage_Public' })

export type DashboardPagePublic = z.infer<typeof DashboardPagePublicSchema>

export const DashboardWidgetQueryRequestSchema = z
  .object({
    interval_start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
      })
      .exactOptional(),
    interval_end: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
      })
      .exactOptional(),
    input: z
      .string()
      .regex(/^[A-Za-z_][A-Za-z0-9_]*$/)
      .min(0)
      .max(100)
      .meta({
        description: 'For a view widget: the name of the view input whose saved query to run.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          "For a view widget: the version of the widget's view to read the input from. Omit for the version the saved widget pins.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'DashboardWidgetQueryRequest' })

export type DashboardWidgetQueryRequest = z.infer<typeof DashboardWidgetQueryRequestSchema>

export const DashboardUpdatePublicSchema = z
  .object({
    name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(1)
      .max(120)
      .exactOptional(),
    type: z.enum(['multi_project', 'experiments']).exactOptional(),
    description: z.string().min(0).max(1000).exactOptional(),
    config: JsonNodePublicSchema.exactOptional(),
  })
  .meta({ ref: 'DashboardUpdate_Public' })

export type DashboardUpdatePublic = z.infer<typeof DashboardUpdatePublicSchema>

export const EvaluatorItemPublicSchema = z
  .object({
    name: z.string().min(1),
    type: z.enum(['llm_judge', 'code_metric']),
    config: JsonNodePublicSchema,
  })
  .meta({ description: 'Default evaluators for items in this version', readOnly: true })
  .meta({ ref: 'EvaluatorItem_Public' })

export type EvaluatorItemPublic = z.infer<typeof EvaluatorItemPublicSchema>

export const ExecutionPolicyPublicSchema = z
  .object({
    runs_per_item: z.int32().min(1).max(100).exactOptional(),
    pass_threshold: z.int32().min(1).max(100).exactOptional(),
  })
  .meta({ description: 'Default execution policy for items in this version', readOnly: true })
  .meta({ ref: 'ExecutionPolicy_Public' })

export type ExecutionPolicyPublic = z.infer<typeof ExecutionPolicyPublicSchema>

export const DatasetVersionPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    version_hash: z.string().meta({ readOnly: true }).exactOptional(),
    tags: z
      .array(z.string().meta({ readOnly: true }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true })
      .exactOptional(),
    is_latest: z
      .boolean()
      .meta({
        description: 'Indicates whether this is the latest version of the dataset',
        readOnly: true,
      })
      .exactOptional(),
    version_name: z
      .string()
      .meta({
        description: "Sequential version name formatted as 'v1', 'v2', etc.",
        readOnly: true,
      })
      .exactOptional(),
    items_total: z
      .int32()
      .meta({ description: 'Total number of items in this version', readOnly: true })
      .exactOptional(),
    items_added: z
      .int32()
      .meta({ description: 'Number of items added since last version', readOnly: true })
      .exactOptional(),
    items_modified: z
      .int32()
      .meta({ description: 'Number of items modified since last version', readOnly: true })
      .exactOptional(),
    items_deleted: z
      .int32()
      .meta({ description: 'Number of items deleted since last version', readOnly: true })
      .exactOptional(),
    change_description: z.string().meta({ readOnly: true }).exactOptional(),
    metadata: z
      .record(z.string(), z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    evaluators: z
      .array(EvaluatorItemPublicSchema)
      .meta({ description: 'Default evaluators for items in this version', readOnly: true })
      .exactOptional(),
    execution_policy: ExecutionPolicyPublicSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DatasetVersion_Public' })

export type DatasetVersionPublic = z.infer<typeof DatasetVersionPublicSchema>

export const DatasetItemChangesPublicSchema = z
  .object({})
  .meta({ ref: 'DatasetItemChanges_Public' })

export type DatasetItemChangesPublic = z.infer<typeof DatasetItemChangesPublicSchema>

export const DatasetItemFilterSchema = z
  .object({
    field: z.string().exactOptional(),
    operator: z
      .enum([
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
      ])
      .exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({
    description:
      "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
  })
  .meta({ ref: 'DatasetItemFilter' })

export type DatasetItemFilter = z.infer<typeof DatasetItemFilterSchema>

export const EvaluatorItemSchema = z
  .object({
    name: z.string().min(1),
    type: z.enum(['llm_judge', 'code_metric']),
    config: JsonNodeSchema,
  })
  .meta({ ref: 'EvaluatorItem' })

export type EvaluatorItem = z.infer<typeof EvaluatorItemSchema>

export const ExecutionPolicySchema = z
  .object({
    runs_per_item: z.int32().min(1).max(100).exactOptional(),
    pass_threshold: z.int32().min(1).max(100).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ExecutionPolicy' })

export type ExecutionPolicy = z.infer<typeof ExecutionPolicySchema>

export const DatasetItemUpdateSchema = z
  .object({
    input: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .meta({ description: 'Dataset item input' })
      .exactOptional(),
    expected_output: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .meta({ description: 'Dataset item expected output' })
      .exactOptional(),
    metadata: JsonNodeSchema.exactOptional(),
    data: JsonNodeSchema.exactOptional(),
    description: z.string().meta({ description: 'Dataset item description' }).exactOptional(),
    tags: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags' })
      .exactOptional(),
    tags_to_add: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags to add' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags to add' })
      .exactOptional(),
    tags_to_remove: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags to remove' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags to remove' })
      .exactOptional(),
    evaluators: z.array(EvaluatorItemSchema).meta({ description: 'Evaluators' }).exactOptional(),
    execution_policy: ExecutionPolicySchema.exactOptional(),
    clear_execution_policy: z
      .boolean()
      .meta({
        description:
          'When true, clears the item-level execution policy (falls back to dataset-level)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Dataset item update request' })
  .meta({ ref: 'DatasetItemUpdate' })

export type DatasetItemUpdate = z.infer<typeof DatasetItemUpdateSchema>

export const DatasetItemBatchUpdateSchema = z
  .object({
    ids: z
      .array(
        z
          .uuid()
          .meta({
            description:
              "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
          }),
      )
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
      })
      .exactOptional(),
    filters: z.array(DatasetItemFilterSchema).exactOptional(),
    dataset_id: z
      .uuid()
      .meta({
        description: "Dataset ID. Required when using 'filters', optional when using 'ids'.",
      })
      .exactOptional(),
    update: DatasetItemUpdateSchema,
    merge_tags: z
      .boolean()
      .meta({
        description:
          "If true, merge tags with existing tags instead of replacing them. Default: false. When using 'filters', this is automatically set to true.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to batch update multiple dataset items' })
  .meta({ ref: 'DatasetItemBatchUpdate' })

export type DatasetItemBatchUpdate = z.infer<typeof DatasetItemBatchUpdateSchema>

export const DatasetVersionSummarySchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier of the version' }).exactOptional(),
    version_hash: z.string().meta({ description: 'Hash of the version content' }).exactOptional(),
    version_name: z
      .string()
      .meta({ description: "Sequential version name formatted as 'v1', 'v2', etc." })
      .exactOptional(),
    change_description: z
      .string()
      .meta({ description: 'Description of changes in this version' })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ description: 'Tags associated with this version' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags associated with this version' })
      .exactOptional(),
  })
  .meta({ description: 'Summary of the latest dataset version', readOnly: true })
  .meta({ ref: 'DatasetVersionSummary' })

export type DatasetVersionSummary = z.infer<typeof DatasetVersionSummarySchema>

export const DatasetSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(1),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
      })
      .exactOptional(),
    type: z.enum(['dataset', 'evaluation_suite']).exactOptional(),
    visibility: z.enum(['private', 'public']).exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    experiment_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    dataset_items_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    optimization_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    most_recent_experiment_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    last_created_experiment_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    most_recent_optimization_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    last_created_optimization_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    status: z
      .enum(['unknown', 'processing', 'completed', 'failed'])
      .meta({ readOnly: true })
      .exactOptional(),
    latest_version: DatasetVersionSummarySchema.exactOptional(),
  })
  .meta({ ref: 'Dataset' })

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(1),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
      })
      .exactOptional(),
    type: z.enum(['dataset', 'evaluation_suite']).exactOptional(),
    visibility: z.enum(['private', 'public']).exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
  })
  .meta({ ref: 'Dataset_Write' })

export type DatasetWrite = z.infer<typeof DatasetWriteSchema>

export const AssertionResultSchema = z
  .object({
    value: z.string().exactOptional(),
    passed: z.boolean().exactOptional(),
    reason: z.string().exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'AssertionResult' })

export type AssertionResult = z.infer<typeof AssertionResultSchema>

export const CommentSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    text: z.string().min(1),
    source_queue_id: z.uuid().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const JsonListStringSchema = z
  .union([z.object({}), z.array(z.object({})), z.string()])
  .meta({ ref: 'JsonListString' })

export type JsonListString = z.infer<typeof JsonListStringSchema>

export const ValueEntrySchema = z
  .object({
    value: z.number().exactOptional(),
    reason: z.string().exactOptional(),
    category_name: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    span_type: z.string().exactOptional(),
    span_id: z.string().exactOptional(),
    source_queue_id: z.string().exactOptional(),
    author: z.string().exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ValueEntry' })

export type ValueEntry = z.infer<typeof ValueEntrySchema>

export const FeedbackScoreSchema = z
  .object({
    name: z.string().min(1),
    category_name: z.string().exactOptional(),
    value: z.number().min(-1000000000).max(1000000000),
    reason: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']),
    source_queue_id: z.uuid().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    value_by_author: z
      .record(z.string(), ValueEntrySchema)
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'FeedbackScore' })

export type FeedbackScore = z.infer<typeof FeedbackScoreSchema>

export const ExperimentItemSchema = z
  .object({
    id: z.uuid().exactOptional(),
    experiment_id: z.uuid(),
    dataset_item_id: z.uuid(),
    trace_id: z.uuid(),
    project_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .exactOptional(),
    input: JsonListStringSchema.exactOptional(),
    output: JsonListStringSchema.exactOptional(),
    trace_metadata: JsonListStringSchema.exactOptional(),
    feedback_scores: z.array(FeedbackScoreSchema).meta({ readOnly: true }).exactOptional(),
    comments: z.array(CommentSchema).meta({ readOnly: true }).exactOptional(),
    total_estimated_cost: z.number().meta({ readOnly: true }).exactOptional(),
    duration: z.number().meta({ readOnly: true }).exactOptional(),
    usage: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ readOnly: true }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    trace_visibility_mode: z.enum(['default', 'hidden']).meta({ readOnly: true }).exactOptional(),
    description: z.string().meta({ readOnly: true }).exactOptional(),
    execution_policy: ExecutionPolicySchema.exactOptional(),
    assertion_results: z.array(AssertionResultSchema).meta({ readOnly: true }).exactOptional(),
    status: z.enum(['passed', 'failed']).meta({ readOnly: true }).exactOptional(),
    dataset_item_data: JsonNodeSchema.exactOptional(),
  })
  .meta({ ref: 'ExperimentItem' })

export type ExperimentItem = z.infer<typeof ExperimentItemSchema>

export const ExperimentRunSummarySchema = z
  .object({
    passed_runs: z.int32().exactOptional(),
    total_runs: z.int32().exactOptional(),
    status: z.enum(['passed', 'failed']).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ExperimentRunSummary' })

export type ExperimentRunSummary = z.infer<typeof ExperimentRunSummarySchema>

export const DatasetItemSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      })
      .exactOptional(),
    dataset_item_id: z
      .uuid()
      .meta({
        description:
          "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
        readOnly: true,
      })
      .exactOptional(),
    trace_id: z.uuid().exactOptional(),
    span_id: z.uuid().exactOptional(),
    source: z.enum(['manual', 'trace', 'span', 'sdk']),
    data: JsonNodeSchema,
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    evaluators: z.array(EvaluatorItemSchema).exactOptional(),
    execution_policy: ExecutionPolicySchema.exactOptional(),
    experiment_items: z.array(ExperimentItemSchema).meta({ readOnly: true }).exactOptional(),
    run_summaries_by_experiment: z
      .record(z.string(), ExperimentRunSummarySchema)
      .meta({ readOnly: true })
      .exactOptional(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DatasetItem' })

export type DatasetItem = z.infer<typeof DatasetItemSchema>

export const DatasetItemBatchSchema = z
  .object({
    dataset_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .meta({ description: 'If null, dataset_id must be provided' })
      .exactOptional(),
    dataset_id: z
      .uuid()
      .meta({ description: 'If null, dataset_name must be provided' })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
      })
      .exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description:
          'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
      })
      .exactOptional(),
    items: z.array(DatasetItemSchema).min(1).max(1000),
    batch_group_id: z
      .uuid()
      .meta({
        description:
          'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      })
      .exactOptional(),
    copy_from_dataset_id: z
      .uuid()
      .meta({
        description:
          "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
      })
      .exactOptional(),
    copy_from_version_id: z
      .uuid()
      .meta({
        description:
          'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DatasetItemBatch' })

export type DatasetItemBatch = z.infer<typeof DatasetItemBatchSchema>

export const EvaluatorItemWriteSchema = z
  .object({
    name: z.string().min(1),
    type: z.enum(['llm_judge', 'code_metric']),
    config: JsonNodeWriteSchema,
  })
  .meta({ ref: 'EvaluatorItem_Write' })

export type EvaluatorItemWrite = z.infer<typeof EvaluatorItemWriteSchema>

export const ExecutionPolicyWriteSchema = z
  .object({
    runs_per_item: z.int32().min(1).max(100).exactOptional(),
    pass_threshold: z.int32().min(1).max(100).exactOptional(),
  })
  .meta({ ref: 'ExecutionPolicy_Write' })

export type ExecutionPolicyWrite = z.infer<typeof ExecutionPolicyWriteSchema>

export const DatasetItemWriteSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      })
      .exactOptional(),
    trace_id: z.uuid().exactOptional(),
    span_id: z.uuid().exactOptional(),
    source: z.enum(['manual', 'trace', 'span', 'sdk']),
    data: JsonNodeSchema,
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    evaluators: z.array(EvaluatorItemWriteSchema).exactOptional(),
    execution_policy: ExecutionPolicyWriteSchema.exactOptional(),
  })
  .meta({ ref: 'DatasetItem_Write' })

export type DatasetItemWrite = z.infer<typeof DatasetItemWriteSchema>

export const DatasetItemBatchWriteSchema = z
  .object({
    dataset_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .meta({ description: 'If null, dataset_id must be provided' })
      .exactOptional(),
    dataset_id: z
      .uuid()
      .meta({ description: 'If null, dataset_name must be provided' })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
      })
      .exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description:
          'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
      })
      .exactOptional(),
    items: z.array(DatasetItemWriteSchema).min(1).max(1000),
    batch_group_id: z
      .uuid()
      .meta({
        description:
          'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      })
      .exactOptional(),
    copy_from_dataset_id: z
      .uuid()
      .meta({
        description:
          "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
      })
      .exactOptional(),
    copy_from_version_id: z
      .uuid()
      .meta({
        description:
          'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DatasetItemBatch_Write' })

export type DatasetItemBatchWrite = z.infer<typeof DatasetItemBatchWriteSchema>

export const SpanEnrichmentOptionsSchema = z
  .object({
    includeTags: z.boolean().exactOptional(),
    includeFeedbackScores: z.boolean().exactOptional(),
    includeComments: z.boolean().exactOptional(),
    includeUsage: z.boolean().exactOptional(),
    includeMetadata: z.boolean().exactOptional(),
  })
  .meta({ description: 'Options for enriching span data' })
  .meta({ ref: 'SpanEnrichmentOptions' })

export type SpanEnrichmentOptions = z.infer<typeof SpanEnrichmentOptionsSchema>

export const CreateDatasetItemsFromSpansRequestSchema = z
  .object({
    span_ids: z
      .array(z.uuid().meta({ description: 'Set of span IDs to add to the dataset' }))
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Set of span IDs to add to the dataset' }),
    enrichment_options: SpanEnrichmentOptionsSchema,
    evaluators: z
      .array(EvaluatorItemSchema)
      .meta({ description: 'Optional evaluators to apply to the created items' })
      .exactOptional(),
    execution_policy: ExecutionPolicySchema.exactOptional(),
    field_mappings: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
          }),
      )
      .meta({
        description:
          "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateDatasetItemsFromSpansRequest' })

export type CreateDatasetItemsFromSpansRequest = z.infer<
  typeof CreateDatasetItemsFromSpansRequestSchema
>

export const TraceEnrichmentOptionsSchema = z
  .object({
    includeSpans: z.boolean().exactOptional(),
    includeTags: z.boolean().exactOptional(),
    includeFeedbackScores: z.boolean().exactOptional(),
    includeComments: z.boolean().exactOptional(),
    includeUsage: z.boolean().exactOptional(),
    includeMetadata: z.boolean().exactOptional(),
  })
  .meta({ description: 'Options for enriching trace data' })
  .meta({ ref: 'TraceEnrichmentOptions' })

export type TraceEnrichmentOptions = z.infer<typeof TraceEnrichmentOptionsSchema>

export const CreateDatasetItemsFromTracesRequestSchema = z
  .object({
    trace_ids: z
      .array(z.uuid().meta({ description: 'Set of trace IDs to add to the dataset' }))
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Set of trace IDs to add to the dataset' }),
    enrichment_options: TraceEnrichmentOptionsSchema,
    evaluators: z
      .array(EvaluatorItemSchema)
      .meta({ description: 'Optional evaluators to apply to the created items' })
      .exactOptional(),
    execution_policy: ExecutionPolicySchema.exactOptional(),
    field_mappings: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
          }),
      )
      .meta({
        description:
          "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateDatasetItemsFromTracesRequest' })

export type CreateDatasetItemsFromTracesRequest = z.infer<
  typeof CreateDatasetItemsFromTracesRequestSchema
>

export const DatasetIdentifierSchema = z
  .object({ dataset_name: z.string().min(1), project_name: z.string().exactOptional() })
  .meta({ ref: 'DatasetIdentifier' })

export type DatasetIdentifier = z.infer<typeof DatasetIdentifierSchema>

export const DatasetItemsDeleteSchema = z
  .object({
    item_ids: z
      .array(
        z
          .uuid()
          .meta({
            description:
              "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
          }),
      )
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
      })
      .exactOptional(),
    dataset_id: z
      .uuid()
      .meta({
        description:
          "Dataset ID to scope the deletion. Required when using 'filters'. Mutually exclusive with 'item_ids'.",
      })
      .exactOptional(),
    filters: z
      .array(DatasetItemFilterSchema)
      .meta({
        description:
          "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
      })
      .exactOptional(),
    batch_group_id: z
      .uuid()
      .meta({
        description:
          'Optional batch group ID to group multiple delete operations into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to delete multiple dataset items' })
  .meta({ ref: 'DatasetItemsDelete' })

export type DatasetItemsDelete = z.infer<typeof DatasetItemsDeleteSchema>

export const DatasetExpansionResponseSchema = z
  .object({
    generated_samples: z
      .array(DatasetItemSchema)
      .meta({ description: 'List of generated synthetic dataset items' })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Model used for generation', examples: ['gpt-4'] })
      .exactOptional(),
    total_generated: z
      .int32()
      .meta({ description: 'Total number of samples generated', examples: [10] })
      .exactOptional(),
    generation_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Generation timestamp', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'DatasetExpansionResponse' })

export type DatasetExpansionResponse = z.infer<typeof DatasetExpansionResponseSchema>

export const DatasetExpansionSchema = z
  .object({
    model: z
      .string()
      .min(1)
      .meta({ description: 'The model to use for synthetic data generation', examples: ['gpt-4'] }),
    sample_count: z
      .int32()
      .min(1)
      .max(200)
      .meta({ description: 'Number of synthetic samples to generate', examples: [10] })
      .exactOptional(),
    preserve_fields: z
      .array(
        z
          .string()
          .meta({
            description: 'Fields to preserve patterns from original data',
            examples: ['["input","expected_output"]'],
          }),
      )
      .meta({
        description: 'Fields to preserve patterns from original data',
        examples: [['input', 'expected_output']],
      })
      .exactOptional(),
    variation_instructions: z
      .string()
      .meta({
        description: 'Additional instructions for data variation',
        examples: ['Create variations that test edge cases'],
      })
      .exactOptional(),
    custom_prompt: z
      .string()
      .meta({ description: 'Custom prompt to use for generation instead of auto-generated one' })
      .exactOptional(),
    max_completion_tokens: z
      .int32()
      .min(100)
      .meta({
        description:
          'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DatasetExpansion' })

export type DatasetExpansion = z.infer<typeof DatasetExpansionSchema>

export const DatasetExpansionWriteSchema = z
  .object({
    model: z
      .string()
      .min(1)
      .meta({ description: 'The model to use for synthetic data generation', examples: ['gpt-4'] }),
    sample_count: z
      .int32()
      .min(1)
      .max(200)
      .meta({ description: 'Number of synthetic samples to generate', examples: [10] })
      .exactOptional(),
    preserve_fields: z
      .array(
        z
          .string()
          .meta({
            description: 'Fields to preserve patterns from original data',
            examples: ['["input","expected_output"]'],
          }),
      )
      .meta({
        description: 'Fields to preserve patterns from original data',
        examples: [['input', 'expected_output']],
      })
      .exactOptional(),
    variation_instructions: z
      .string()
      .meta({
        description: 'Additional instructions for data variation',
        examples: ['Create variations that test edge cases'],
      })
      .exactOptional(),
    custom_prompt: z
      .string()
      .meta({ description: 'Custom prompt to use for generation instead of auto-generated one' })
      .exactOptional(),
    max_completion_tokens: z
      .int32()
      .min(100)
      .meta({
        description:
          'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DatasetExpansion_Write' })

export type DatasetExpansionWrite = z.infer<typeof DatasetExpansionWriteSchema>

export const AssertionResultCompareSchema = z
  .object({
    value: z.string().exactOptional(),
    passed: z.boolean().exactOptional(),
    reason: z.string().exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'AssertionResult_Compare' })

export type AssertionResultCompare = z.infer<typeof AssertionResultCompareSchema>

export const ColumnCompareSchema = z
  .object({
    name: z.string().exactOptional(),
    types: z
      .array(z.enum(['string', 'number', 'object', 'boolean', 'array', 'null']))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    filter_field_prefix: z.string().exactOptional(),
    filterField: z
      .string()
      .meta({ description: 'The field to use for filtering', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Column_Compare' })

export type ColumnCompare = z.infer<typeof ColumnCompareSchema>

export const CommentCompareSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    text: z.string().min(1),
    source_queue_id: z.uuid().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'Comment_Compare' })

export type CommentCompare = z.infer<typeof CommentCompareSchema>

export const JsonNodeCompareSchema = z.object({}).meta({ ref: 'JsonNode_Compare' })

export type JsonNodeCompare = z.infer<typeof JsonNodeCompareSchema>

export const EvaluatorItemCompareSchema = z
  .object({
    name: z.string().min(1),
    type: z.enum(['llm_judge', 'code_metric']),
    config: JsonNodeCompareSchema,
  })
  .meta({ ref: 'EvaluatorItem_Compare' })

export type EvaluatorItemCompare = z.infer<typeof EvaluatorItemCompareSchema>

export const ExecutionPolicyCompareSchema = z
  .object({
    runs_per_item: z.int32().min(1).max(100).exactOptional(),
    pass_threshold: z.int32().min(1).max(100).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ExecutionPolicy_Compare' })

export type ExecutionPolicyCompare = z.infer<typeof ExecutionPolicyCompareSchema>

export const JsonListStringCompareSchema = z
  .union([z.object({}), z.array(z.object({})), z.string()])
  .meta({ readOnly: true })
  .meta({ ref: 'JsonListString_Compare' })

export type JsonListStringCompare = z.infer<typeof JsonListStringCompareSchema>

export const ValueEntryCompareSchema = z
  .object({
    value: z.number().exactOptional(),
    reason: z.string().exactOptional(),
    category_name: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    span_type: z.string().exactOptional(),
    span_id: z.string().exactOptional(),
    source_queue_id: z.string().exactOptional(),
    author: z.string().exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ValueEntry_Compare' })

export type ValueEntryCompare = z.infer<typeof ValueEntryCompareSchema>

export const FeedbackScoreCompareSchema = z
  .object({
    name: z.string().min(1),
    category_name: z.string().exactOptional(),
    value: z.number().min(-1000000000).max(1000000000),
    reason: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']),
    source_queue_id: z.uuid().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    value_by_author: z
      .record(z.string(), ValueEntryCompareSchema)
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'FeedbackScore_Compare' })

export type FeedbackScoreCompare = z.infer<typeof FeedbackScoreCompareSchema>

export const ExperimentItemCompareSchema = z
  .object({
    id: z.uuid().exactOptional(),
    experiment_id: z.uuid(),
    dataset_item_id: z.uuid(),
    trace_id: z.uuid(),
    project_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    input: JsonListStringCompareSchema.exactOptional(),
    output: JsonListStringCompareSchema.exactOptional(),
    trace_metadata: JsonListStringCompareSchema.exactOptional(),
    feedback_scores: z.array(FeedbackScoreCompareSchema).meta({ readOnly: true }).exactOptional(),
    comments: z.array(CommentCompareSchema).meta({ readOnly: true }).exactOptional(),
    total_estimated_cost: z.number().meta({ readOnly: true }).exactOptional(),
    duration: z.number().meta({ readOnly: true }).exactOptional(),
    usage: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ readOnly: true }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    trace_visibility_mode: z.enum(['default', 'hidden']).meta({ readOnly: true }).exactOptional(),
    description: z.string().meta({ readOnly: true }).exactOptional(),
    execution_policy: ExecutionPolicyCompareSchema.exactOptional(),
    assertion_results: z
      .array(AssertionResultCompareSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    status: z.enum(['passed', 'failed']).meta({ readOnly: true }).exactOptional(),
    dataset_item_data: JsonNodeSchema.exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ExperimentItem_Compare' })

export type ExperimentItemCompare = z.infer<typeof ExperimentItemCompareSchema>

export const ExperimentRunSummaryCompareSchema = z
  .object({
    passed_runs: z.int32().exactOptional(),
    total_runs: z.int32().exactOptional(),
    status: z.enum(['passed', 'failed']).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ExperimentRunSummary_Compare' })

export type ExperimentRunSummaryCompare = z.infer<typeof ExperimentRunSummaryCompareSchema>

export const DatasetItemCompareSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      })
      .exactOptional(),
    dataset_item_id: z
      .uuid()
      .meta({
        description:
          "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
        readOnly: true,
      })
      .exactOptional(),
    trace_id: z.uuid().exactOptional(),
    span_id: z.uuid().exactOptional(),
    source: z.enum(['manual', 'trace', 'span', 'sdk']),
    data: JsonNodeSchema,
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    evaluators: z.array(EvaluatorItemCompareSchema).exactOptional(),
    execution_policy: ExecutionPolicyCompareSchema.exactOptional(),
    experiment_items: z.array(ExperimentItemCompareSchema).meta({ readOnly: true }).exactOptional(),
    run_summaries_by_experiment: z
      .record(z.string(), ExperimentRunSummaryCompareSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DatasetItem_Compare' })

export type DatasetItemCompare = z.infer<typeof DatasetItemCompareSchema>

export const DatasetItemPageCompareSchema = z
  .object({
    content: z.array(DatasetItemCompareSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    columns: z
      .array(ColumnCompareSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DatasetItemPage_Compare' })

export type DatasetItemPageCompare = z.infer<typeof DatasetItemPageCompareSchema>

export const DatasetVersionSummaryPublicSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier of the version' }).exactOptional(),
    version_hash: z.string().meta({ description: 'Hash of the version content' }).exactOptional(),
    version_name: z
      .string()
      .meta({ description: "Sequential version name formatted as 'v1', 'v2', etc." })
      .exactOptional(),
    change_description: z
      .string()
      .meta({ description: 'Description of changes in this version' })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ description: 'Tags associated with this version' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags associated with this version' })
      .exactOptional(),
  })
  .meta({ description: 'Summary of the latest dataset version', readOnly: true })
  .meta({ ref: 'DatasetVersionSummary_Public' })

export type DatasetVersionSummaryPublic = z.infer<typeof DatasetVersionSummaryPublicSchema>

export const DatasetPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(1),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    type: z.enum(['dataset', 'evaluation_suite']).exactOptional(),
    visibility: z.enum(['private', 'public']).exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    experiment_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    dataset_items_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    optimization_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    most_recent_experiment_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    last_created_experiment_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    most_recent_optimization_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    last_created_optimization_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    status: z
      .enum(['unknown', 'processing', 'completed', 'failed'])
      .meta({ readOnly: true })
      .exactOptional(),
    latest_version: DatasetVersionSummaryPublicSchema.exactOptional(),
  })
  .meta({ ref: 'Dataset_Public' })

export type DatasetPublic = z.infer<typeof DatasetPublicSchema>

export const DatasetPagePublicSchema = z
  .object({
    content: z.array(DatasetPublicSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DatasetPage_Public' })

export type DatasetPagePublic = z.infer<typeof DatasetPagePublicSchema>

export const DatasetIdentifierPublicSchema = z
  .object({ dataset_name: z.string().min(1), project_name: z.string().exactOptional() })
  .meta({ ref: 'DatasetIdentifier_Public' })

export type DatasetIdentifierPublic = z.infer<typeof DatasetIdentifierPublicSchema>

export const ProjectStatItemObjectPublicSchema = z
  .object({
    name: z.string().exactOptional(),
    type: z.enum(['COUNT', 'PERCENTAGE', 'AVG']).exactOptional(),
  })
  .meta({ ref: 'ProjectStatItemObject_Public' })

export type ProjectStatItemObjectPublic = z.infer<typeof ProjectStatItemObjectPublicSchema>

export const AvgValueStatPublicSchema = z
  .intersection(ProjectStatItemObjectPublicSchema, z.object({ value: z.number().exactOptional() }))
  .meta({ ref: 'AvgValueStat_Public' })

export type AvgValueStatPublic = z.infer<typeof AvgValueStatPublicSchema>

export const CountValueStatPublicSchema = z
  .intersection(
    ProjectStatItemObjectPublicSchema,
    z.object({
      value: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CountValueStat_Public' })

export type CountValueStatPublic = z.infer<typeof CountValueStatPublicSchema>

export const PercentageValuesPublicSchema = z
  .object({
    p50: z.number().exactOptional(),
    p90: z.number().exactOptional(),
    p99: z.number().exactOptional(),
  })
  .meta({ ref: 'PercentageValues_Public' })

export type PercentageValuesPublic = z.infer<typeof PercentageValuesPublicSchema>

export const PercentageValueStatPublicSchema = z
  .intersection(
    ProjectStatItemObjectPublicSchema,
    z.object({ value: PercentageValuesPublicSchema.exactOptional() }),
  )
  .meta({ ref: 'PercentageValueStat_Public' })

export type PercentageValueStatPublic = z.infer<typeof PercentageValueStatPublicSchema>

export const ProjectStatsPublicSchema = z
  .object({ stats: z.array(ProjectStatItemObjectPublicSchema).exactOptional() })
  .meta({ ref: 'ProjectStats_Public' })

export type ProjectStatsPublic = z.infer<typeof ProjectStatsPublicSchema>

export const DatasetExportJobPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    dataset_name: z.string().meta({ readOnly: true }).exactOptional(),
    status: z
      .enum(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'])
      .meta({ readOnly: true })
      .exactOptional(),
    file_path: z.string().meta({ readOnly: true }).exactOptional(),
    error_message: z.string().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    viewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DatasetExportJob_Public' })

export type DatasetExportJobPublic = z.infer<typeof DatasetExportJobPublicSchema>

export const ExperimentItemPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    experiment_id: z.uuid(),
    dataset_item_id: z.uuid(),
    trace_id: z.uuid(),
    project_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    trace_visibility_mode: z.enum(['default', 'hidden']).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ExperimentItem_Public' })

export type ExperimentItemPublic = z.infer<typeof ExperimentItemPublicSchema>

export const ExperimentRunSummaryPublicSchema = z
  .object({
    passed_runs: z.int32().exactOptional(),
    total_runs: z.int32().exactOptional(),
    status: z.enum(['passed', 'failed']).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ExperimentRunSummary_Public' })

export type ExperimentRunSummaryPublic = z.infer<typeof ExperimentRunSummaryPublicSchema>

export const DatasetItemPublicSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      })
      .exactOptional(),
    dataset_item_id: z
      .uuid()
      .meta({
        description:
          "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
        readOnly: true,
      })
      .exactOptional(),
    trace_id: z.uuid().exactOptional(),
    span_id: z.uuid().exactOptional(),
    source: z.enum(['manual', 'trace', 'span', 'sdk']),
    data: JsonNodeSchema,
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    evaluators: z.array(EvaluatorItemPublicSchema).exactOptional(),
    execution_policy: ExecutionPolicyPublicSchema.exactOptional(),
    experiment_items: z.array(ExperimentItemPublicSchema).meta({ readOnly: true }).exactOptional(),
    run_summaries_by_experiment: z
      .record(z.string(), ExperimentRunSummaryPublicSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DatasetItem_Public' })

export type DatasetItemPublic = z.infer<typeof DatasetItemPublicSchema>

export const ColumnPublicSchema = z
  .object({
    name: z.string().exactOptional(),
    types: z
      .array(z.enum(['string', 'number', 'object', 'boolean', 'array', 'null']))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    filter_field_prefix: z.string().exactOptional(),
    filterField: z
      .string()
      .meta({ description: 'The field to use for filtering', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Column_Public' })

export type ColumnPublic = z.infer<typeof ColumnPublicSchema>

export const DatasetItemPagePublicSchema = z
  .object({
    content: z.array(DatasetItemPublicSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    columns: z
      .array(ColumnPublicSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'DatasetItemPage_Public' })

export type DatasetItemPagePublic = z.infer<typeof DatasetItemPagePublicSchema>

export const ColumnSchema = z
  .object({
    name: z.string().exactOptional(),
    types: z
      .array(z.enum(['string', 'number', 'object', 'boolean', 'array', 'null']))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    filter_field_prefix: z.string().exactOptional(),
    filterField: z
      .string()
      .meta({ description: 'The field to use for filtering', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Column' })

export type Column = z.infer<typeof ColumnSchema>

export const PageColumnsSchema = z
  .object({ columns: z.array(ColumnSchema).exactOptional() })
  .meta({ ref: 'PageColumns' })

export type PageColumns = z.infer<typeof PageColumnsSchema>

export const ChunkedOutputJsonNodeSchema = z
  .object({
    type: z.object({ typeName: z.string().exactOptional() }).exactOptional(),
    closed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ChunkedOutputJsonNode' })

export type ChunkedOutputJsonNode = z.infer<typeof ChunkedOutputJsonNodeSchema>

export const DatasetExperimentItemStreamRequestSchema = z
  .object({
    dataset_id: z
      .uuid()
      .meta({ description: 'Dataset ID. Set this or dataset_name' })
      .exactOptional(),
    dataset_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .meta({ description: 'Dataset name. Set this or dataset_id' })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .meta({ description: 'Project of the dataset, used with dataset_name' })
      .exactOptional(),
    dataset_versions: z
      .array(
        z
          .string()
          .min(1)
          .meta({
            description:
              "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
          }),
      )
      .min(1)
      .max(20)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
      })
      .exactOptional(),
    filters: z
      .string()
      .meta({
        description:
          'JSON array of dataset item filters, evaluated against the newest version of each item that the experiments reference',
      })
      .exactOptional(),
    limit: z
      .int32()
      .min(1)
      .max(2000)
      .default(2000)
      .meta({ description: 'Maximum number of experiment items to return' })
      .exactOptional(),
    last_retrieved_experiment_id: z
      .uuid()
      .meta({
        description:
          'Optional hint: experiment_id of the last experiment item received. Used only if that item was deleted, to resume from the start of its experiment instead of from the start of the stream. Requires last_retrieved_id',
      })
      .exactOptional(),
    last_retrieved_id: z
      .uuid()
      .meta({ description: 'id of the last experiment item received' })
      .exactOptional(),
    truncate: z
      .boolean()
      .default(true)
      .meta({ description: 'Truncate image included in either input, output or metadata' })
      .exactOptional(),
  })
  .meta({ ref: 'DatasetExperimentItemStreamRequest' })

export type DatasetExperimentItemStreamRequest = z.infer<
  typeof DatasetExperimentItemStreamRequestSchema
>

export const DatasetItemStreamRequestSchema = z
  .object({
    dataset_name: z.string().min(1),
    last_retrieved_id: z.uuid().exactOptional(),
    steam_limit: z.int32().min(1).max(2000).exactOptional(),
    dataset_version: z.string().exactOptional(),
    project_name: z.string().exactOptional(),
    filters: z.string().exactOptional(),
  })
  .meta({ ref: 'DatasetItemStreamRequest' })

export type DatasetItemStreamRequest = z.infer<typeof DatasetItemStreamRequestSchema>

export const DatasetUpdateSchema = z
  .object({
    name: z.string().min(1),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
    visibility: z.enum(['private', 'public']).exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'DatasetUpdate' })

export type DatasetUpdate = z.infer<typeof DatasetUpdateSchema>

export const DatasetVersionDiffStatsSchema = z
  .object({
    itemsAdded: z.int32().exactOptional(),
    itemsModified: z.int32().exactOptional(),
    itemsDeleted: z.int32().exactOptional(),
    itemsUnchanged: z.int32().exactOptional(),
  })
  .meta({ ref: 'DatasetVersionDiffStats' })

export type DatasetVersionDiffStats = z.infer<typeof DatasetVersionDiffStatsSchema>

export const DatasetVersionDiffSchema = z
  .object({
    from_version: z.string().exactOptional(),
    to_version: z.string().exactOptional(),
    statistics: DatasetVersionDiffStatsSchema.exactOptional(),
  })
  .meta({ ref: 'DatasetVersionDiff' })

export type DatasetVersionDiff = z.infer<typeof DatasetVersionDiffSchema>

export const DatasetVersionTagSchema = z
  .object({ tag: z.string().min(0).max(100) })
  .meta({ ref: 'DatasetVersionTag' })

export type DatasetVersionTag = z.infer<typeof DatasetVersionTagSchema>

export const DatasetVersionPagePublicSchema = z
  .object({
    content: z.array(DatasetVersionPublicSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'DatasetVersionPage_Public' })

export type DatasetVersionPagePublic = z.infer<typeof DatasetVersionPagePublicSchema>

export const DatasetVersionRestorePublicSchema = z
  .object({
    version_ref: z.string().min(1).meta({ description: 'Version hash or tag to restore from' }),
  })
  .meta({ ref: 'DatasetVersionRestore_Public' })

export type DatasetVersionRestorePublic = z.infer<typeof DatasetVersionRestorePublicSchema>

export const DatasetVersionRetrieveRequestPublicSchema = z
  .object({
    version_name: z
      .string()
      .regex(/^v\d+$/)
      .min(1)
      .meta({ description: "Version name in format 'vN' (e.g., 'v1', 'v373')", examples: ['v1'] }),
  })
  .meta({ ref: 'DatasetVersionRetrieveRequest_Public' })

export type DatasetVersionRetrieveRequestPublic = z.infer<
  typeof DatasetVersionRetrieveRequestPublicSchema
>

export const DatasetVersionUpdatePublicSchema = z
  .object({
    change_description: z
      .string()
      .meta({
        description: 'Optional description of changes in this version',
        examples: ['Updated baseline version'],
      })
      .exactOptional(),
    tags_to_add: z
      .array(
        z
          .string()
          .min(0)
          .max(100)
          .meta({
            description: 'Optional list of tags to add to this version',
            examples: ['["production","reviewed"]'],
          }),
      )
      .min(0)
      .max(100)
      .meta({
        description: 'Optional list of tags to add to this version',
        examples: [['production', 'reviewed']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'DatasetVersionUpdate_Public' })

export type DatasetVersionUpdatePublic = z.infer<typeof DatasetVersionUpdatePublicSchema>

export const EnvironmentSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .min(0)
      .max(150),
    description: z.string().min(0).max(500).exactOptional(),
    color: z.string().min(0).max(20).exactOptional(),
    position: z.int32().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Environment' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const EnvironmentWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .min(0)
      .max(150),
    description: z.string().min(0).max(500).exactOptional(),
    color: z.string().min(0).max(20).exactOptional(),
    position: z.int32().exactOptional(),
  })
  .meta({ ref: 'Environment_Write' })

export type EnvironmentWrite = z.infer<typeof EnvironmentWriteSchema>

export const EnvironmentPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .min(0)
      .max(150),
    description: z.string().min(0).max(500).exactOptional(),
    color: z.string().min(0).max(20).exactOptional(),
    position: z.int32().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Environment_Public' })

export type EnvironmentPublic = z.infer<typeof EnvironmentPublicSchema>

export const EnvironmentPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(EnvironmentPublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'EnvironmentPage_Public' })

export type EnvironmentPagePublic = z.infer<typeof EnvironmentPagePublicSchema>

export const EnvironmentUpdateSchema = z
  .object({
    name: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .min(0)
      .max(150)
      .exactOptional(),
    description: z.string().min(0).max(500).exactOptional(),
    color: z.string().min(0).max(20).exactOptional(),
    position: z.int32().exactOptional(),
  })
  .meta({ ref: 'EnvironmentUpdate' })

export type EnvironmentUpdate = z.infer<typeof EnvironmentUpdateSchema>

export const ExperimentScoreSchema = z
  .object({ name: z.string().min(1), value: z.number() })
  .meta({ ref: 'ExperimentScore' })

export type ExperimentScore = z.infer<typeof ExperimentScoreSchema>

export const ExperimentUpdateSchema = z
  .object({
    name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    metadata: JsonNodeSchema.exactOptional(),
    tags: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags' })
      .exactOptional(),
    tags_to_add: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags to add' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags to add' })
      .exactOptional(),
    tags_to_remove: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags to remove' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags to remove' })
      .exactOptional(),
    type: z.enum(['regular', 'trial', 'mini-batch', 'mutation']).exactOptional(),
    status: z
      .enum(['running', 'completed', 'cancelled', 'failed'])
      .meta({ description: 'The status of the experiment' })
      .exactOptional(),
    experiment_scores: z.array(ExperimentScoreSchema).exactOptional(),
  })
  .meta({ ref: 'ExperimentUpdate' })

export type ExperimentUpdate = z.infer<typeof ExperimentUpdateSchema>

export const ExperimentBatchUpdateSchema = z
  .object({
    ids: z
      .array(z.uuid().meta({ description: 'List of experiment IDs to update (max 1000)' }))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of experiment IDs to update (max 1000)' }),
    update: ExperimentUpdateSchema,
    merge_tags: z
      .boolean()
      .meta({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to batch update multiple experiments' })
  .meta({ ref: 'ExperimentBatchUpdate' })

export type ExperimentBatchUpdate = z.infer<typeof ExperimentBatchUpdateSchema>

export const IdsHolderSchema = z
  .object({
    ids: z
      .array(z.uuid())
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'IdsHolder' })

export type IdsHolder = z.infer<typeof IdsHolderSchema>

export const AssertionScoreAverageSchema = z
  .object({ name: z.string().min(1), value: z.number() })
  .meta({
    description:
      'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
    readOnly: true,
  })
  .meta({ ref: 'AssertionScoreAverage' })

export type AssertionScoreAverage = z.infer<typeof AssertionScoreAverageSchema>

export const PercentageValuesSchema = z
  .object({
    p50: z.number().exactOptional(),
    p90: z.number().exactOptional(),
    p99: z.number().exactOptional(),
  })
  .meta({ ref: 'PercentageValues' })

export type PercentageValues = z.infer<typeof PercentageValuesSchema>

export const PromptVersionLinkSchema = z
  .object({
    id: z.uuid(),
    commit: z.string().meta({ readOnly: true }).exactOptional(),
    version_number: z
      .string()
      .meta({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      })
      .exactOptional(),
    prompt_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    prompt_name: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'PromptVersionLink' })

export type PromptVersionLink = z.infer<typeof PromptVersionLinkSchema>

export const ExperimentSchema = z
  .object({
    id: z.uuid().exactOptional(),
    dataset_name: z.string().min(1).nullable(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    metadata: JsonListStringSchema.exactOptional(),
    tags: z
      .array(z.string().min(0).max(100))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    type: z.enum(['regular', 'trial', 'mini-batch', 'mutation']).exactOptional(),
    evaluation_method: z.enum(['dataset', 'evaluation_suite']).exactOptional(),
    optimization_id: z.uuid().exactOptional(),
    feedback_scores: z.array(FeedbackScoreAverageSchema).meta({ readOnly: true }).exactOptional(),
    comments: z.array(CommentSchema).meta({ readOnly: true }).exactOptional(),
    trace_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    dataset_item_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    duration: PercentageValuesSchema.exactOptional(),
    total_estimated_cost: z.number().meta({ readOnly: true }).exactOptional(),
    total_estimated_cost_avg: z.number().meta({ readOnly: true }).exactOptional(),
    usage: z
      .record(z.string(), z.number().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    status: z.enum(['running', 'completed', 'cancelled', 'failed']).exactOptional(),
    finished_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the run stopped producing items. Unset while it may still produce more, whatever its status',
        readOnly: true,
      })
      .exactOptional(),
    experiment_scores: z.array(ExperimentScoreSchema).exactOptional(),
    prompt_version: PromptVersionLinkSchema.exactOptional(),
    prompt_versions: z.array(PromptVersionLinkSchema).exactOptional(),
    dataset_version_id: z
      .uuid()
      .meta({
        description:
          'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      })
      .exactOptional(),
    dataset_version_summary: DatasetVersionSummarySchema.exactOptional(),
    pass_rate: z
      .number()
      .meta({
        description:
          'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
        readOnly: true,
      })
      .exactOptional(),
    passed_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of items that passed for test suite experiments. Null for regular experiments.',
        readOnly: true,
      })
      .exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Total number of items for test suite experiments. Null for regular experiments.',
        readOnly: true,
      })
      .exactOptional(),
    assertion_scores: z
      .array(AssertionScoreAverageSchema)
      .meta({
        description:
          'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Experiment' })

export type Experiment = z.infer<typeof ExperimentSchema>

export const ExperimentScoreWriteSchema = z
  .object({ name: z.string().min(1), value: z.number() })
  .meta({ ref: 'ExperimentScore_Write' })

export type ExperimentScoreWrite = z.infer<typeof ExperimentScoreWriteSchema>

export const JsonListStringWriteSchema = z
  .union([z.object({}), z.array(z.object({})), z.string()])
  .meta({ ref: 'JsonListString_Write' })

export type JsonListStringWrite = z.infer<typeof JsonListStringWriteSchema>

export const PromptVersionLinkWriteSchema = z
  .object({ id: z.uuid() })
  .meta({ ref: 'PromptVersionLink_Write' })

export type PromptVersionLinkWrite = z.infer<typeof PromptVersionLinkWriteSchema>

export const ExperimentWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    dataset_name: z.string().min(1).nullable(),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    metadata: JsonListStringWriteSchema.exactOptional(),
    tags: z
      .array(z.string().min(0).max(100))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    type: z.enum(['regular', 'trial', 'mini-batch', 'mutation']).exactOptional(),
    evaluation_method: z.enum(['dataset', 'evaluation_suite']).exactOptional(),
    optimization_id: z.uuid().exactOptional(),
    status: z.enum(['running', 'completed', 'cancelled', 'failed']).exactOptional(),
    experiment_scores: z.array(ExperimentScoreWriteSchema).exactOptional(),
    prompt_version: PromptVersionLinkWriteSchema.exactOptional(),
    prompt_versions: z.array(PromptVersionLinkWriteSchema).exactOptional(),
    dataset_version_id: z
      .uuid()
      .meta({
        description:
          'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Experiment_Write' })

export type ExperimentWrite = z.infer<typeof ExperimentWriteSchema>

export const ExperimentItemsBatchSchema = z
  .object({
    experiment_items: z
      .array(ExperimentItemSchema)
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'ExperimentItemsBatch' })

export type ExperimentItemsBatch = z.infer<typeof ExperimentItemsBatchSchema>

export const ExperimentItemsDeleteSchema = z
  .object({
    ids: z
      .array(z.uuid())
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'ExperimentItemsDelete' })

export type ExperimentItemsDelete = z.infer<typeof ExperimentItemsDeleteSchema>

export const DeleteIdsHolderSchema = z
  .object({
    ids: z
      .array(z.uuid())
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ ref: 'DeleteIdsHolder' })

export type DeleteIdsHolder = z.infer<typeof DeleteIdsHolderSchema>

export const ExperimentInfoSchema = z
  .object({
    experiment_id: z.uuid().exactOptional(),
    prompt_index: z.int32().exactOptional(),
    total_items: z.int32().exactOptional(),
  })
  .meta({ ref: 'ExperimentInfo' })

export type ExperimentInfo = z.infer<typeof ExperimentInfoSchema>

export const ExperimentExecutionResponseSchema = z
  .object({
    experiments: z.array(ExperimentInfoSchema).exactOptional(),
    total_items: z.int32().exactOptional(),
  })
  .meta({ ref: 'ExperimentExecutionResponse' })

export type ExperimentExecutionResponse = z.infer<typeof ExperimentExecutionResponseSchema>

export const PromptVariantSchema = z
  .object({
    model: z.string().min(1),
    messages: z.array(MessageSchema).min(1),
    configs: z.record(z.string(), JsonNodeSchema).exactOptional(),
    prompt_versions: z.array(PromptVersionLinkSchema).exactOptional(),
    experiment_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
  })
  .meta({ ref: 'PromptVariant' })

export type PromptVariant = z.infer<typeof PromptVariantSchema>

export const ExperimentExecutionRequestSchema = z
  .object({
    dataset_name: z.string().min(1),
    dataset_version_id: z.uuid().exactOptional(),
    prompts: z.array(PromptVariantSchema).min(1),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .exactOptional(),
    project_id: z.uuid().exactOptional(),
    dataset_id: z.uuid(),
    version_hash: z.string().exactOptional(),
    prompt_versions: z.array(PromptVersionLinkSchema).exactOptional(),
    selected_rule_ids: z.array(z.uuid()).exactOptional(),
    filters: z.string().exactOptional(),
  })
  .meta({ ref: 'ExperimentExecutionRequest' })

export type ExperimentExecutionRequest = z.infer<typeof ExperimentExecutionRequestSchema>

export const AnnotationQueueReferenceSchema = z
  .object({
    id: z.uuid().meta({ description: 'Annotation queue ID' }),
    name: z.string().meta({ description: 'Annotation queue name' }),
  })
  .meta({ description: 'Annotation queue reference with ID and name', readOnly: true })
  .meta({ ref: 'AnnotationQueueReference' })

export type AnnotationQueueReference = z.infer<typeof AnnotationQueueReferenceSchema>

export const CheckSchema = z
  .object({
    name: z
      .enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'])
      .exactOptional(),
    result: z.enum(['passed', 'failed']).exactOptional(),
  })
  .meta({ ref: 'Check' })

export type Check = z.infer<typeof CheckSchema>

export const ErrorInfoSchema = z
  .object({
    exception_type: z.string().min(1),
    message: z.string().exactOptional(),
    traceback: z.string().min(1),
  })
  .meta({ ref: 'ErrorInfo' })

export type ErrorInfo = z.infer<typeof ErrorInfoSchema>

export const GuardrailsValidationSchema = z
  .object({ span_id: z.uuid().exactOptional(), checks: z.array(CheckSchema).exactOptional() })
  .meta({ readOnly: true })
  .meta({ ref: 'GuardrailsValidation' })

export type GuardrailsValidation = z.infer<typeof GuardrailsValidationSchema>

export const ExperimentItemReferenceSchema = z
  .object({
    id: z.uuid().meta({ description: 'Experiment ID' }),
    name: z.string().meta({ description: 'Experiment name' }),
    dataset_id: z.uuid().meta({ description: 'Dataset ID' }),
    dataset_item_id: z.uuid().meta({ description: 'Dataset Item ID' }),
  })
  .meta({
    description: 'Experiment reference with ID, name, dataset ID, and dataset item ID',
    readOnly: true,
  })
  .meta({ ref: 'ExperimentItemReference' })

export type ExperimentItemReference = z.infer<typeof ExperimentItemReferenceSchema>

export const TraceSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    project_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringSchema.exactOptional(),
    output: JsonListStringSchema.exactOptional(),
    metadata: JsonListStringSchema.exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    error_info: ErrorInfoSchema.exactOptional(),
    usage: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ readOnly: true }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    feedback_scores: z.array(FeedbackScoreSchema).meta({ readOnly: true }).exactOptional(),
    span_feedback_scores: z
      .array(FeedbackScoreSchema)
      .meta({
        description:
          'Aggregated feedback scores from all spans in this trace, averaged by score name',
        readOnly: true,
      })
      .exactOptional(),
    comments: z.array(CommentSchema).meta({ readOnly: true }).exactOptional(),
    guardrails_validations: z
      .array(GuardrailsValidationSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    total_estimated_cost: z.number().meta({ readOnly: true }).exactOptional(),
    span_count: z.int32().meta({ readOnly: true }).exactOptional(),
    duration: z
      .number()
      .meta({
        description:
          'Duration in milliseconds as a decimal number to support sub-millisecond precision',
        readOnly: true,
      })
      .exactOptional(),
    ttft: z.number().meta({ description: 'Time to first token in milliseconds' }).exactOptional(),
    thread_id: z.string().exactOptional(),
    visibility_mode: z.enum(['default', 'hidden']).meta({ readOnly: true }).exactOptional(),
    llm_span_count: z.int32().meta({ readOnly: true }).exactOptional(),
    has_tool_spans: z.boolean().meta({ readOnly: true }).exactOptional(),
    providers: z
      .array(
        z
          .string()
          .meta({
            description:
              'List of unique provider names from all spans in this trace, sorted alphabetically',
            readOnly: true,
          }),
      )
      .meta({
        description:
          'List of unique provider names from all spans in this trace, sorted alphabetically',
        readOnly: true,
      })
      .exactOptional(),
    experiment: ExperimentItemReferenceSchema.exactOptional(),
    annotation_queues: z
      .array(AnnotationQueueReferenceSchema)
      .meta({ description: 'Annotation queues this trace is currently an item of', readOnly: true })
      .exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'Trace' })

export type Trace = z.infer<typeof TraceSchema>

export const SpanSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    project_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    trace_id: z.uuid().exactOptional(),
    parent_span_id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringSchema.exactOptional(),
    output: JsonListStringSchema.exactOptional(),
    metadata: JsonListStringSchema.exactOptional(),
    model: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    usage: z.record(z.string(), z.int32()).exactOptional(),
    error_info: ErrorInfoSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    feedback_scores: z.array(FeedbackScoreSchema).meta({ readOnly: true }).exactOptional(),
    comments: z.array(CommentSchema).meta({ readOnly: true }).exactOptional(),
    total_estimated_cost: z.number().nonnegative().exactOptional(),
    total_estimated_cost_version: z.string().exactOptional(),
    duration: z
      .number()
      .meta({
        description:
          'Duration in milliseconds as a decimal number to support sub-millisecond precision',
        readOnly: true,
      })
      .exactOptional(),
    ttft: z.number().meta({ description: 'Time to first token in milliseconds' }).exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'Span' })

export type Span = z.infer<typeof SpanSchema>

export const ExperimentItemBulkRecordSchema = z
  .object({
    dataset_item_id: z.uuid(),
    evaluate_task_result: JsonListStringSchema.exactOptional(),
    trace: TraceSchema.exactOptional(),
    spans: z.array(SpanSchema).min(0).max(100).exactOptional(),
    feedback_scores: z.array(FeedbackScoreSchema).min(0).max(100).exactOptional(),
  })
  .meta({ ref: 'ExperimentItemBulkRecord' })

export type ExperimentItemBulkRecord = z.infer<typeof ExperimentItemBulkRecordSchema>

export const ExperimentItemBulkUploadSchema = z
  .object({
    experiment_name: z.string().min(1),
    dataset_name: z.string().min(1),
    experiment_id: z
      .uuid()
      .meta({
        description:
          "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
      })
      .exactOptional(),
    items: z.array(ExperimentItemBulkRecordSchema).min(1).max(1000),
  })
  .meta({ ref: 'ExperimentItemBulkUpload' })

export type ExperimentItemBulkUpload = z.infer<typeof ExperimentItemBulkUploadSchema>

export const ErrorInfoExperimentItemBulkWriteViewSchema = z
  .object({
    exception_type: z.string().min(1),
    message: z.string().exactOptional(),
    traceback: z.string().min(1),
  })
  .meta({ ref: 'ErrorInfo_ExperimentItemBulkWriteView' })

export type ErrorInfoExperimentItemBulkWriteView = z.infer<
  typeof ErrorInfoExperimentItemBulkWriteViewSchema
>

export const JsonListStringExperimentItemBulkWriteViewSchema = z
  .union([z.object({}), z.array(z.object({})), z.string()])
  .meta({ ref: 'JsonListString_ExperimentItemBulkWriteView' })

export type JsonListStringExperimentItemBulkWriteView = z.infer<
  typeof JsonListStringExperimentItemBulkWriteViewSchema
>

export const TraceExperimentItemBulkWriteViewSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    name: z.string().exactOptional(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringExperimentItemBulkWriteViewSchema.exactOptional(),
    output: JsonListStringExperimentItemBulkWriteViewSchema.exactOptional(),
    metadata: JsonListStringExperimentItemBulkWriteViewSchema.exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    error_info: ErrorInfoExperimentItemBulkWriteViewSchema.exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    ttft: z.number().meta({ description: 'Time to first token in milliseconds' }).exactOptional(),
    thread_id: z.string().exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({
    description:
      'Please provide either none, only one of evaluate_task_result or trace, but never both',
  })
  .meta({ ref: 'Trace_ExperimentItemBulkWriteView' })

export type TraceExperimentItemBulkWriteView = z.infer<
  typeof TraceExperimentItemBulkWriteViewSchema
>

export const SpanExperimentItemBulkWriteViewSchema = z
  .object({
    id: z.uuid().exactOptional(),
    parent_span_id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringExperimentItemBulkWriteViewSchema.exactOptional(),
    output: JsonListStringExperimentItemBulkWriteViewSchema.exactOptional(),
    metadata: JsonListStringExperimentItemBulkWriteViewSchema.exactOptional(),
    model: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    usage: z.record(z.string(), z.int32()).exactOptional(),
    error_info: ErrorInfoExperimentItemBulkWriteViewSchema.exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    total_estimated_cost: z.number().nonnegative().exactOptional(),
    total_estimated_cost_version: z.string().exactOptional(),
    ttft: z.number().meta({ description: 'Time to first token in milliseconds' }).exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'Span_ExperimentItemBulkWriteView' })

export type SpanExperimentItemBulkWriteView = z.infer<typeof SpanExperimentItemBulkWriteViewSchema>

export const ValueEntryExperimentItemBulkWriteViewSchema = z
  .object({
    value: z.number().exactOptional(),
    reason: z.string().exactOptional(),
    category_name: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    span_type: z.string().exactOptional(),
    span_id: z.string().exactOptional(),
    source_queue_id: z.string().exactOptional(),
    author: z.string().exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ValueEntry_ExperimentItemBulkWriteView' })

export type ValueEntryExperimentItemBulkWriteView = z.infer<
  typeof ValueEntryExperimentItemBulkWriteViewSchema
>

export const FeedbackScoreExperimentItemBulkWriteViewSchema = z
  .object({
    name: z.string().min(1),
    category_name: z.string().exactOptional(),
    value: z.number().min(-1000000000).max(1000000000),
    reason: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']),
    source_queue_id: z.uuid().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    value_by_author: z
      .record(z.string(), ValueEntryExperimentItemBulkWriteViewSchema)
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'FeedbackScore_ExperimentItemBulkWriteView' })

export type FeedbackScoreExperimentItemBulkWriteView = z.infer<
  typeof FeedbackScoreExperimentItemBulkWriteViewSchema
>

export const ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema = z
  .object({
    dataset_item_id: z.uuid(),
    evaluate_task_result: JsonListStringExperimentItemBulkWriteViewSchema.exactOptional(),
    trace: TraceExperimentItemBulkWriteViewSchema.exactOptional(),
    spans: z.array(SpanExperimentItemBulkWriteViewSchema).min(0).max(100).exactOptional(),
    feedback_scores: z
      .array(FeedbackScoreExperimentItemBulkWriteViewSchema)
      .min(0)
      .max(100)
      .exactOptional(),
  })
  .meta({ ref: 'ExperimentItemBulkRecord_ExperimentItemBulkWriteView' })

export type ExperimentItemBulkRecordExperimentItemBulkWriteView = z.infer<
  typeof ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema
>

export const ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema = z
  .object({
    experiment_name: z.string().min(1),
    dataset_name: z.string().min(1),
    experiment_id: z
      .uuid()
      .meta({
        description:
          "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
      })
      .exactOptional(),
    items: z.array(ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema).min(1).max(1000),
  })
  .meta({ ref: 'ExperimentItemBulkUpload_ExperimentItemBulkWriteView' })

export type ExperimentItemBulkUploadExperimentItemBulkWriteView = z.infer<
  typeof ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema
>

export const AssertionScoreAveragePublicSchema = z
  .object({ name: z.string().min(1), value: z.number() })
  .meta({
    description:
      'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
    readOnly: true,
  })
  .meta({ ref: 'AssertionScoreAverage_Public' })

export type AssertionScoreAveragePublic = z.infer<typeof AssertionScoreAveragePublicSchema>

export const CommentPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    text: z.string().min(1),
    source_queue_id: z.uuid().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'Comment_Public' })

export type CommentPublic = z.infer<typeof CommentPublicSchema>

export const JsonListStringPublicSchema = z
  .union([z.object({}), z.array(z.object({})), z.string()])
  .meta({ ref: 'JsonListString_Public' })

export type JsonListStringPublic = z.infer<typeof JsonListStringPublicSchema>

export const ExperimentScorePublicSchema = z
  .object({ name: z.string().min(1), value: z.number() })
  .meta({ ref: 'ExperimentScore_Public' })

export type ExperimentScorePublic = z.infer<typeof ExperimentScorePublicSchema>

export const PromptVersionLinkPublicSchema = z
  .object({
    prompt_version_id: z.uuid().exactOptional(),
    commit: z.string().exactOptional(),
    prompt_id: z.uuid().exactOptional(),
    prompt_name: z.string().exactOptional(),
  })
  .meta({ ref: 'PromptVersionLink_Public' })

export type PromptVersionLinkPublic = z.infer<typeof PromptVersionLinkPublicSchema>

export const ExperimentPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    dataset_name: z.string().min(1).nullable(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    metadata: JsonListStringPublicSchema.exactOptional(),
    tags: z
      .array(z.string().min(0).max(100))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    type: z.enum(['regular', 'trial', 'mini-batch', 'mutation']).exactOptional(),
    evaluation_method: z.enum(['dataset', 'evaluation_suite']).exactOptional(),
    optimization_id: z.uuid().exactOptional(),
    feedback_scores: z
      .array(FeedbackScoreAveragePublicSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    comments: z.array(CommentPublicSchema).meta({ readOnly: true }).exactOptional(),
    trace_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    dataset_item_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    duration: PercentageValuesPublicSchema.exactOptional(),
    total_estimated_cost: z.number().meta({ readOnly: true }).exactOptional(),
    total_estimated_cost_avg: z.number().meta({ readOnly: true }).exactOptional(),
    usage: z
      .record(z.string(), z.number().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    status: z.enum(['running', 'completed', 'cancelled', 'failed']).exactOptional(),
    finished_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the run stopped producing items. Unset while it may still produce more, whatever its status',
        readOnly: true,
      })
      .exactOptional(),
    experiment_scores: z.array(ExperimentScorePublicSchema).exactOptional(),
    prompt_version: PromptVersionLinkPublicSchema.exactOptional(),
    prompt_versions: z.array(PromptVersionLinkPublicSchema).exactOptional(),
    dataset_version_id: z
      .uuid()
      .meta({
        description:
          'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      })
      .exactOptional(),
    dataset_version_summary: DatasetVersionSummaryPublicSchema.exactOptional(),
    pass_rate: z
      .number()
      .meta({
        description:
          'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
        readOnly: true,
      })
      .exactOptional(),
    passed_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of items that passed for test suite experiments. Null for regular experiments.',
        readOnly: true,
      })
      .exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Total number of items for test suite experiments. Null for regular experiments.',
        readOnly: true,
      })
      .exactOptional(),
    assertion_scores: z
      .array(AssertionScoreAveragePublicSchema)
      .meta({
        description:
          'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Experiment_Public' })

export type ExperimentPublic = z.infer<typeof ExperimentPublicSchema>

export const ExperimentPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(ExperimentPublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ExperimentPage_Public' })

export type ExperimentPagePublic = z.infer<typeof ExperimentPagePublicSchema>

export const ScoreNamePublicSchema = z
  .object({ name: z.string().exactOptional(), type: z.string().exactOptional() })
  .meta({ ref: 'ScoreName_Public' })

export type ScoreNamePublic = z.infer<typeof ScoreNamePublicSchema>

export const FeedbackScoreNamesPublicSchema = z
  .object({ scores: z.array(ScoreNamePublicSchema).exactOptional() })
  .meta({ ref: 'FeedbackScoreNames_Public' })

export type FeedbackScoreNamesPublic = z.infer<typeof FeedbackScoreNamesPublicSchema>

export const GroupContentSchema = z
  .object({ label: z.string().exactOptional() })
  .meta({ ref: 'GroupContent' })

export type GroupContent = z.infer<typeof GroupContentSchema>

export const GroupDetailSchema = z
  .object({ group_sorting: z.array(z.string()).exactOptional() })
  .meta({ ref: 'GroupDetail' })

export type GroupDetail = z.infer<typeof GroupDetailSchema>

export const GroupDetailsSchema = z
  .object({ groups_details: z.array(GroupDetailSchema).exactOptional() })
  .meta({ ref: 'GroupDetails' })

export type GroupDetails = z.infer<typeof GroupDetailsSchema>

export const ExperimentGroupResponseSchema = z
  .object({
    content: z.record(z.string(), GroupContentSchema).exactOptional(),
    details: GroupDetailsSchema.exactOptional(),
  })
  .meta({ ref: 'ExperimentGroupResponse' })

export type ExperimentGroupResponse = z.infer<typeof ExperimentGroupResponseSchema>

export const AggregationDataSchema = z
  .object({
    experiment_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    trace_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total_estimated_cost: z.number().exactOptional(),
    total_estimated_cost_avg: z.number().exactOptional(),
    duration: PercentageValuesSchema.exactOptional(),
    feedback_scores: z.array(FeedbackScoreAverageSchema).exactOptional(),
    experiment_scores: z.array(FeedbackScoreAverageSchema).exactOptional(),
    pass_rate_avg: z.number().exactOptional(),
    passed_count_sum: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total_count_sum: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'AggregationData' })

export type AggregationData = z.infer<typeof AggregationDataSchema>

export const GroupContentWithAggregationsSchema = z
  .object({
    label: z.string().exactOptional(),
    aggregations: AggregationDataSchema.exactOptional(),
  })
  .meta({ ref: 'GroupContentWithAggregations' })

export type GroupContentWithAggregations = z.infer<typeof GroupContentWithAggregationsSchema>

export const ExperimentGroupAggregationsResponseSchema = z
  .object({ content: z.record(z.string(), GroupContentWithAggregationsSchema).exactOptional() })
  .meta({ ref: 'ExperimentGroupAggregationsResponse' })

export type ExperimentGroupAggregationsResponse = z.infer<
  typeof ExperimentGroupAggregationsResponseSchema
>

export const ExperimentItemStreamRequestSchema = z
  .object({
    experiment_name: z.string().min(1),
    limit: z.int32().min(1).max(2000).exactOptional(),
    last_retrieved_id: z.uuid().exactOptional(),
    truncate: z
      .boolean()
      .default(true)
      .meta({ description: 'Truncate image included in either input, output or metadata' })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .exactOptional(),
  })
  .meta({ ref: 'ExperimentItemStreamRequest' })

export type ExperimentItemStreamRequest = z.infer<typeof ExperimentItemStreamRequestSchema>

export const ChunkedOutputJsonNodePublicSchema = z
  .object({
    type: z.object({ typeName: z.string().exactOptional() }).exactOptional(),
    closed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ChunkedOutputJsonNode_Public' })

export type ChunkedOutputJsonNodePublic = z.infer<typeof ChunkedOutputJsonNodePublicSchema>

export const ExperimentStreamRequestPublicSchema = z
  .object({
    name: z.string().min(1),
    limit: z.int32().min(1).max(2000).exactOptional(),
    last_retrieved_id: z.uuid().exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .exactOptional(),
  })
  .meta({ ref: 'ExperimentStreamRequest_Public' })

export type ExperimentStreamRequestPublic = z.infer<typeof ExperimentStreamRequestPublicSchema>

export const FeedbackSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    description: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    createdBy: z.string().meta({ readOnly: true }).exactOptional(),
    lastUpdatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    lastUpdatedBy: z.string().meta({ readOnly: true }).exactOptional(),
    type: z.enum(['numerical', 'categorical', 'boolean']),
  })
  .meta({ ref: 'Feedback' })

export type Feedback = z.infer<typeof FeedbackSchema>

export const BooleanFeedbackDetailSchema = z
  .object({
    trueLabel: z
      .string()
      .min(1)
      .meta({ description: 'Label for true/1 value', examples: ['Pass'] }),
    falseLabel: z
      .string()
      .min(1)
      .meta({ description: 'Label for false/0 value', examples: ['Fail'] }),
  })
  .meta({ ref: 'BooleanFeedbackDetail' })

export type BooleanFeedbackDetail = z.infer<typeof BooleanFeedbackDetailSchema>

export const BooleanFeedbackDefinitionSchema = z
  .intersection(
    FeedbackSchema,
    z.object({
      details: BooleanFeedbackDetailSchema.exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      created_by: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'BooleanFeedbackDefinition' })

export type BooleanFeedbackDefinition = z.infer<typeof BooleanFeedbackDefinitionSchema>

export const CategoricalFeedbackDetailSchema = z
  .object({ categories: z.record(z.string(), z.number()) })
  .meta({ ref: 'CategoricalFeedbackDetail' })

export type CategoricalFeedbackDetail = z.infer<typeof CategoricalFeedbackDetailSchema>

export const CategoricalFeedbackDefinitionSchema = z
  .intersection(
    FeedbackSchema,
    z.object({
      details: CategoricalFeedbackDetailSchema.exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      created_by: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'CategoricalFeedbackDefinition' })

export type CategoricalFeedbackDefinition = z.infer<typeof CategoricalFeedbackDefinitionSchema>

export const NumericalFeedbackDetailSchema = z
  .object({ max: z.number(), min: z.number() })
  .meta({ ref: 'NumericalFeedbackDetail' })

export type NumericalFeedbackDetail = z.infer<typeof NumericalFeedbackDetailSchema>

export const NumericalFeedbackDefinitionSchema = z
  .intersection(
    FeedbackSchema,
    z.object({
      details: NumericalFeedbackDetailSchema.exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      created_by: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'NumericalFeedbackDefinition' })

export type NumericalFeedbackDefinition = z.infer<typeof NumericalFeedbackDefinitionSchema>

export const FeedbackCreateSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    description: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      })
      .exactOptional(),
    type: z.enum(['numerical', 'categorical', 'boolean']),
  })
  .meta({ ref: 'Feedback_Create' })

export type FeedbackCreate = z.infer<typeof FeedbackCreateSchema>

export const BooleanFeedbackDetailCreateSchema = z
  .object({
    trueLabel: z
      .string()
      .min(1)
      .meta({ description: 'Label for true/1 value', examples: ['Pass'] }),
    falseLabel: z
      .string()
      .min(1)
      .meta({ description: 'Label for false/0 value', examples: ['Fail'] }),
  })
  .meta({ ref: 'BooleanFeedbackDetail_Create' })

export type BooleanFeedbackDetailCreate = z.infer<typeof BooleanFeedbackDetailCreateSchema>

export const BooleanFeedbackDefinitionCreateSchema = z
  .intersection(
    FeedbackCreateSchema,
    z.object({ details: BooleanFeedbackDetailCreateSchema.exactOptional() }),
  )
  .meta({ ref: 'BooleanFeedbackDefinition_Create' })

export type BooleanFeedbackDefinitionCreate = z.infer<typeof BooleanFeedbackDefinitionCreateSchema>

export const CategoricalFeedbackDetailCreateSchema = z
  .object({ categories: z.record(z.string(), z.number()) })
  .meta({ ref: 'CategoricalFeedbackDetail_Create' })

export type CategoricalFeedbackDetailCreate = z.infer<typeof CategoricalFeedbackDetailCreateSchema>

export const CategoricalFeedbackDefinitionCreateSchema = z
  .intersection(
    FeedbackCreateSchema,
    z.object({ details: CategoricalFeedbackDetailCreateSchema.exactOptional() }),
  )
  .meta({ ref: 'CategoricalFeedbackDefinition_Create' })

export type CategoricalFeedbackDefinitionCreate = z.infer<
  typeof CategoricalFeedbackDefinitionCreateSchema
>

export const NumericalFeedbackDetailCreateSchema = z
  .object({ max: z.number(), min: z.number() })
  .meta({ ref: 'NumericalFeedbackDetail_Create' })

export type NumericalFeedbackDetailCreate = z.infer<typeof NumericalFeedbackDetailCreateSchema>

export const NumericalFeedbackDefinitionCreateSchema = z
  .intersection(
    FeedbackCreateSchema,
    z.object({ details: NumericalFeedbackDetailCreateSchema.exactOptional() }),
  )
  .meta({ ref: 'NumericalFeedbackDefinition_Create' })

export type NumericalFeedbackDefinitionCreate = z.infer<
  typeof NumericalFeedbackDefinitionCreateSchema
>

export const FeedbackPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    description: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    createdBy: z.string().meta({ readOnly: true }).exactOptional(),
    lastUpdatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    lastUpdatedBy: z.string().meta({ readOnly: true }).exactOptional(),
    type: z.enum(['numerical', 'categorical', 'boolean']),
  })
  .meta({ ref: 'Feedback_Public' })

export type FeedbackPublic = z.infer<typeof FeedbackPublicSchema>

export const BooleanFeedbackDetailPublicSchema = z
  .object({
    trueLabel: z
      .string()
      .min(1)
      .meta({ description: 'Label for true/1 value', examples: ['Pass'] }),
    falseLabel: z
      .string()
      .min(1)
      .meta({ description: 'Label for false/0 value', examples: ['Fail'] }),
  })
  .meta({ ref: 'BooleanFeedbackDetail_Public' })

export type BooleanFeedbackDetailPublic = z.infer<typeof BooleanFeedbackDetailPublicSchema>

export const BooleanFeedbackDefinitionPublicSchema = z
  .intersection(
    FeedbackPublicSchema,
    z.object({
      details: BooleanFeedbackDetailPublicSchema.exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      created_by: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'BooleanFeedbackDefinition_Public' })

export type BooleanFeedbackDefinitionPublic = z.infer<typeof BooleanFeedbackDefinitionPublicSchema>

export const CategoricalFeedbackDetailPublicSchema = z
  .object({ categories: z.record(z.string(), z.number()) })
  .meta({ ref: 'CategoricalFeedbackDetail_Public' })

export type CategoricalFeedbackDetailPublic = z.infer<typeof CategoricalFeedbackDetailPublicSchema>

export const CategoricalFeedbackDefinitionPublicSchema = z
  .intersection(
    FeedbackPublicSchema,
    z.object({
      details: CategoricalFeedbackDetailPublicSchema.exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      created_by: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'CategoricalFeedbackDefinition_Public' })

export type CategoricalFeedbackDefinitionPublic = z.infer<
  typeof CategoricalFeedbackDefinitionPublicSchema
>

export const FeedbackObjectPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    description: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    createdBy: z.string().meta({ readOnly: true }).exactOptional(),
    lastUpdatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    lastUpdatedBy: z.string().meta({ readOnly: true }).exactOptional(),
    type: z.enum(['numerical', 'categorical', 'boolean']),
  })
  .meta({ ref: 'FeedbackObject_Public' })

export type FeedbackObjectPublic = z.infer<typeof FeedbackObjectPublicSchema>

export const FeedbackDefinitionPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(FeedbackObjectPublicSchema).exactOptional(),
  })
  .meta({ ref: 'FeedbackDefinitionPage_Public' })

export type FeedbackDefinitionPagePublic = z.infer<typeof FeedbackDefinitionPagePublicSchema>

export const NumericalFeedbackDetailPublicSchema = z
  .object({ max: z.number(), min: z.number() })
  .meta({ ref: 'NumericalFeedbackDetail_Public' })

export type NumericalFeedbackDetailPublic = z.infer<typeof NumericalFeedbackDetailPublicSchema>

export const NumericalFeedbackDefinitionPublicSchema = z
  .intersection(
    FeedbackPublicSchema,
    z.object({
      details: NumericalFeedbackDetailPublicSchema.exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      created_by: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'NumericalFeedbackDefinition_Public' })

export type NumericalFeedbackDefinitionPublic = z.infer<
  typeof NumericalFeedbackDefinitionPublicSchema
>

export const FeedbackUpdateSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(1),
    description: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: 'Optional description for the feedback definition',
        examples: ['This feedback definition is used to rate response quality'],
      })
      .exactOptional(),
    type: z.enum(['numerical', 'categorical', 'boolean']),
  })
  .meta({ ref: 'Feedback_Update' })

export type FeedbackUpdate = z.infer<typeof FeedbackUpdateSchema>

export const BooleanFeedbackDetailUpdateSchema = z
  .object({
    trueLabel: z
      .string()
      .min(1)
      .meta({ description: 'Label for true/1 value', examples: ['Pass'] }),
    falseLabel: z
      .string()
      .min(1)
      .meta({ description: 'Label for false/0 value', examples: ['Fail'] }),
  })
  .meta({ ref: 'BooleanFeedbackDetail_Update' })

export type BooleanFeedbackDetailUpdate = z.infer<typeof BooleanFeedbackDetailUpdateSchema>

export const BooleanFeedbackDefinitionUpdateSchema = z
  .intersection(
    FeedbackUpdateSchema,
    z.object({ details: BooleanFeedbackDetailUpdateSchema.exactOptional() }),
  )
  .meta({ ref: 'BooleanFeedbackDefinition_Update' })

export type BooleanFeedbackDefinitionUpdate = z.infer<typeof BooleanFeedbackDefinitionUpdateSchema>

export const CategoricalFeedbackDetailUpdateSchema = z
  .object({ categories: z.record(z.string(), z.number()) })
  .meta({ ref: 'CategoricalFeedbackDetail_Update' })

export type CategoricalFeedbackDetailUpdate = z.infer<typeof CategoricalFeedbackDetailUpdateSchema>

export const CategoricalFeedbackDefinitionUpdateSchema = z
  .intersection(
    FeedbackUpdateSchema,
    z.object({ details: CategoricalFeedbackDetailUpdateSchema.exactOptional() }),
  )
  .meta({ ref: 'CategoricalFeedbackDefinition_Update' })

export type CategoricalFeedbackDefinitionUpdate = z.infer<
  typeof CategoricalFeedbackDefinitionUpdateSchema
>

export const NumericalFeedbackDetailUpdateSchema = z
  .object({ max: z.number(), min: z.number() })
  .meta({ ref: 'NumericalFeedbackDetail_Update' })

export type NumericalFeedbackDetailUpdate = z.infer<typeof NumericalFeedbackDetailUpdateSchema>

export const NumericalFeedbackDefinitionUpdateSchema = z
  .intersection(
    FeedbackUpdateSchema,
    z.object({ details: NumericalFeedbackDetailUpdateSchema.exactOptional() }),
  )
  .meta({ ref: 'NumericalFeedbackDefinition_Update' })

export type NumericalFeedbackDefinitionUpdate = z.infer<
  typeof NumericalFeedbackDefinitionUpdateSchema
>

export const GuardrailModelConfigSchema = z
  .object({
    version: z
      .int32()
      .meta({ description: 'The shape of this config, which the server sets', readOnly: true })
      .exactOptional(),
    prompt: z
      .string()
      .min(0)
      .max(10000)
      .meta({
        description:
          'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
      }),
  })
  .meta({
    description:
      'A new config, replacing the current one whole; it applies from the next check, with no retrain',
  })
  .meta({ ref: 'GuardrailModelConfig' })

export type GuardrailModelConfig = z.infer<typeof GuardrailModelConfigSchema>

export const GuardrailTrainingRunSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    model_id: z.uuid().meta({ readOnly: true }),
    status: z
      .enum(['queued', 'running', 'completed', 'failed', 'cancelled'])
      .meta({ readOnly: true }),
    status_message: z
      .string()
      .meta({
        description: 'Why the run ended failed or cancelled; null otherwise',
        readOnly: true,
      })
      .exactOptional(),
    attempt: z
      .int32()
      .meta({
        description: 'Which attempt of one training the run is, 1 for the first',
        readOnly: true,
      }),
    finished_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the run reached completed, failed or cancelled; null while it is in flight',
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.string().meta({ readOnly: true }),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated_by: z.string().meta({ readOnly: true }),
  })
  .meta({ ref: 'GuardrailTrainingRun' })

export type GuardrailTrainingRun = z.infer<typeof GuardrailTrainingRunSchema>

export const GuardrailModelSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: 'Unique in the workspace, ignoring case; never changes' }),
    description: z
      .string()
      .meta({
        description: 'A note for people on what the model is for; the classifier never sees it',
      })
      .exactOptional(),
    config: GuardrailModelConfigSchema,
    serving_run: GuardrailTrainingRunSchema.exactOptional(),
    latest_run: GuardrailTrainingRunSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.string().meta({ readOnly: true }),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated_by: z.string().meta({ readOnly: true }),
  })
  .meta({ ref: 'GuardrailModel' })

export type GuardrailModel = z.infer<typeof GuardrailModelSchema>

export const GuardrailModelPageSchema = z
  .object({
    content: z.array(GuardrailModelSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    sortable_by: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'GuardrailModelPage' })

export type GuardrailModelPage = z.infer<typeof GuardrailModelPageSchema>

export const GuardrailTrainingRunPageSchema = z
  .object({
    content: z.array(GuardrailTrainingRunSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'GuardrailTrainingRunPage' })

export type GuardrailTrainingRunPage = z.infer<typeof GuardrailTrainingRunPageSchema>

export const GuardrailModelUpdateSchema = z
  .object({
    description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'A new note for people; a blank one removes the note' })
      .exactOptional(),
    config: GuardrailModelConfigSchema.exactOptional(),
  })
  .meta({ ref: 'GuardrailModelUpdate' })

export type GuardrailModelUpdate = z.infer<typeof GuardrailModelUpdateSchema>

export const GuardrailPolicyRuleSchema = z
  .object({
    type: z.enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    config: JsonNodeSchema,
  })
  .meta({ description: 'At most one rule per type' })
  .meta({ ref: 'GuardrailPolicyRule' })

export type GuardrailPolicyRule = z.infer<typeof GuardrailPolicyRuleSchema>

export const GuardrailPolicySchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      })
      .exactOptional(),
    name: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description:
          'The SDK names policies by name, so it is unique in the workspace, ignoring case',
      }),
    description: z.string().min(0).max(1000).exactOptional(),
    execution_scope: z
      .enum(['on_request', 'global'])
      .default('on_request')
      .meta({
        description:
          'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
      })
      .exactOptional(),
    rules: z
      .array(GuardrailPolicyRuleSchema)
      .min(1)
      .meta({ description: 'At most one rule per type' }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'GuardrailPolicy' })

export type GuardrailPolicy = z.infer<typeof GuardrailPolicySchema>

export const GuardrailPolicyRuleWriteSchema = z
  .object({
    type: z.enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    config: JsonNodeSchema,
  })
  .meta({ description: 'At most one rule per type' })
  .meta({ ref: 'GuardrailPolicyRule_Write' })

export type GuardrailPolicyRuleWrite = z.infer<typeof GuardrailPolicyRuleWriteSchema>

export const GuardrailPolicyWriteSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      })
      .exactOptional(),
    name: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description:
          'The SDK names policies by name, so it is unique in the workspace, ignoring case',
      }),
    description: z.string().min(0).max(1000).exactOptional(),
    execution_scope: z
      .enum(['on_request', 'global'])
      .default('on_request')
      .meta({
        description:
          'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
      })
      .exactOptional(),
    rules: z
      .array(GuardrailPolicyRuleWriteSchema)
      .min(1)
      .meta({ description: 'At most one rule per type' }),
  })
  .meta({ ref: 'GuardrailPolicy_Write' })

export type GuardrailPolicyWrite = z.infer<typeof GuardrailPolicyWriteSchema>

export const GuardrailPolicyRulePublicSchema = z
  .object({
    type: z.enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    config: JsonNodeSchema,
  })
  .meta({ description: 'At most one rule per type' })
  .meta({ ref: 'GuardrailPolicyRule_Public' })

export type GuardrailPolicyRulePublic = z.infer<typeof GuardrailPolicyRulePublicSchema>

export const GuardrailPolicyPublicSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      })
      .exactOptional(),
    name: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description:
          'The SDK names policies by name, so it is unique in the workspace, ignoring case',
      }),
    description: z.string().min(0).max(1000).exactOptional(),
    execution_scope: z
      .enum(['on_request', 'global'])
      .default('on_request')
      .meta({
        description:
          'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
      })
      .exactOptional(),
    rules: z
      .array(GuardrailPolicyRulePublicSchema)
      .min(1)
      .meta({ description: 'At most one rule per type' }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'GuardrailPolicy_Public' })

export type GuardrailPolicyPublic = z.infer<typeof GuardrailPolicyPublicSchema>

export const GuardrailPolicyPagePublicSchema = z
  .object({
    content: z.array(GuardrailPolicyPublicSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    sortable_by: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'GuardrailPolicyPage_Public' })

export type GuardrailPolicyPagePublic = z.infer<typeof GuardrailPolicyPagePublicSchema>

export const GuardrailSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    entity_id: z.uuid(),
    secondary_id: z.uuid(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    project_id: z.uuid().exactOptional(),
    name: z.enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    result: z.enum(['passed', 'failed']),
    config: JsonNodeSchema,
    details: JsonNodeSchema,
  })
  .meta({ ref: 'Guardrail' })

export type Guardrail = z.infer<typeof GuardrailSchema>

export const GuardrailBatchSchema = z
  .object({ guardrails: z.array(GuardrailSchema).min(1).max(1000) })
  .meta({ ref: 'GuardrailBatch' })

export type GuardrailBatch = z.infer<typeof GuardrailBatchSchema>

export const GuardrailWriteSchema = z
  .object({
    entity_id: z.uuid(),
    secondary_id: z.uuid(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    project_id: z.uuid().exactOptional(),
    name: z.enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    result: z.enum(['passed', 'failed']),
    config: JsonNodeSchema,
    details: JsonNodeSchema,
  })
  .meta({ ref: 'Guardrail_Write' })

export type GuardrailWrite = z.infer<typeof GuardrailWriteSchema>

export const GuardrailBatchWriteSchema = z
  .object({ guardrails: z.array(GuardrailWriteSchema).min(1).max(1000) })
  .meta({ ref: 'GuardrailBatch_Write' })

export type GuardrailBatchWrite = z.infer<typeof GuardrailBatchWriteSchema>

export const ValidationResultSchema = z
  .object({
    validation_passed: z.boolean().exactOptional(),
    type: z.enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    validation_config: JsonNodeSchema,
    validation_details: JsonNodeSchema,
    error: z
      .string()
      .meta({ description: 'Set when the check could not run; the entry then passes' })
      .exactOptional(),
  })
  .meta({ ref: 'ValidationResult' })

export type ValidationResult = z.infer<typeof ValidationResultSchema>

export const GuardrailsValidationResponseSchema = z
  .object({
    validation_passed: z.boolean().exactOptional(),
    validations: z.array(ValidationResultSchema),
  })
  .meta({ ref: 'GuardrailsValidationResponse' })

export type GuardrailsValidationResponse = z.infer<typeof GuardrailsValidationResponseSchema>

export const ValidationDescriptorSchema = z
  .object({
    type: z.enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    config: JsonNodeSchema,
  })
  .meta({
    description:
      'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
  })
  .meta({ ref: 'ValidationDescriptor' })

export type ValidationDescriptor = z.infer<typeof ValidationDescriptorSchema>

export const GuardrailsValidationRequestSchema = z
  .object({
    text: z
      .string()
      .min(1)
      .meta({
        description:
          "The text to check, at most 16384 characters as the decision service counts them: on the text's JSON encoding, so the two quotes count, a quote, backslash or line break counts as 2, and any other control or non-ASCII character as 6 (an emoji as 12). In practice about 16,380 characters of English text fit, about 2,730 of text in Cyrillic, Greek, Hebrew, Arabic, Chinese or Japanese, and about 1,365 emoji. A longer text is rejected rather than cut.",
      }),
    validations: z
      .array(ValidationDescriptorSchema)
      .min(1)
      .max(32)
      .meta({
        description:
          'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
      }),
  })
  .meta({ ref: 'GuardrailsValidationRequest' })

export type GuardrailsValidationRequest = z.infer<typeof GuardrailsValidationRequestSchema>

export const EffortParamSchema = z
  .object({
    accepted: z.boolean().exactOptional(),
    levels: z.array(z.string()).exactOptional(),
    default: z.string().exactOptional(),
  })
  .meta({ ref: 'EffortParam' })

export type EffortParam = z.infer<typeof EffortParamSchema>

export const FlagParamSchema = z
  .object({ accepted: z.boolean().exactOptional() })
  .meta({ ref: 'FlagParam' })

export type FlagParam = z.infer<typeof FlagParamSchema>

export const NumberParamSchema = z
  .object({
    accepted: z.boolean().exactOptional(),
    min: z.number().exactOptional(),
    max: z.number().exactOptional(),
    default: z.number().exactOptional(),
  })
  .meta({ ref: 'NumberParam' })

export type NumberParam = z.infer<typeof NumberParamSchema>

export const ToolsParamSchema = z
  .object({
    chatCompletions: z.enum(['effortNoneOnly', 'refused']).exactOptional(),
    forcedChoice: FlagParamSchema.exactOptional(),
  })
  .meta({ ref: 'ToolsParam' })

export type ToolsParam = z.infer<typeof ToolsParamSchema>

type ModelParamsType = {
  temperature?: z.infer<typeof NumberParamSchema>
  topP?: z.infer<typeof NumberParamSchema>
  topK?: z.infer<typeof NumberParamSchema>
  frequencyPenalty?: z.infer<typeof NumberParamSchema>
  presencePenalty?: z.infer<typeof NumberParamSchema>
  maxOutputTokens?: z.infer<typeof NumberParamSchema>
  stop?: z.infer<typeof FlagParamSchema>
  seed?: z.infer<typeof FlagParamSchema>
  effort?: z.infer<typeof EffortParamSchema>
  tools?: z.infer<typeof ToolsParamSchema>
  samplingExclusive?: boolean
  thinksByDefault?: boolean
  onlyRoute?: string
  routes?: { [key: string]: ModelParamsType }
}

export const ModelParamsSchema: z.ZodType<ModelParamsType> = z
  .object({
    temperature: NumberParamSchema.exactOptional(),
    topP: NumberParamSchema.exactOptional(),
    topK: NumberParamSchema.exactOptional(),
    frequencyPenalty: NumberParamSchema.exactOptional(),
    presencePenalty: NumberParamSchema.exactOptional(),
    maxOutputTokens: NumberParamSchema.exactOptional(),
    stop: FlagParamSchema.exactOptional(),
    seed: FlagParamSchema.exactOptional(),
    effort: EffortParamSchema.exactOptional(),
    tools: ToolsParamSchema.exactOptional(),
    samplingExclusive: z.boolean().exactOptional(),
    thinksByDefault: z.boolean().exactOptional(),
    onlyRoute: z.string().exactOptional(),
    routes: z
      .record(
        z.string(),
        z.lazy(() => ModelParamsSchema),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModelParams' })

export type ModelParams = z.infer<typeof ModelParamsSchema>

export const CredentialPublicSchema = z
  .object({
    key: z.string().min(0).max(250),
    value: z.string().min(0).max(2000).exactOptional(),
    secret: z
      .boolean()
      .meta({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  })
  .meta({ ref: 'Credential_Public' })

export type CredentialPublic = z.infer<typeof CredentialPublicSchema>

export const ProviderAuthConfigPublicSchema = z
  .object({
    token_url: z
      .string()
      .meta({
        description: 'Auth service URL the credentials are sent to',
        examples: ['https://developer.api.example.com/authentication/v1/token'],
      })
      .exactOptional(),
    send_as: z
      .enum(['form', 'json', 'basic'])
      .meta({
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
      })
      .exactOptional(),
    credentials: z
      .array(CredentialPublicSchema)
      .min(0)
      .max(20)
      .meta({
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      })
      .exactOptional(),
    token_field: z
      .string()
      .min(0)
      .max(250)
      .meta({
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        examples: ['access_token'],
      })
      .exactOptional(),
    expires_field: z
      .string()
      .min(0)
      .max(250)
      .meta({
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        examples: ['expires_in'],
      })
      .exactOptional(),
    fallback_ttl_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(31536000n))
      .meta({
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
  })
  .meta({ ref: 'ProviderAuthConfig_Public' })

export type ProviderAuthConfigPublic = z.infer<typeof ProviderAuthConfigPublicSchema>

export const ProviderApiKeyPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    provider: z.enum([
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
    api_key: z.string().exactOptional(),
    name: z.string().min(0).max(150).exactOptional(),
    provider_name: z
      .string()
      .min(0)
      .max(150)
      .meta({
        description:
          "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
        examples: ['ollama'],
      })
      .exactOptional(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    configuration: z.record(z.string(), z.string()).exactOptional(),
    base_url: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    auth_config: ProviderAuthConfigPublicSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    read_only: z
      .boolean()
      .meta({
        description: 'If true, this provider is system-managed and cannot be edited or deleted',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProviderApiKey_Public' })

export type ProviderApiKeyPublic = z.infer<typeof ProviderApiKeyPublicSchema>

export const ProviderApiKeyPagePublicSchema = z
  .object({
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(ProviderApiKeyPublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ProviderApiKeyPage_Public' })

export type ProviderApiKeyPagePublic = z.infer<typeof ProviderApiKeyPagePublicSchema>

export const UnavailableDecisionModelSchema = z
  .object({
    model: z.string().exactOptional(),
    region: z.enum(['global', 'eu', 'us', 'unknown']).exactOptional(),
  })
  .meta({
    description:
      "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
  })
  .meta({ ref: 'UnavailableDecisionModel' })

export type UnavailableDecisionModel = z.infer<typeof UnavailableDecisionModelSchema>

export const OpenRouterRegionResponseSchema = z
  .object({
    region: z
      .enum(['global', 'eu', 'us', 'unknown'])
      .meta({
        description:
          "Where the workspace's OpenRouter requests go: the host of its OpenRouter provider's base_url, or of the server's default OpenRouter URL when it has none. unknown for a host other than openrouter.ai, eu.openrouter.ai or us.openrouter.ai",
      })
      .exactOptional(),
    unavailable_decision_models: z
      .array(UnavailableDecisionModelSchema)
      .meta({
        description:
          "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
      })
      .exactOptional(),
  })
  .meta({ ref: 'OpenRouterRegionResponse' })

export type OpenRouterRegionResponse = z.infer<typeof OpenRouterRegionResponseSchema>

export const CredentialSchema = z
  .object({
    key: z.string().min(0).max(250),
    value: z.string().min(0).max(2000).exactOptional(),
    secret: z
      .boolean()
      .meta({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  })
  .meta({ ref: 'Credential' })

export type Credential = z.infer<typeof CredentialSchema>

export const ProviderAuthConfigSchema = z
  .object({
    token_url: z
      .string()
      .meta({
        description: 'Auth service URL the credentials are sent to',
        examples: ['https://developer.api.example.com/authentication/v1/token'],
      })
      .exactOptional(),
    send_as: z
      .enum(['form', 'json', 'basic'])
      .meta({
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
      })
      .exactOptional(),
    credentials: z
      .array(CredentialSchema)
      .min(0)
      .max(20)
      .meta({
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      })
      .exactOptional(),
    token_field: z
      .string()
      .min(0)
      .max(250)
      .meta({
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        examples: ['access_token'],
      })
      .exactOptional(),
    expires_field: z
      .string()
      .min(0)
      .max(250)
      .meta({
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        examples: ['expires_in'],
      })
      .exactOptional(),
    fallback_ttl_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(31536000n))
      .meta({
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Dynamic token auth recipe. Send the '__SECRET__' sentinel as a credential value to keep the stored secret; send an empty object to clear the auth config.",
  })
  .meta({ ref: 'ProviderAuthConfig' })

export type ProviderAuthConfig = z.infer<typeof ProviderAuthConfigSchema>

export const ProviderApiKeySchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    provider: z.enum([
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
    api_key: z.string().exactOptional(),
    name: z.string().min(0).max(150).exactOptional(),
    provider_name: z
      .string()
      .min(0)
      .max(150)
      .meta({
        description:
          "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
        examples: ['ollama'],
      })
      .exactOptional(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    configuration: z.record(z.string(), z.string()).exactOptional(),
    base_url: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    auth_config: ProviderAuthConfigSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    read_only: z
      .boolean()
      .meta({
        description: 'If true, this provider is system-managed and cannot be edited or deleted',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProviderApiKey' })

export type ProviderApiKey = z.infer<typeof ProviderApiKeySchema>

export const CredentialWriteSchema = z
  .object({
    key: z.string().min(0).max(250),
    value: z.string().min(0).max(2000).exactOptional(),
    secret: z
      .boolean()
      .meta({
        description:
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  })
  .meta({ ref: 'Credential_Write' })

export type CredentialWrite = z.infer<typeof CredentialWriteSchema>

export const ProviderAuthConfigWriteSchema = z
  .object({
    token_url: z
      .string()
      .meta({
        description: 'Auth service URL the credentials are sent to',
        examples: ['https://developer.api.example.com/authentication/v1/token'],
      })
      .exactOptional(),
    send_as: z
      .enum(['form', 'json', 'basic'])
      .meta({
        description:
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
      })
      .exactOptional(),
    credentials: z
      .array(CredentialWriteSchema)
      .min(0)
      .max(20)
      .meta({
        description:
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
      })
      .exactOptional(),
    token_field: z
      .string()
      .min(0)
      .max(250)
      .meta({
        description:
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        examples: ['access_token'],
      })
      .exactOptional(),
    expires_field: z
      .string()
      .min(0)
      .max(250)
      .meta({
        description:
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        examples: ['expires_in'],
      })
      .exactOptional(),
    fallback_ttl_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(31536000n))
      .meta({
        description:
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
  })
  .meta({ ref: 'ProviderAuthConfig_Write' })

export type ProviderAuthConfigWrite = z.infer<typeof ProviderAuthConfigWriteSchema>

export const ProviderApiKeyWriteSchema = z
  .object({
    provider: z.enum([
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
    api_key: z.string().exactOptional(),
    name: z.string().min(0).max(150).exactOptional(),
    provider_name: z
      .string()
      .min(0)
      .max(150)
      .meta({
        description:
          "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
        examples: ['ollama'],
      })
      .exactOptional(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    configuration: z.record(z.string(), z.string()).exactOptional(),
    base_url: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    auth_config: ProviderAuthConfigWriteSchema.exactOptional(),
  })
  .meta({ ref: 'ProviderApiKey_Write' })

export type ProviderApiKeyWrite = z.infer<typeof ProviderApiKeyWriteSchema>

export const ResultSchema = z
  .object({
    name: z.string().exactOptional(),
    current: z.number().exactOptional(),
    previous: z.number().exactOptional(),
  })
  .meta({ ref: 'Result' })

export type Result = z.infer<typeof ResultSchema>

export const ProviderAuthCheckSchema = z
  .object({
    provider_id: z
      .uuid()
      .meta({
        description:
          'Test the stored auth config of this provider; also the sentinel-resolution target when auth_config is sent',
      })
      .exactOptional(),
    auth_config: ProviderAuthConfigSchema.exactOptional(),
  })
  .meta({ ref: 'ProviderAuthCheck' })

export type ProviderAuthCheck = z.infer<typeof ProviderAuthCheckSchema>

export const ProviderApiKeyUpdateSchema = z
  .object({
    api_key: z.string().exactOptional(),
    name: z.string().min(0).max(150).exactOptional(),
    provider_name: z
      .string()
      .min(0)
      .max(150)
      .meta({
        description:
          'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
        examples: ['ollama'],
      })
      .exactOptional(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    configuration: z.record(z.string(), z.string()).exactOptional(),
    base_url: z.string().exactOptional(),
    auth_config: ProviderAuthConfigSchema.exactOptional(),
  })
  .meta({ ref: 'ProviderApiKeyUpdate' })

export type ProviderApiKeyUpdate = z.infer<typeof ProviderApiKeyUpdateSchema>

export const LocalRunnerLogEntrySchema = z
  .object({ stream: z.string().min(1), text: z.string().min(1) })
  .meta({ ref: 'LocalRunnerLogEntry' })

export type LocalRunnerLogEntry = z.infer<typeof LocalRunnerLogEntrySchema>

export const BridgeCommandSubmitResponseSchema = z
  .object({ command_id: z.uuid().exactOptional() })
  .meta({ ref: 'BridgeCommandSubmitResponse' })

export type BridgeCommandSubmitResponse = z.infer<typeof BridgeCommandSubmitResponseSchema>

export const BridgeCommandSubmitRequestSchema = z
  .object({
    type: z.enum(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
    args: JsonNodeSchema,
    timeout_seconds: z.int32().exactOptional(),
  })
  .meta({ ref: 'BridgeCommandSubmitRequest' })

export type BridgeCommandSubmitRequest = z.infer<typeof BridgeCommandSubmitRequestSchema>

export const LocalRunnerJobMetadataSchema = z
  .object({
    dataset_id: z.uuid().exactOptional(),
    dataset_version_id: z.uuid().exactOptional(),
    dataset_item_version_id: z.uuid().exactOptional(),
    dataset_item_id: z.uuid().exactOptional(),
  })
  .meta({ ref: 'LocalRunnerJobMetadata' })

export type LocalRunnerJobMetadata = z.infer<typeof LocalRunnerJobMetadataSchema>

export const CreateLocalRunnerJobRequestSchema = z
  .object({
    agent_name: z.string().min(1),
    inputs: JsonNodeSchema.exactOptional(),
    project_id: z.uuid(),
    mask_id: z
      .uuid()
      .meta({
        description:
          'Deprecated. Use prompt_masks to pass one or more mask overlays keyed by prompt id.',
        deprecated: true,
      })
      .exactOptional(),
    prompt_masks: z
      .record(
        z.string(),
        z
          .uuid()
          .meta({
            description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
          }),
      )
      .meta({ description: 'Mask overlays to apply during agent execution, keyed by prompt id.' })
      .exactOptional(),
    blueprint_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    metadata: LocalRunnerJobMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'CreateLocalRunnerJobRequest' })

export type CreateLocalRunnerJobRequest = z.infer<typeof CreateLocalRunnerJobRequestSchema>

export const BridgeCommandSchema = z
  .object({
    command_id: z.uuid().exactOptional(),
    runner_id: z.uuid().exactOptional(),
    type: z
      .enum(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec'])
      .exactOptional(),
    status: z.enum(['pending', 'picked_up', 'completed', 'failed', 'timed_out']).exactOptional(),
    args: JsonNodeSchema.exactOptional(),
    result: JsonNodeSchema.exactOptional(),
    error: JsonNodeSchema.exactOptional(),
    timeout_seconds: z.int32().exactOptional(),
    submitted_at: z.iso.datetime({ offset: true }).exactOptional(),
    picked_up_at: z.iso.datetime({ offset: true }).exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
    duration_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'BridgeCommand' })

export type BridgeCommand = z.infer<typeof BridgeCommandSchema>

export const LocalRunnerJobSchema = z
  .object({
    id: z.uuid().exactOptional(),
    runner_id: z.uuid().exactOptional(),
    agent_name: z.string().exactOptional(),
    status: z.enum(['pending', 'running', 'completed', 'failed', 'cancelled']).exactOptional(),
    inputs: JsonNodeSchema.exactOptional(),
    result: JsonNodeSchema.exactOptional(),
    error: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    trace_id: z.uuid().exactOptional(),
    mask_id: z
      .uuid()
      .meta({
        description:
          'Deprecated. Use prompt_masks to read one or more mask overlays keyed by prompt id.',
        deprecated: true,
      })
      .exactOptional(),
    prompt_masks: z
      .record(
        z.string(),
        z
          .uuid()
          .meta({
            description: 'Mask overlays to apply during agent execution, keyed by prompt id.',
          }),
      )
      .meta({ description: 'Mask overlays to apply during agent execution, keyed by prompt id.' })
      .exactOptional(),
    blueprint_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    metadata: LocalRunnerJobMetadataSchema.exactOptional(),
    timeout: z.int32().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'LocalRunnerJob' })

export type LocalRunnerJob = z.infer<typeof LocalRunnerJobSchema>

export const ParamSchema = z
  .object({
    name: z.string().min(1),
    type: z.string().min(1),
    presence: z.enum(['required', 'optional']).exactOptional(),
  })
  .meta({ ref: 'Param' })

export type Param = z.infer<typeof ParamSchema>

export const AgentSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    language: z.string().exactOptional(),
    executable: z.string().exactOptional(),
    source_file: z.string().exactOptional(),
    params: z.array(ParamSchema).exactOptional(),
    timeout: z.int32().exactOptional(),
  })
  .meta({ ref: 'Agent' })

export type Agent = z.infer<typeof AgentSchema>

export const LocalRunnerSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    status: z.enum(['pairing', 'connected', 'disconnected']).exactOptional(),
    connected_at: z.iso.datetime({ offset: true }).exactOptional(),
    agents: z.array(AgentSchema).exactOptional(),
    capabilities: z.array(z.string()).exactOptional(),
    checklist: JsonNodeSchema.exactOptional(),
    type: z.enum(['connect', 'endpoint']).exactOptional(),
  })
  .meta({ ref: 'LocalRunner' })

export type LocalRunner = z.infer<typeof LocalRunnerSchema>

export const LocalRunnerHeartbeatResponseSchema = z
  .object({ cancelled_job_ids: z.array(z.uuid()).exactOptional() })
  .meta({ ref: 'LocalRunnerHeartbeatResponse' })

export type LocalRunnerHeartbeatResponse = z.infer<typeof LocalRunnerHeartbeatResponseSchema>

export const LocalRunnerHeartbeatRequestSchema = z
  .object({ capabilities: z.array(z.string()).exactOptional() })
  .meta({ ref: 'LocalRunnerHeartbeatRequest' })

export type LocalRunnerHeartbeatRequest = z.infer<typeof LocalRunnerHeartbeatRequestSchema>

export const LocalRunnerJobPageSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(LocalRunnerJobSchema).exactOptional(),
  })
  .meta({ ref: 'LocalRunnerJobPage' })

export type LocalRunnerJobPage = z.infer<typeof LocalRunnerJobPageSchema>

export const LocalRunnerPageSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(LocalRunnerSchema).exactOptional(),
  })
  .meta({ ref: 'LocalRunnerPage' })

export type LocalRunnerPage = z.infer<typeof LocalRunnerPageSchema>

export const BridgeCommandItemSchema = z
  .object({
    command_id: z.uuid().exactOptional(),
    type: z
      .enum(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec'])
      .exactOptional(),
    args: JsonNodeSchema.exactOptional(),
    timeout_seconds: z.int32().exactOptional(),
    submitted_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'BridgeCommandItem' })

export type BridgeCommandItem = z.infer<typeof BridgeCommandItemSchema>

export const BridgeCommandBatchResponseSchema = z
  .object({ commands: z.array(BridgeCommandItemSchema).exactOptional() })
  .meta({ ref: 'BridgeCommandBatchResponse' })

export type BridgeCommandBatchResponse = z.infer<typeof BridgeCommandBatchResponseSchema>

export const BridgeCommandNextRequestSchema = z
  .object({ max_commands: z.int32().exactOptional() })
  .meta({ ref: 'BridgeCommandNextRequest' })

export type BridgeCommandNextRequest = z.infer<typeof BridgeCommandNextRequestSchema>

export const BridgeCommandResultRequestSchema = z
  .object({
    status: z.enum(['pending', 'picked_up', 'completed', 'failed', 'timed_out']),
    result: JsonNodeSchema.exactOptional(),
    error: JsonNodeSchema.exactOptional(),
    duration_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'BridgeCommandResultRequest' })

export type BridgeCommandResultRequest = z.infer<typeof BridgeCommandResultRequestSchema>

export const LocalRunnerJobResultRequestSchema = z
  .object({
    status: z.enum(['pending', 'running', 'completed', 'failed', 'cancelled']),
    result: JsonNodeSchema.exactOptional(),
    error: z.string().exactOptional(),
    trace_id: z.uuid().exactOptional(),
  })
  .meta({ ref: 'LocalRunnerJobResultRequest' })

export type LocalRunnerJobResultRequest = z.infer<typeof LocalRunnerJobResultRequestSchema>

export const ManualEvaluationResponseSchema = z
  .object({
    entities_queued: z
      .int32()
      .meta({ description: 'Number of entities queued for evaluation', examples: [5] })
      .exactOptional(),
    rules_applied: z
      .int32()
      .meta({ description: 'Number of rules that will be applied', examples: [2] })
      .exactOptional(),
  })
  .meta({ ref: 'ManualEvaluationResponse' })

export type ManualEvaluationResponse = z.infer<typeof ManualEvaluationResponseSchema>

export const ManualEvaluationRequestSchema = z
  .object({
    project_id: z
      .uuid()
      .meta({ description: 'Project ID', examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
    entity_ids: z
      .array(
        z.uuid().meta({ description: 'List of entity IDs (trace IDs or thread IDs) to evaluate' }),
      )
      .min(1)
      .meta({
        description: 'List of entity IDs (trace IDs or thread IDs) to evaluate',
        examples: [
          ['550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440001'],
        ],
      }),
    rule_ids: z
      .array(z.uuid().meta({ description: 'List of automation rule IDs to apply' }))
      .min(1)
      .meta({
        description: 'List of automation rule IDs to apply',
        examples: [['660e8400-e29b-41d4-a716-446655440000']],
      }),
    entity_type: z
      .enum(['trace', 'thread', 'span'])
      .meta({ description: 'Type of entity to evaluate (trace or thread)', examples: ['trace'] }),
  })
  .meta({ ref: 'ManualEvaluationRequest' })

export type ManualEvaluationRequest = z.infer<typeof ManualEvaluationRequestSchema>

export const OllamaModelSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .meta({ description: 'Model name', examples: ['llama2'] }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Model size in bytes' })
      .exactOptional(),
    digest: z.string().meta({ description: 'Model digest/hash' }).exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Model modification date' })
      .exactOptional(),
  })
  .meta({ description: 'Ollama model information' })
  .meta({ ref: 'OllamaModel' })

export type OllamaModel = z.infer<typeof OllamaModelSchema>

export const OllamaInstanceBaseUrlRequestSchema = z
  .object({
    base_url: z
      .string()
      .min(1)
      .meta({
        description:
          'Base URL of the Ollama instance. May include /v1 suffix which will be automatically removed for connection testing. For inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
        examples: ['http://localhost:11434/v1'],
      }),
    api_key: z
      .string()
      .meta({
        description:
          'Optional API key for authenticated Ollama instances. If provided, will be sent as Bearer token in Authorization header.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request with Ollama instance base URL for connection testing or model discovery.',
  })
  .meta({ ref: 'OllamaInstanceBaseUrlRequest' })

export type OllamaInstanceBaseUrlRequest = z.infer<typeof OllamaInstanceBaseUrlRequestSchema>

export const OllamaConnectionTestResponseSchema = z
  .object({
    connected: z
      .boolean()
      .meta({ description: 'Whether the connection was successful' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Server version (returned even if connection failed or version is incompatible)',
      })
      .exactOptional(),
    error_message: z
      .string()
      .meta({ description: 'Error message if connection failed' })
      .exactOptional(),
  })
  .meta({ description: 'Response from Ollama connection test.' })
  .meta({ ref: 'OllamaConnectionTestResponse' })

export type OllamaConnectionTestResponse = z.infer<typeof OllamaConnectionTestResponseSchema>

export const ExportTraceServiceRequestSchema = JsonNodeSchema

export type ExportTraceServiceRequest = z.infer<typeof ExportTraceServiceRequestSchema>

export const StudioMessageSchema = z
  .object({ role: z.string().min(1), content: z.string().min(1) })
  .meta({ ref: 'StudioMessage' })

export type StudioMessage = z.infer<typeof StudioMessageSchema>

export const StudioPromptSchema = z
  .object({ messages: z.array(StudioMessageSchema).min(1) })
  .meta({ ref: 'StudioPrompt' })

export type StudioPrompt = z.infer<typeof StudioPromptSchema>

export const StudioLlmModelSchema = z
  .object({ model: z.string().min(1), parameters: JsonNodeSchema.exactOptional() })
  .meta({ ref: 'StudioLlmModel' })

export type StudioLlmModel = z.infer<typeof StudioLlmModelSchema>

export const StudioMetricSchema = z
  .object({ type: z.string().min(1), parameters: JsonNodeSchema.exactOptional() })
  .meta({ ref: 'StudioMetric' })

export type StudioMetric = z.infer<typeof StudioMetricSchema>

export const StudioEvaluationSchema = z
  .object({ metrics: z.array(StudioMetricSchema).min(1) })
  .meta({ ref: 'StudioEvaluation' })

export type StudioEvaluation = z.infer<typeof StudioEvaluationSchema>

export const StudioOptimizerSchema = z
  .object({ type: z.string().min(1), parameters: JsonNodeSchema.exactOptional() })
  .meta({ ref: 'StudioOptimizer' })

export type StudioOptimizer = z.infer<typeof StudioOptimizerSchema>

export const OptimizationStudioConfigSchema = z
  .object({
    dataset_name: z.string().min(1),
    prompt: StudioPromptSchema,
    llm_model: StudioLlmModelSchema,
    evaluation: StudioEvaluationSchema,
    optimizer: StudioOptimizerSchema,
  })
  .meta({ ref: 'OptimizationStudioConfig' })

export type OptimizationStudioConfig = z.infer<typeof OptimizationStudioConfigSchema>

export const OptimizationSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    dataset_name: z.string().min(1),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      })
      .exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    objective_name: z.string().min(1),
    status: z.enum(['running', 'completed', 'cancelled', 'initialized', 'error']),
    metadata: JsonListStringSchema.exactOptional(),
    studio_config: OptimizationStudioConfigSchema.exactOptional(),
    error_info: ErrorInfoSchema.exactOptional(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    num_trials: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    feedback_scores: z.array(FeedbackScoreAverageSchema).meta({ readOnly: true }).exactOptional(),
    experiment_scores: z.array(FeedbackScoreAverageSchema).meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    baseline_objective_score: z.number().meta({ readOnly: true }).exactOptional(),
    best_objective_score: z.number().meta({ readOnly: true }).exactOptional(),
    baseline_duration: z.number().meta({ readOnly: true }).exactOptional(),
    best_duration: z.number().meta({ readOnly: true }).exactOptional(),
    baseline_cost: z.number().meta({ readOnly: true }).exactOptional(),
    best_cost: z.number().meta({ readOnly: true }).exactOptional(),
    total_optimization_cost: z.number().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Optimization' })

export type Optimization = z.infer<typeof OptimizationSchema>

export const ErrorInfoWriteSchema = z
  .object({
    exception_type: z.string().min(1),
    message: z.string().exactOptional(),
    traceback: z.string().min(1),
  })
  .meta({ ref: 'ErrorInfo_Write' })

export type ErrorInfoWrite = z.infer<typeof ErrorInfoWriteSchema>

export const StudioMessageWriteSchema = z
  .object({ role: z.string().min(1), content: z.string().min(1) })
  .meta({ ref: 'StudioMessage_Write' })

export type StudioMessageWrite = z.infer<typeof StudioMessageWriteSchema>

export const StudioPromptWriteSchema = z
  .object({ messages: z.array(StudioMessageWriteSchema).min(1) })
  .meta({ ref: 'StudioPrompt_Write' })

export type StudioPromptWrite = z.infer<typeof StudioPromptWriteSchema>

export const StudioLlmModelWriteSchema = z
  .object({ model: z.string().min(1), parameters: JsonNodeWriteSchema.exactOptional() })
  .meta({ ref: 'StudioLlmModel_Write' })

export type StudioLlmModelWrite = z.infer<typeof StudioLlmModelWriteSchema>

export const StudioMetricWriteSchema = z
  .object({ type: z.string().min(1), parameters: JsonNodeWriteSchema.exactOptional() })
  .meta({ ref: 'StudioMetric_Write' })

export type StudioMetricWrite = z.infer<typeof StudioMetricWriteSchema>

export const StudioEvaluationWriteSchema = z
  .object({ metrics: z.array(StudioMetricWriteSchema).min(1) })
  .meta({ ref: 'StudioEvaluation_Write' })

export type StudioEvaluationWrite = z.infer<typeof StudioEvaluationWriteSchema>

export const StudioOptimizerWriteSchema = z
  .object({ type: z.string().min(1), parameters: JsonNodeWriteSchema.exactOptional() })
  .meta({ ref: 'StudioOptimizer_Write' })

export type StudioOptimizerWrite = z.infer<typeof StudioOptimizerWriteSchema>

export const OptimizationStudioConfigWriteSchema = z
  .object({
    dataset_name: z.string().min(1),
    prompt: StudioPromptWriteSchema,
    llm_model: StudioLlmModelWriteSchema,
    evaluation: StudioEvaluationWriteSchema,
    optimizer: StudioOptimizerWriteSchema,
  })
  .meta({ ref: 'OptimizationStudioConfig_Write' })

export type OptimizationStudioConfigWrite = z.infer<typeof OptimizationStudioConfigWriteSchema>

export const OptimizationWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    dataset_name: z.string().min(1),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      })
      .exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    objective_name: z.string().min(1),
    status: z.enum(['running', 'completed', 'cancelled', 'initialized', 'error']),
    metadata: JsonListStringWriteSchema.exactOptional(),
    studio_config: OptimizationStudioConfigWriteSchema.exactOptional(),
    error_info: ErrorInfoWriteSchema.exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Optimization_Write' })

export type OptimizationWrite = z.infer<typeof OptimizationWriteSchema>

export const ErrorInfoPublicSchema = z
  .object({
    exception_type: z.string().min(1),
    message: z.string().exactOptional(),
    traceback: z.string().min(1),
  })
  .meta({ ref: 'ErrorInfo_Public' })

export type ErrorInfoPublic = z.infer<typeof ErrorInfoPublicSchema>

export const StudioMessagePublicSchema = z
  .object({ role: z.string().min(1), content: z.string().min(1) })
  .meta({ ref: 'StudioMessage_Public' })

export type StudioMessagePublic = z.infer<typeof StudioMessagePublicSchema>

export const StudioPromptPublicSchema = z
  .object({ messages: z.array(StudioMessagePublicSchema).min(1) })
  .meta({ ref: 'StudioPrompt_Public' })

export type StudioPromptPublic = z.infer<typeof StudioPromptPublicSchema>

export const StudioLlmModelPublicSchema = z
  .object({ model: z.string().min(1), parameters: JsonNodePublicSchema.exactOptional() })
  .meta({ ref: 'StudioLlmModel_Public' })

export type StudioLlmModelPublic = z.infer<typeof StudioLlmModelPublicSchema>

export const StudioMetricPublicSchema = z
  .object({ type: z.string().min(1), parameters: JsonNodePublicSchema.exactOptional() })
  .meta({ ref: 'StudioMetric_Public' })

export type StudioMetricPublic = z.infer<typeof StudioMetricPublicSchema>

export const StudioEvaluationPublicSchema = z
  .object({ metrics: z.array(StudioMetricPublicSchema).min(1) })
  .meta({ ref: 'StudioEvaluation_Public' })

export type StudioEvaluationPublic = z.infer<typeof StudioEvaluationPublicSchema>

export const StudioOptimizerPublicSchema = z
  .object({ type: z.string().min(1), parameters: JsonNodePublicSchema.exactOptional() })
  .meta({ ref: 'StudioOptimizer_Public' })

export type StudioOptimizerPublic = z.infer<typeof StudioOptimizerPublicSchema>

export const OptimizationStudioConfigPublicSchema = z
  .object({
    dataset_name: z.string().min(1),
    prompt: StudioPromptPublicSchema,
    llm_model: StudioLlmModelPublicSchema,
    evaluation: StudioEvaluationPublicSchema,
    optimizer: StudioOptimizerPublicSchema,
  })
  .meta({ ref: 'OptimizationStudioConfig_Public' })

export type OptimizationStudioConfigPublic = z.infer<typeof OptimizationStudioConfigPublicSchema>

export const OptimizationPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    dataset_name: z.string().min(1),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    objective_name: z.string().min(1),
    status: z.enum(['running', 'completed', 'cancelled', 'initialized', 'error']),
    metadata: JsonListStringPublicSchema.exactOptional(),
    studio_config: OptimizationStudioConfigPublicSchema.exactOptional(),
    error_info: ErrorInfoPublicSchema.exactOptional(),
    dataset_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    num_trials: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    feedback_scores: z
      .array(FeedbackScoreAveragePublicSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    experiment_scores: z
      .array(FeedbackScoreAveragePublicSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    baseline_objective_score: z.number().meta({ readOnly: true }).exactOptional(),
    best_objective_score: z.number().meta({ readOnly: true }).exactOptional(),
    baseline_duration: z.number().meta({ readOnly: true }).exactOptional(),
    best_duration: z.number().meta({ readOnly: true }).exactOptional(),
    baseline_cost: z.number().meta({ readOnly: true }).exactOptional(),
    best_cost: z.number().meta({ readOnly: true }).exactOptional(),
    total_optimization_cost: z.number().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Optimization_Public' })

export type OptimizationPublic = z.infer<typeof OptimizationPublicSchema>

export const OptimizationPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(OptimizationPublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'OptimizationPage_Public' })

export type OptimizationPagePublic = z.infer<typeof OptimizationPagePublicSchema>

export const OptimizationStudioLogSchema = z
  .object({
    url: z.string().exactOptional(),
    last_modified: z.iso.datetime({ offset: true }).exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'OptimizationStudioLog' })

export type OptimizationStudioLog = z.infer<typeof OptimizationStudioLogSchema>

export const OptimizationUpdateSchema = z
  .object({
    name: z.string().exactOptional(),
    status: z.enum(['running', 'completed', 'cancelled', 'initialized', 'error']).exactOptional(),
    error_info: ErrorInfoSchema.exactOptional(),
    metadata: JsonListStringSchema.exactOptional(),
  })
  .meta({ ref: 'OptimizationUpdate' })

export type OptimizationUpdate = z.infer<typeof OptimizationUpdateSchema>

export const ActivateRequestSchema = z
  .object({ runner_name: z.string().min(0).max(128), hmac: z.string().min(43).max(44) })
  .meta({ ref: 'ActivateRequest' })

export type ActivateRequest = z.infer<typeof ActivateRequestSchema>

export const CreateSessionResponseSchema = z
  .object({ session_id: z.uuid().exactOptional(), runner_id: z.uuid().exactOptional() })
  .meta({ ref: 'CreateSessionResponse' })

export type CreateSessionResponse = z.infer<typeof CreateSessionResponseSchema>

export const CreateSessionRequestSchema = z
  .object({
    project_id: z.uuid(),
    activation_key: z.string().min(43).max(44),
    ttl_seconds: z.int32().min(60).max(600).exactOptional(),
    type: z.enum(['connect', 'endpoint']),
  })
  .meta({ ref: 'CreateSessionRequest' })

export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>

export const PromptPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(1),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
    template_structure: z
      .enum(['text', 'chat'])
      .default('text')
      .meta({ description: "Template structure type: 'text' or 'chat'. Immutable after creation." })
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    version_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Prompt_Public' })

export type PromptPublic = z.infer<typeof PromptPublicSchema>

export const PromptPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(PromptPublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'PromptPage_Public' })

export type PromptPagePublic = z.infer<typeof PromptPagePublicSchema>

export const ErrorCountWithDeviationSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    deviation: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    deviation_percentage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'ErrorCountWithDeviation' })

export type ErrorCountWithDeviation = z.infer<typeof ErrorCountWithDeviationSchema>

export const ProjectSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(0).max(150),
    visibility: z.enum(['private', 'public']).exactOptional(),
    description: z.string().min(0).max(255).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_trace_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    feedback_scores: z.array(FeedbackScoreAverageSchema).meta({ readOnly: true }).exactOptional(),
    duration: PercentageValuesSchema.exactOptional(),
    total_estimated_cost: z.number().meta({ readOnly: true }).exactOptional(),
    total_estimated_cost_sum: z.number().meta({ readOnly: true }).exactOptional(),
    usage: z
      .record(z.string(), z.number().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    trace_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    thread_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    guardrails_failed_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    error_count: ErrorCountWithDeviationSchema.exactOptional(),
  })
  .meta({ ref: 'Project' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectWriteSchema = z
  .object({
    name: z.string().min(0).max(150),
    visibility: z.enum(['private', 'public']).exactOptional(),
    description: z.string().min(0).max(255).exactOptional(),
  })
  .meta({ ref: 'Project_Write' })

export type ProjectWrite = z.infer<typeof ProjectWriteSchema>

export const ProjectPublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(0).max(150),
    visibility: z.enum(['private', 'public']).exactOptional(),
    description: z.string().min(0).max(255).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_trace_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Project_Public' })

export type ProjectPublic = z.infer<typeof ProjectPublicSchema>

export const ProjectPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(ProjectPublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'ProjectPage_Public' })

export type ProjectPagePublic = z.infer<typeof ProjectPagePublicSchema>

export const ScoreNameSchema = z
  .object({ name: z.string().exactOptional(), type: z.string().exactOptional() })
  .meta({ ref: 'ScoreName' })

export type ScoreName = z.infer<typeof ScoreNameSchema>

export const FeedbackScoreNamesSchema = z
  .object({ scores: z.array(ScoreNameSchema).exactOptional() })
  .meta({ ref: 'FeedbackScoreNames' })

export type FeedbackScoreNames = z.infer<typeof FeedbackScoreNamesSchema>

export const TokenUsageNamesSchema = z
  .object({ names: z.array(z.string()).exactOptional() })
  .meta({ ref: 'TokenUsageNames' })

export type TokenUsageNames = z.infer<typeof TokenUsageNamesSchema>

export const KpiMetricSchema = z
  .object({
    type: z.enum(['count', 'errors', 'avg_duration', 'total_cost']).exactOptional(),
    current_value: z
      .number()
      .meta({
        description:
          'Metric value for the current period. Unit depends on `type`: `count` is an integer count; `errors` is a percentage in [0, 100]; `avg_duration` is milliseconds; `total_cost` is in USD.',
      })
      .exactOptional(),
    previous_value: z
      .number()
      .meta({
        description:
          'Metric value for the immediately preceding period of equal length. Same unit as `current_value`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'KpiMetric' })

export type KpiMetric = z.infer<typeof KpiMetricSchema>

export const KpiCardResponseSchema = z
  .object({ stats: z.array(KpiMetricSchema).exactOptional() })
  .meta({ ref: 'KpiCardResponse' })

export type KpiCardResponse = z.infer<typeof KpiCardResponseSchema>

export const KpiCardRequestSchema = z
  .object({
    entity_type: z.enum(['traces', 'spans', 'threads']),
    filters: z.string().exactOptional(),
    interval_start: z.iso.datetime({ offset: true }),
    interval_end: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'KpiCardRequest' })

export type KpiCardRequest = z.infer<typeof KpiCardRequestSchema>

export const DataPointNumberPublicSchema = z
  .object({ time: z.iso.datetime({ offset: true }), value: z.number().exactOptional() })
  .meta({ ref: 'DataPointNumber_Public' })

export type DataPointNumberPublic = z.infer<typeof DataPointNumberPublicSchema>

export const ResultsNumberPublicSchema = z
  .object({
    name: z.string().exactOptional(),
    data: z.array(DataPointNumberPublicSchema).exactOptional(),
  })
  .meta({ ref: 'ResultsNumber_Public' })

export type ResultsNumberPublic = z.infer<typeof ResultsNumberPublicSchema>

export const ProjectMetricResponsePublicSchema = z
  .object({
    project_id: z.uuid().exactOptional(),
    metric_type: z
      .enum([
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
      ])
      .exactOptional(),
    interval: z.enum(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL']).exactOptional(),
    results: z.array(ResultsNumberPublicSchema).exactOptional(),
  })
  .meta({ ref: 'ProjectMetricResponse_Public' })

export type ProjectMetricResponsePublic = z.infer<typeof ProjectMetricResponsePublicSchema>

export const BreakdownConfigPublicSchema = z
  .object({
    field: z
      .enum([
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
      ])
      .meta({
        description:
          'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
      })
      .exactOptional(),
    metadata_key: z.string().exactOptional(),
    sub_metric: z.string().exactOptional(),
  })
  .meta({ ref: 'BreakdownConfig_Public' })

export type BreakdownConfigPublic = z.infer<typeof BreakdownConfigPublicSchema>

export const ProjectMetricRequestPublicSchema = z
  .object({
    metric_type: z
      .enum([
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
      ])
      .exactOptional(),
    interval: z.enum(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL']).exactOptional(),
    interval_start: z.iso.datetime({ offset: true }).exactOptional(),
    interval_end: z.iso.datetime({ offset: true }).exactOptional(),
    span_filters: z.array(SpanFilterPublicSchema).exactOptional(),
    trace_filters: z.array(TraceFilterPublicSchema).exactOptional(),
    thread_filters: z.array(TraceThreadFilterPublicSchema).exactOptional(),
    breakdown: BreakdownConfigPublicSchema.exactOptional(),
  })
  .meta({ ref: 'ProjectMetricRequest_Public' })

export type ProjectMetricRequestPublic = z.infer<typeof ProjectMetricRequestPublicSchema>

export const ProjectStatsSummaryItemSchema = z
  .object({
    project_id: z.uuid().exactOptional(),
    feedback_scores: z.array(FeedbackScoreAverageSchema).exactOptional(),
    duration: PercentageValuesSchema.exactOptional(),
    total_estimated_cost: z.number().exactOptional(),
    total_estimated_cost_sum: z.number().exactOptional(),
    usage: z.record(z.string(), z.number()).exactOptional(),
    trace_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    thread_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    guardrails_failed_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    error_count: ErrorCountWithDeviationSchema.exactOptional(),
  })
  .meta({ ref: 'ProjectStatsSummaryItem' })

export type ProjectStatsSummaryItem = z.infer<typeof ProjectStatsSummaryItemSchema>

export const ProjectStatsSummarySchema = z
  .object({ content: z.array(ProjectStatsSummaryItemSchema).exactOptional() })
  .meta({ ref: 'ProjectStatsSummary' })

export type ProjectStatsSummary = z.infer<typeof ProjectStatsSummarySchema>

export const ErrorCountWithDeviationDetailedSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    deviation: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    deviation_percentage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ErrorCountWithDeviation_Detailed' })

export type ErrorCountWithDeviationDetailed = z.infer<typeof ErrorCountWithDeviationDetailedSchema>

export const FeedbackScoreAverageDetailedSchema = z
  .object({ name: z.string().min(1), value: z.number() })
  .meta({ readOnly: true })
  .meta({ ref: 'FeedbackScoreAverage_Detailed' })

export type FeedbackScoreAverageDetailed = z.infer<typeof FeedbackScoreAverageDetailedSchema>

export const PercentageValuesDetailedSchema = z
  .object({
    p50: z.number().exactOptional(),
    p90: z.number().exactOptional(),
    p99: z.number().exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'PercentageValues_Detailed' })

export type PercentageValuesDetailed = z.infer<typeof PercentageValuesDetailedSchema>

export const ProjectDetailedSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().min(0).max(150),
    visibility: z.enum(['private', 'public']).exactOptional(),
    description: z.string().min(0).max(255).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_trace_at: z.iso
      .datetime({ offset: true })
      .meta({ readOnly: true })
      .exactOptional(),
    feedback_scores: z
      .array(FeedbackScoreAverageDetailedSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    duration: PercentageValuesDetailedSchema.exactOptional(),
    total_estimated_cost: z.number().meta({ readOnly: true }).exactOptional(),
    total_estimated_cost_sum: z.number().meta({ readOnly: true }).exactOptional(),
    usage: z
      .record(z.string(), z.number().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    trace_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    thread_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    guardrails_failed_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    error_count: ErrorCountWithDeviationDetailedSchema.exactOptional(),
  })
  .meta({ ref: 'Project_Detailed' })

export type ProjectDetailed = z.infer<typeof ProjectDetailedSchema>

export const ErrorMessageDetailedSchema = z
  .object({ errors: z.array(z.string()).exactOptional() })
  .meta({ ref: 'ErrorMessage_Detailed' })

export type ErrorMessageDetailed = z.infer<typeof ErrorMessageDetailedSchema>

export const ProjectRetrieveDetailedSchema = z
  .object({ name: z.string().min(1), includeStats: z.boolean().exactOptional() })
  .meta({ ref: 'ProjectRetrieve_Detailed' })

export type ProjectRetrieveDetailed = z.infer<typeof ProjectRetrieveDetailedSchema>

export const ProjectUpdateSchema = z
  .object({
    name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .exactOptional(),
    description: z.string().min(0).max(255).exactOptional(),
    visibility: z.enum(['private', 'public']).exactOptional(),
  })
  .meta({ ref: 'ProjectUpdate' })

export type ProjectUpdate = z.infer<typeof ProjectUpdateSchema>

export const PromptVersionSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'version unique identifier, generated if absent' })
      .exactOptional(),
    prompt_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    commit: z
      .string()
      .regex(/^[a-zA-Z0-9]{8}$/)
      .meta({
        description:
          'version short unique identifier, generated if absent. it must be 8 characters long',
      })
      .exactOptional(),
    version_number: z
      .string()
      .meta({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      })
      .exactOptional(),
    template: z.string().min(1),
    metadata: JsonNodeSchema.exactOptional(),
    type: z.enum(['mustache', 'jinja2', 'python']).exactOptional(),
    version_type: z
      .enum(['prompt_version', 'mask'])
      .meta({ description: 'version type discriminator; defaults to prompt_version' })
      .exactOptional(),
    environment: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .min(0)
      .max(150)
      .meta({ description: "Deprecated: use 'environments' instead", deprecated: true })
      .exactOptional(),
    environments: z
      .array(
        z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .min(0)
          .max(150),
      )
      .min(0)
      .max(100)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    change_description: z.string().exactOptional(),
    tags: z
      .array(z.string().min(1))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    variables: z
      .array(z.string().meta({ readOnly: true }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true })
      .exactOptional(),
    template_structure: z.enum(['text', 'chat']).meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'PromptVersion' })

export type PromptVersion = z.infer<typeof PromptVersionSchema>

export const PromptSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(1),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
    template: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    metadata: JsonNodeSchema.exactOptional(),
    change_description: z.string().exactOptional(),
    type: z.enum(['mustache', 'jinja2', 'python']).exactOptional(),
    template_structure: z
      .enum(['text', 'chat'])
      .default('text')
      .meta({ description: "Template structure type: 'text' or 'chat'. Immutable after creation." })
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    version_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    latest_version: PromptVersionSchema.exactOptional(),
    requested_version: PromptVersionSchema.exactOptional(),
  })
  .meta({ ref: 'Prompt' })

export type Prompt = z.infer<typeof PromptSchema>

export const PromptWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(1),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
    template: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .exactOptional(),
    metadata: JsonNodeWriteSchema.exactOptional(),
    change_description: z.string().exactOptional(),
    type: z.enum(['mustache', 'jinja2', 'python']).exactOptional(),
    template_structure: z
      .enum(['text', 'chat'])
      .default('text')
      .meta({ description: "Template structure type: 'text' or 'chat'. Immutable after creation." })
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'Prompt_Write' })

export type PromptWrite = z.infer<typeof PromptWriteSchema>

export const JsonNodeDetailSchema = z.object({}).meta({ ref: 'JsonNode_Detail' })

export type JsonNodeDetail = z.infer<typeof JsonNodeDetailSchema>

export const PromptVersionDetailSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'version unique identifier, generated if absent' })
      .exactOptional(),
    prompt_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    commit: z
      .string()
      .regex(/^[a-zA-Z0-9]{8}$/)
      .meta({
        description:
          'version short unique identifier, generated if absent. it must be 8 characters long',
      })
      .exactOptional(),
    version_number: z
      .string()
      .meta({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      })
      .exactOptional(),
    template: z.string().min(1),
    metadata: JsonNodeDetailSchema.exactOptional(),
    type: z.enum(['mustache', 'jinja2', 'python']).exactOptional(),
    version_type: z
      .enum(['prompt_version', 'mask'])
      .meta({ description: 'version type discriminator; defaults to prompt_version' })
      .exactOptional(),
    environment: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .min(0)
      .max(150)
      .meta({ description: "Deprecated: use 'environments' instead", deprecated: true })
      .exactOptional(),
    environments: z
      .array(
        z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .min(0)
          .max(150),
      )
      .min(0)
      .max(100)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    change_description: z.string().exactOptional(),
    tags: z
      .array(z.string().min(1))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    variables: z
      .array(z.string().meta({ readOnly: true }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ readOnly: true })
      .exactOptional(),
    template_structure: z.enum(['text', 'chat']).meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'PromptVersion_Detail' })

export type PromptVersionDetail = z.infer<typeof PromptVersionDetailSchema>

export const ErrorMessageDetailSchema = z
  .object({ errors: z.array(z.string()).exactOptional() })
  .meta({ ref: 'ErrorMessage_Detail' })

export type ErrorMessageDetail = z.infer<typeof ErrorMessageDetailSchema>

export const CreatePromptVersionDetailSchema = z
  .object({
    name: z.string().min(1),
    version: PromptVersionDetailSchema,
    template_structure: z
      .enum(['text', 'chat'])
      .default('text')
      .meta({
        description:
          "Template structure for the prompt: 'text' or 'chat'. Note: This field is only used when creating a new prompt. If a prompt with the given name already exists, this field is ignored and the existing prompt's template structure is used. Template structure is immutable after prompt creation.",
      })
      .exactOptional(),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'If provided, scopes the prompt to the specified project. Ignored when project_id is provided.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreatePromptVersion_Detail' })

export type CreatePromptVersionDetail = z.infer<typeof CreatePromptVersionDetailSchema>

export const PromptDetailSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().min(1),
    project_id: z
      .uuid()
      .meta({
        description: 'Project ID. Takes precedence over project_name when both are provided.',
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
    template_structure: z
      .enum(['text', 'chat'])
      .default('text')
      .meta({ description: "Template structure type: 'text' or 'chat'. Immutable after creation." })
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    version_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    latest_version: PromptVersionDetailSchema.exactOptional(),
    requested_version: PromptVersionDetailSchema.exactOptional(),
  })
  .meta({ ref: 'Prompt_Detail' })

export type PromptDetail = z.infer<typeof PromptDetailSchema>

export const PromptVersionPublicSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'version unique identifier, generated if absent' })
      .exactOptional(),
    prompt_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    commit: z
      .string()
      .regex(/^[a-zA-Z0-9]{8}$/)
      .meta({
        description:
          'version short unique identifier, generated if absent. it must be 8 characters long',
      })
      .exactOptional(),
    version_number: z
      .string()
      .meta({
        description: 'sequential version number in the format v<N>; null for masks',
        readOnly: true,
      })
      .exactOptional(),
    template: z.string().min(1),
    metadata: JsonNodePublicSchema.exactOptional(),
    type: z.enum(['mustache', 'jinja2', 'python']).exactOptional(),
    version_type: z
      .enum(['prompt_version', 'mask'])
      .meta({ description: 'version type discriminator; defaults to prompt_version' })
      .exactOptional(),
    environment: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .min(0)
      .max(150)
      .meta({ description: "Deprecated: use 'environments' instead", deprecated: true })
      .exactOptional(),
    environments: z
      .array(
        z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .min(0)
          .max(150),
      )
      .min(0)
      .max(100)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    change_description: z.string().exactOptional(),
    tags: z
      .array(z.string().min(1))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    template_structure: z.enum(['text', 'chat']).meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'PromptVersion_Public' })

export type PromptVersionPublic = z.infer<typeof PromptVersionPublicSchema>

export const PromptVersionPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(PromptVersionPublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'PromptVersionPage_Public' })

export type PromptVersionPagePublic = z.infer<typeof PromptVersionPagePublicSchema>

export const PromptVersionCommitsRequestPublicSchema = z
  .object({ commits: z.array(z.string().min(1)).min(1).max(1000) })
  .meta({ ref: 'PromptVersionCommitsRequest_Public' })

export type PromptVersionCommitsRequestPublic = z.infer<
  typeof PromptVersionCommitsRequestPublicSchema
>

export const PromptVersionRetrieveDetailSchema = z
  .object({
    name: z.string().min(1),
    commit: z.string().exactOptional(),
    environment: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'If provided, resolves to the version mapped to this environment for the prompt; mutually exclusive with commit and version_number',
      })
      .exactOptional(),
    version_number: z
      .string()
      .regex(/v\d+/)
      .min(0)
      .max(10)
      .meta({
        description:
          'If provided, resolves to the version with this sequential number (e.g. v3); mutually exclusive with commit and environment',
      })
      .exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({
        description:
          'If provided, scopes the search to the specified project; prompts belonging to other projects are never matched, and an unknown project name returns 404. Legacy prompts that are not scoped to any project are still matched as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PromptVersionRetrieve_Detail' })

export type PromptVersionRetrieveDetail = z.infer<typeof PromptVersionRetrieveDetailSchema>

export const PromptVersionIdsRequestDetailSchema = z
  .object({ ids: z.array(z.uuid()).min(1).max(1000) })
  .meta({ ref: 'PromptVersionIdsRequest_Detail' })

export type PromptVersionIdsRequestDetail = z.infer<typeof PromptVersionIdsRequestDetailSchema>

export const PromptVersionEnvironmentUpdateSchema = z
  .object({
    environments: z
      .array(
        z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .min(0)
          .max(150),
      )
      .min(0)
      .max(100)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({
    description:
      'Replace the full set of environments assigned to a prompt version.\nThe provided set becomes the new complete set of environments for this version.\n- Non-empty set: assigns each environment to this version; if another version of the same prompt currently owns any of those environments, ownership is moved atomically.\n- Empty set: clears all environments from this version.\nAll environments must already exist in the workspace registry; unknown names return 404.\n',
  })
  .meta({ ref: 'PromptVersionEnvironmentUpdate' })

export type PromptVersionEnvironmentUpdate = z.infer<typeof PromptVersionEnvironmentUpdateSchema>

export const PromptUpdatableSchema = z
  .object({
    name: z.string().min(1),
    description: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(255)
      .exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'Prompt_Updatable' })

export type PromptUpdatable = z.infer<typeof PromptUpdatableSchema>

export const PromptVersionUpdateSchema = z
  .object({
    tags: z
      .array(
        z
          .string()
          .min(0)
          .max(100)
          .meta({
            description:
              'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
          }),
      )
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Update to apply to prompt versions.\nNote: Prompt versions are immutable by design.\nOnly organizational properties (such as tags etc.) can be updated.\nCore properties like template, metadata etc. cannot be modified after creation.\n',
  })
  .meta({ ref: 'PromptVersionUpdate' })

export type PromptVersionUpdate = z.infer<typeof PromptVersionUpdateSchema>

export const PromptVersionBatchUpdateSchema = z
  .object({
    ids: z
      .array(z.uuid().meta({ description: 'IDs of prompt versions to update' }))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IDs of prompt versions to update' }),
    update: PromptVersionUpdateSchema,
    merge_tags: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Tag merge behavior:\n- true: Add new tags to existing tags (union)\n- false: Replace all existing tags with new tags (default behaviour if not provided)\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to update one or more prompt versions.\nNote: Prompt versions are immutable by design - only organizational properties (such as tags etc.) can be updated.\n',
  })
  .meta({ ref: 'PromptVersionBatchUpdate' })

export type PromptVersionBatchUpdate = z.infer<typeof PromptVersionBatchUpdateSchema>

export const RecentActivityItemPublicSchema = z
  .object({
    type: z
      .enum([
        'trace_daily',
        'experiment',
        'dataset_version',
        'test_suite_version',
        'alert_event',
        'optimization',
        'prompt_version',
      ])
      .exactOptional(),
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    resource_id: z.uuid().exactOptional(),
    created_by: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'RecentActivityItem_Public' })

export type RecentActivityItemPublic = z.infer<typeof RecentActivityItemPublicSchema>

export const RecentActivityPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(RecentActivityItemPublicSchema).exactOptional(),
  })
  .meta({ ref: 'RecentActivityPage_Public' })

export type RecentActivityPagePublic = z.infer<typeof RecentActivityPagePublicSchema>

export const ReportFailureSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    type: z.literal('agent_insights'),
    project_id: z.uuid(),
    reason: z.string().min(0).max(255),
    detail: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ReportFailure' })

export type ReportFailure = z.infer<typeof ReportFailureSchema>

export const ReportFailurePageSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(ReportFailureSchema).exactOptional(),
  })
  .meta({ ref: 'ReportFailurePage' })

export type ReportFailurePage = z.infer<typeof ReportFailurePageSchema>

export const ReportCompleteRequestSchema = z
  .object({
    content: z.string().exactOptional(),
    status: z.enum(['pending', 'completed', 'failed']),
    session_id: z.string().exactOptional(),
    recommended_actions: JsonNodeSchema.exactOptional(),
    failure_reason: z
      .string()
      .min(0)
      .max(64)
      .meta({
        description:
          "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReportCompleteRequest' })

export type ReportCompleteRequest = z.infer<typeof ReportCompleteRequestSchema>

export const GenerateReportResponseSchema = z
  .object({ reportId: z.uuid().exactOptional() })
  .meta({ description: 'Response for report generation trigger' })
  .meta({ ref: 'GenerateReportResponse' })

export type GenerateReportResponse = z.infer<typeof GenerateReportResponseSchema>

export const ReportPreferenceSchema = z
  .object({
    project_id: z.uuid().exactOptional(),
    enabled: z.boolean().exactOptional(),
    schedule_time: z
      .string()
      .regex(/\d{2}:\d{2}:\d{2}/)
      .exactOptional(),
    custom_prompt: z.string().min(0).max(5000).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ReportPreference' })

export type ReportPreference = z.infer<typeof ReportPreferenceSchema>

export const OllieReportSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_id: z.uuid().exactOptional(),
    session_id: z.string().exactOptional(),
    content: z.string().exactOptional(),
    recommended_actions: JsonNodeSchema.exactOptional(),
    status: z.enum(['pending', 'completed', 'failed']).exactOptional(),
    failure_reason: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'OllieReport' })

export type OllieReport = z.infer<typeof OllieReportSchema>

export const OllieReportPageSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(OllieReportSchema).exactOptional(),
  })
  .meta({ ref: 'OllieReportPage' })

export type OllieReportPage = z.infer<typeof OllieReportPageSchema>

export const RetentionRulePublicSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    workspace_id: z.string().meta({ readOnly: true }).exactOptional(),
    project_id: z.uuid().exactOptional(),
    level: z
      .enum(['organization', 'workspace', 'project'])
      .meta({ description: 'Computed from projectId and organizationLevel', readOnly: true })
      .exactOptional(),
    retention: z.enum(['short_14d', 'base_60d', 'extended_400d', 'unlimited']),
    apply_to_past: z.boolean().exactOptional(),
    enabled: z.boolean().meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    catch_up_cursor: z
      .uuid()
      .meta({ description: 'Current position of historical data cleanup', readOnly: true })
      .exactOptional(),
    catch_up_done: z
      .boolean()
      .meta({ description: 'Whether historical catch-up is complete', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'RetentionRule_Public' })

export type RetentionRulePublic = z.infer<typeof RetentionRulePublicSchema>

export const RetentionRuleWriteSchema = z
  .object({
    project_id: z.uuid().exactOptional(),
    organization_level: z
      .boolean()
      .meta({ description: 'Set to true to create an organization-level rule', writeOnly: true })
      .exactOptional(),
    retention: z.enum(['short_14d', 'base_60d', 'extended_400d', 'unlimited']),
    apply_to_past: z.boolean().exactOptional(),
  })
  .meta({ ref: 'RetentionRule_Write' })

export type RetentionRuleWrite = z.infer<typeof RetentionRuleWriteSchema>

export const RetentionRulePagePublicSchema = z
  .object({
    content: z.array(RetentionRulePublicSchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'RetentionRulePage_Public' })

export type RetentionRulePagePublic = z.infer<typeof RetentionRulePagePublicSchema>

export const ServiceTogglesConfigSchema = z
  .object({
    pythonEvaluatorEnabled: z.boolean(),
    traceThreadPythonEvaluatorEnabled: z.boolean(),
    spanLlmAsJudgeEnabled: z.boolean(),
    spanUserDefinedMetricPythonEnabled: z.boolean(),
    guardrailsEnabled: z.boolean(),
    guardrailsValidationsEnabled: z.boolean(),
    guardrailsTrainingEnabled: z.boolean(),
    opikAIEnabled: z.boolean(),
    alertsEnabled: z.boolean(),
    welcomeWizardEnabled: z.boolean(),
    exportEnabled: z.boolean(),
    costIntelligenceEnabled: z.boolean(),
    modelPricesEnabled: z.boolean(),
    datasetVersioningEnabled: z.boolean(),
    datasetExportEnabled: z.boolean(),
    demoDataEnabled: z.boolean(),
    openaiProviderEnabled: z.boolean(),
    anthropicProviderEnabled: z.boolean(),
    geminiProviderEnabled: z.boolean(),
    openrouterProviderEnabled: z.boolean(),
    vertexaiProviderEnabled: z.boolean(),
    bedrockProviderEnabled: z.boolean(),
    customllmProviderEnabled: z.boolean(),
    ollamaProviderEnabled: z.boolean(),
    ollieEnabled: z.boolean(),
    agentInsightsEnabled: z.boolean(),
    agentInsightsGuidanceEnabled: z.boolean(),
    projectHomepageEnabled: z.boolean(),
    annotationQueueAutomationEnabled: z.boolean(),
    eventBridgeAlertsEnabled: z.boolean(),
    defaultPageSize: z.int32().min(5).max(100).exactOptional(),
    customChartsEnabledForWorkspace: z.boolean().meta({ readOnly: true }).exactOptional(),
    topicsEnabled: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ServiceTogglesConfig' })

export type ServiceTogglesConfig = z.infer<typeof ServiceTogglesConfigSchema>

export const SpanUpdateSchema = z
  .object({
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null and project_id not specified, Default Project is assumed' })
      .exactOptional(),
    project_id: z
      .uuid()
      .meta({ description: 'If null and project_name not specified, Default Project is assumed' })
      .exactOptional(),
    trace_id: z.uuid(),
    parent_span_id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringSchema.exactOptional(),
    output: JsonListStringSchema.exactOptional(),
    metadata: JsonListStringSchema.exactOptional(),
    model: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    tags: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags' })
      .exactOptional(),
    tags_to_add: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags to add' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags to add' })
      .exactOptional(),
    tags_to_remove: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags to remove' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags to remove' })
      .exactOptional(),
    usage: z.record(z.string(), z.int32()).exactOptional(),
    total_estimated_cost: z.number().nonnegative().exactOptional(),
    error_info: ErrorInfoSchema.exactOptional(),
    ttft: z.number().exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'SpanUpdate' })

export type SpanUpdate = z.infer<typeof SpanUpdateSchema>

export const SpanBatchUpdateSchema = z
  .object({
    ids: z
      .array(z.uuid().meta({ description: 'List of span IDs to update (max 1000)' }))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of span IDs to update (max 1000)' }),
    update: SpanUpdateSchema,
    merge_tags: z
      .boolean()
      .meta({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to batch update multiple spans' })
  .meta({ ref: 'SpanBatchUpdate' })

export type SpanBatchUpdate = z.infer<typeof SpanBatchUpdateSchema>

export const SpanWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    trace_id: z.uuid().exactOptional(),
    parent_span_id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringWriteSchema.exactOptional(),
    output: JsonListStringWriteSchema.exactOptional(),
    metadata: JsonListStringWriteSchema.exactOptional(),
    model: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    usage: z.record(z.string(), z.int32()).exactOptional(),
    error_info: ErrorInfoWriteSchema.exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    total_estimated_cost: z.number().nonnegative().exactOptional(),
    total_estimated_cost_version: z.string().exactOptional(),
    ttft: z.number().meta({ description: 'Time to first token in milliseconds' }).exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'Span_Write' })

export type SpanWrite = z.infer<typeof SpanWriteSchema>

export const SpanBatchSchema = z
  .object({ spans: z.array(SpanSchema).min(1).max(1000) })
  .meta({ ref: 'SpanBatch' })

export type SpanBatch = z.infer<typeof SpanBatchSchema>

export const SpanBatchWriteSchema = z
  .object({ spans: z.array(SpanWriteSchema).min(1).max(1000) })
  .meta({ ref: 'SpanBatch_Write' })

export type SpanBatchWrite = z.infer<typeof SpanBatchWriteSchema>

export const DeleteFeedbackScoreSchema = z
  .object({
    name: z.string().min(1),
    author: z.string().exactOptional(),
    source_queue_id: z.uuid().exactOptional(),
  })
  .meta({ ref: 'DeleteFeedbackScore' })

export type DeleteFeedbackScore = z.infer<typeof DeleteFeedbackScoreSchema>

export const ValueEntryPublicSchema = z
  .object({
    value: z.number().exactOptional(),
    reason: z.string().exactOptional(),
    category_name: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    span_type: z.string().exactOptional(),
    span_id: z.string().exactOptional(),
    source_queue_id: z.string().exactOptional(),
    author: z.string().exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'ValueEntry_Public' })

export type ValueEntryPublic = z.infer<typeof ValueEntryPublicSchema>

export const FeedbackScorePublicSchema = z
  .object({
    name: z.string().min(1),
    category_name: z.string().exactOptional(),
    value: z.number().min(-1000000000).max(1000000000),
    reason: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']),
    source_queue_id: z.uuid().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    value_by_author: z
      .record(z.string(), ValueEntryPublicSchema)
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: 'Aggregated feedback scores from all spans in this trace, averaged by score name',
    readOnly: true,
  })
  .meta({ ref: 'FeedbackScore_Public' })

export type FeedbackScorePublic = z.infer<typeof FeedbackScorePublicSchema>

export const SpanPublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    project_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    trace_id: z.uuid().exactOptional(),
    parent_span_id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringPublicSchema.exactOptional(),
    output: JsonListStringPublicSchema.exactOptional(),
    metadata: JsonListStringPublicSchema.exactOptional(),
    model: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    usage: z.record(z.string(), z.int32()).exactOptional(),
    error_info: ErrorInfoPublicSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    feedback_scores: z.array(FeedbackScorePublicSchema).meta({ readOnly: true }).exactOptional(),
    comments: z.array(CommentPublicSchema).meta({ readOnly: true }).exactOptional(),
    total_estimated_cost: z.number().nonnegative().exactOptional(),
    total_estimated_cost_version: z.string().exactOptional(),
    duration: z
      .number()
      .meta({
        description:
          'Duration in milliseconds as a decimal number to support sub-millisecond precision',
        readOnly: true,
      })
      .exactOptional(),
    ttft: z.number().meta({ description: 'Time to first token in milliseconds' }).exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'Span_Public' })

export type SpanPublic = z.infer<typeof SpanPublicSchema>

export const SpanPagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(SpanPublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'SpanPage_Public' })

export type SpanPagePublic = z.infer<typeof SpanPagePublicSchema>

export const FeedbackScoreBatchItemSchema = z
  .object({
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    project_id: z.uuid().exactOptional(),
    name: z.string().min(1),
    category_name: z.string().exactOptional(),
    value: z.number().min(-1000000000).max(1000000000),
    reason: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']),
    author: z.string().exactOptional(),
    source_queue_id: z.uuid().exactOptional(),
    id: z.uuid(),
  })
  .meta({ ref: 'FeedbackScoreBatchItem' })

export type FeedbackScoreBatchItem = z.infer<typeof FeedbackScoreBatchItemSchema>

export const FeedbackScoreBatchSchema = z
  .object({ scores: z.array(FeedbackScoreBatchItemSchema).min(1).max(1000) })
  .meta({ ref: 'FeedbackScoreBatch' })

export type FeedbackScoreBatch = z.infer<typeof FeedbackScoreBatchSchema>

export const SpanSearchStreamRequestPublicSchema = z
  .object({
    trace_id: z.uuid().exactOptional(),
    project_name: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
    filters: z.array(SpanFilterPublicSchema).exactOptional(),
    limit: z
      .int32()
      .min(1)
      .max(2000)
      .default(500)
      .meta({ description: 'Max number of spans to be streamed' })
      .exactOptional(),
    last_retrieved_id: z.uuid().exactOptional(),
    truncate: z
      .boolean()
      .default(true)
      .meta({ description: 'Truncate image included in either input, output or metadata' })
      .exactOptional(),
    exclude: z
      .array(
        z
          .enum([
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
          ])
          .meta({ description: 'Fields to exclude from the response' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Fields to exclude from the response' })
      .exactOptional(),
    from_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Filter spans created from this time (ISO-8601 format).' })
      .exactOptional(),
    to_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'SpanSearchStreamRequest_Public' })

export type SpanSearchStreamRequestPublic = z.infer<typeof SpanSearchStreamRequestPublicSchema>

export const ExistenceResponseSchema = z
  .object({
    exists: z
      .boolean()
      .meta({
        description: 'Whether the project has at least one matching entity for the given scope',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExistenceResponse' })

export type ExistenceResponse = z.infer<typeof ExistenceResponseSchema>

export const AttemptSchema = z
  .object({
    status: z
      .enum(['running', 'failed'])
      .meta({
        description: 'running: the run started and has not ended. failed: it ended without saving',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "collecting only: the project's newest run when it is running or failed; omitted when it saved or there is none. The runbook's 'Reading topics' section tells the collecting cases apart",
  })
  .meta({ ref: 'Attempt' })

export type Attempt = z.infer<typeof AttemptSchema>

export const DayCountSchema = z
  .object({
    day: z.iso.date().meta({ description: 'A UTC date' }).exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Traces created on the day' })
      .exactOptional(),
  })
  .meta({ description: 'One entry per day of the window, oldest first, today last' })
  .meta({ ref: 'DayCount' })

export type DayCount = z.infer<typeof DayCountSchema>

export const OtherStatsSchema = z
  .object({
    series: z
      .array(DayCountSchema)
      .meta({ description: 'One entry per day of the window, oldest first, today last' })
      .exactOptional(),
  })
  .meta({
    description:
      "ready only: the traces per day with no topic, or with a topic that is no longer live. Add it to the topics' series for the project's total per day",
  })
  .meta({ ref: 'OtherStats' })

export type OtherStats = z.infer<typeof OtherStatsSchema>

export const TopicStatsSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'The topic id, the value the traces filter uses' })
      .exactOptional(),
    name: z.string().meta({ description: "The topic's name" }).exactOptional(),
    definition: z
      .string()
      .meta({ description: "What the topic's traces are about" })
      .exactOptional(),
    born: z.iso
      .date()
      .meta({
        description:
          "The UTC date the topic was made: for a discovery run's topics, the day the run started",
      })
      .exactOptional(),
    is_new: z
      .boolean()
      .meta({ description: "Born after the project's discovery run, in the last 7 days" })
      .exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Traces of the topic in the window' })
      .exactOptional(),
    share: z
      .number()
      .meta({ description: 'count / total_traces, from 0 to 1, not rounded' })
      .exactOptional(),
    rank: z
      .int32()
      .meta({
        description: '1-based: topics by count, most first, then the earlier born, then the id',
      })
      .exactOptional(),
    series: z
      .array(DayCountSchema)
      .meta({ description: 'One entry per day of the window, oldest first, today last' })
      .exactOptional(),
  })
  .meta({ description: 'The live topics in rank order; empty unless ready' })
  .meta({ ref: 'TopicStats' })

export type TopicStats = z.infer<typeof TopicStatsSchema>

export const ProjectTopicsSchema = z
  .object({
    status: z
      .enum(['disabled', 'collecting', 'ready', 'too_large'])
      .meta({
        description:
          'disabled: the workspace is not opted in to topics. collecting: the project has no topics yet. ready: topics with counts. too_large: the project has too many traces in the window to count; a retry answers the same',
      })
      .exactOptional(),
    today: z.iso
      .date()
      .meta({ description: "The UTC date of the request, the window's last day" })
      .exactOptional(),
    window_from: z.iso
      .date()
      .meta({ description: "The window's first UTC day, inclusive" })
      .exactOptional(),
    last_run_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "When the project's last saved run (a discovery run or a nightly update) finished; omitted before the first one",
      })
      .exactOptional(),
    attempt: AttemptSchema.exactOptional(),
    vectors_in_window: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'collecting only: traces with a vector in the window' })
      .exactOptional(),
    min_vectors: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'collecting only: traces with a vector the discovery run needs' })
      .exactOptional(),
    total_traces: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ready only: traces with a topic in the window, Other included' })
      .exactOptional(),
    labelled_from: z.iso
      .date()
      .meta({
        description:
          'ready only: the first day in the window with a labelled trace; earlier days are 0 because nothing was labelled. Omitted when the window has none',
      })
      .exactOptional(),
    topics: z
      .array(TopicStatsSchema)
      .meta({ description: 'The live topics in rank order; empty unless ready' })
      .exactOptional(),
    other: OtherStatsSchema.exactOptional(),
  })
  .meta({ ref: 'ProjectTopics' })

export type ProjectTopics = z.infer<typeof ProjectTopicsSchema>

export const TraceUpdateSchema = z
  .object({
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null and project_id not specified, Default Project is assumed' })
      .exactOptional(),
    project_id: z
      .uuid()
      .meta({ description: 'If null and project_name not specified, Default Project is assumed' })
      .exactOptional(),
    name: z.string().exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringSchema.exactOptional(),
    output: JsonListStringSchema.exactOptional(),
    metadata: JsonListStringSchema.exactOptional(),
    tags: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags' })
      .exactOptional(),
    tags_to_add: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags to add' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags to add' })
      .exactOptional(),
    tags_to_remove: z
      .array(z.string().min(0).max(100).meta({ description: 'Tags to remove' }))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Tags to remove' })
      .exactOptional(),
    error_info: ErrorInfoSchema.exactOptional(),
    thread_id: z.string().exactOptional(),
    ttft: z.number().exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'TraceUpdate' })

export type TraceUpdate = z.infer<typeof TraceUpdateSchema>

export const TraceBatchUpdateSchema = z
  .object({
    ids: z
      .array(z.uuid().meta({ description: 'List of trace IDs to update (max 1000)' }))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of trace IDs to update (max 1000)' }),
    update: TraceUpdateSchema,
    merge_tags: z
      .boolean()
      .meta({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to batch update multiple traces' })
  .meta({ ref: 'TraceBatchUpdate' })

export type TraceBatchUpdate = z.infer<typeof TraceBatchUpdateSchema>

export const TraceThreadUpdateSchema = z
  .object({
    tags: z
      .array(z.string().min(0).max(100))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    tags_to_add: z
      .array(z.string().min(0).max(100))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    tags_to_remove: z
      .array(z.string().min(0).max(100))
      .min(0)
      .max(50)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'TraceThreadUpdate' })

export type TraceThreadUpdate = z.infer<typeof TraceThreadUpdateSchema>

export const TraceThreadBatchUpdateSchema = z
  .object({
    ids: z
      .array(z.uuid().meta({ description: 'List of thread model IDs to update (max 1000)' }))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of thread model IDs to update (max 1000)' }),
    update: TraceThreadUpdateSchema,
    merge_tags: z
      .boolean()
      .meta({
        description:
          'If true, merge tags with existing tags instead of replacing them. Default: false',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to batch update multiple trace threads' })
  .meta({ ref: 'TraceThreadBatchUpdate' })

export type TraceThreadBatchUpdate = z.infer<typeof TraceThreadBatchUpdateSchema>

export const TraceThreadBatchIdentifierSchema = z
  .object({
    project_name: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    thread_id: z.string().exactOptional(),
    thread_ids: z
      .array(z.string().min(1))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'TraceThreadBatchIdentifier' })

export type TraceThreadBatchIdentifier = z.infer<typeof TraceThreadBatchIdentifierSchema>

export const TraceWriteSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    name: z.string().exactOptional(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringWriteSchema.exactOptional(),
    output: JsonListStringWriteSchema.exactOptional(),
    metadata: JsonListStringWriteSchema.exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    error_info: ErrorInfoWriteSchema.exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    ttft: z.number().meta({ description: 'Time to first token in milliseconds' }).exactOptional(),
    thread_id: z.string().exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'Trace_Write' })

export type TraceWrite = z.infer<typeof TraceWriteSchema>

export const TraceBatchSchema = z
  .object({ traces: z.array(TraceSchema).min(1).max(1000) })
  .meta({ ref: 'TraceBatch' })

export type TraceBatch = z.infer<typeof TraceBatchSchema>

export const TraceBatchWriteSchema = z
  .object({ traces: z.array(TraceWriteSchema).min(1).max(1000) })
  .meta({ ref: 'TraceBatch_Write' })

export type TraceBatchWrite = z.infer<typeof TraceBatchWriteSchema>

export const DeleteThreadFeedbackScoresSchema = z
  .object({
    project_name: z.string().min(1),
    thread_id: z.string().min(1),
    names: z
      .array(z.string().min(1))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length),
    author: z.string().exactOptional(),
    source_queue_id: z.uuid().exactOptional(),
  })
  .meta({ ref: 'DeleteThreadFeedbackScores' })

export type DeleteThreadFeedbackScores = z.infer<typeof DeleteThreadFeedbackScoresSchema>

export const DeleteTraceThreadsSchema = z
  .object({
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, project_id must be provided' })
      .exactOptional(),
    project_id: z
      .uuid()
      .meta({ description: 'If null, project_name must be provided' })
      .exactOptional(),
    thread_ids: z.array(z.string().min(1)).min(1).max(1000),
  })
  .meta({ ref: 'DeleteTraceThreads' })

export type DeleteTraceThreads = z.infer<typeof DeleteTraceThreadsSchema>

export const BatchDeleteByProjectSchema = z
  .object({
    ids: z
      .array(z.uuid().meta({ description: 'Ids of the traces to delete' }))
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Ids of the traces to delete' }),
    project_id: z
      .uuid()
      .meta({
        description:
          "Optional. Scopes the deletion to this project. When omitted, each trace's owning project is resolved automatically and the trace is deleted under its full key, so a trace can be deleted without knowing its project.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'BatchDeleteByProject' })

export type BatchDeleteByProject = z.infer<typeof BatchDeleteByProjectSchema>

export const AnnotationQueueReferencePublicSchema = z
  .object({
    id: z.uuid().meta({ description: 'Annotation queue ID' }),
    name: z.string().meta({ description: 'Annotation queue name' }),
  })
  .meta({ description: 'Annotation queue reference with ID and name', readOnly: true })
  .meta({ ref: 'AnnotationQueueReference_Public' })

export type AnnotationQueueReferencePublic = z.infer<typeof AnnotationQueueReferencePublicSchema>

export const CheckPublicSchema = z
  .object({
    name: z
      .enum(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER'])
      .exactOptional(),
    result: z.enum(['passed', 'failed']).exactOptional(),
  })
  .meta({ ref: 'Check_Public' })

export type CheckPublic = z.infer<typeof CheckPublicSchema>

export const ExperimentItemReferencePublicSchema = z
  .object({
    id: z.uuid().meta({ description: 'Experiment ID' }),
    name: z.string().meta({ description: 'Experiment name' }),
    dataset_id: z.uuid().meta({ description: 'Dataset ID' }),
    dataset_item_id: z.uuid().meta({ description: 'Dataset Item ID' }),
  })
  .meta({
    description: 'Experiment reference with ID, name, dataset ID, and dataset item ID',
    readOnly: true,
  })
  .meta({ ref: 'ExperimentItemReference_Public' })

export type ExperimentItemReferencePublic = z.infer<typeof ExperimentItemReferencePublicSchema>

export const GuardrailsValidationPublicSchema = z
  .object({ span_id: z.uuid().exactOptional(), checks: z.array(CheckPublicSchema).exactOptional() })
  .meta({ readOnly: true })
  .meta({ ref: 'GuardrailsValidation_Public' })

export type GuardrailsValidationPublic = z.infer<typeof GuardrailsValidationPublicSchema>

export const TracePublicSchema = z
  .object({
    id: z.uuid().exactOptional(),
    project_id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    input: JsonListStringPublicSchema.exactOptional(),
    output: JsonListStringPublicSchema.exactOptional(),
    metadata: JsonListStringPublicSchema.exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    error_info: ErrorInfoPublicSchema.exactOptional(),
    usage: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ readOnly: true }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().meta({ readOnly: true }).exactOptional(),
    last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
    feedback_scores: z.array(FeedbackScorePublicSchema).meta({ readOnly: true }).exactOptional(),
    span_feedback_scores: z
      .array(FeedbackScorePublicSchema)
      .meta({
        description:
          'Aggregated feedback scores from all spans in this trace, averaged by score name',
        readOnly: true,
      })
      .exactOptional(),
    comments: z.array(CommentPublicSchema).meta({ readOnly: true }).exactOptional(),
    guardrails_validations: z
      .array(GuardrailsValidationPublicSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    total_estimated_cost: z.number().meta({ readOnly: true }).exactOptional(),
    span_count: z.int32().meta({ readOnly: true }).exactOptional(),
    duration: z
      .number()
      .meta({
        description:
          'Duration in milliseconds as a decimal number to support sub-millisecond precision',
        readOnly: true,
      })
      .exactOptional(),
    ttft: z.number().meta({ description: 'Time to first token in milliseconds' }).exactOptional(),
    thread_id: z.string().exactOptional(),
    visibility_mode: z.enum(['default', 'hidden']).meta({ readOnly: true }).exactOptional(),
    llm_span_count: z.int32().meta({ readOnly: true }).exactOptional(),
    has_tool_spans: z.boolean().meta({ readOnly: true }).exactOptional(),
    providers: z
      .array(
        z
          .string()
          .meta({
            description:
              'List of unique provider names from all spans in this trace, sorted alphabetically',
            readOnly: true,
          }),
      )
      .meta({
        description:
          'List of unique provider names from all spans in this trace, sorted alphabetically',
        readOnly: true,
      })
      .exactOptional(),
    experiment: ExperimentItemReferencePublicSchema.exactOptional(),
    annotation_queues: z
      .array(AnnotationQueueReferencePublicSchema)
      .meta({ description: 'Annotation queues this trace is currently an item of', readOnly: true })
      .exactOptional(),
    source: z
      .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
      .exactOptional(),
    environment: z.string().min(0).max(150).exactOptional(),
  })
  .meta({ ref: 'Trace_Public' })

export type TracePublic = z.infer<typeof TracePublicSchema>

export const TraceThreadSchema = z
  .object({
    id: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    thread_model_id: z.uuid().exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    duration: z.number().exactOptional(),
    first_message: JsonListStringSchema.exactOptional(),
    last_message: JsonListStringSchema.exactOptional(),
    feedback_scores: z.array(FeedbackScoreSchema).exactOptional(),
    status: z.enum(['active', 'inactive']).exactOptional(),
    number_of_messages: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total_estimated_cost: z.number().exactOptional(),
    usage: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    comments: z.array(CommentSchema).exactOptional(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    annotation_queues: z
      .array(AnnotationQueueReferenceSchema)
      .meta({
        description: 'Annotation queues this thread is currently an item of',
        readOnly: true,
      })
      .exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_updated_by: z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    environment: z.string().exactOptional(),
  })
  .meta({ ref: 'TraceThread' })

export type TraceThread = z.infer<typeof TraceThreadSchema>

export const TraceThreadIdentifierSchema = z
  .object({
    project_name: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    thread_id: z.string().min(1),
    truncate: z.boolean().exactOptional(),
  })
  .meta({ ref: 'TraceThreadIdentifier' })

export type TraceThreadIdentifier = z.infer<typeof TraceThreadIdentifierSchema>

export const TraceThreadPageSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(TraceThreadSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'TraceThreadPage' })

export type TraceThreadPage = z.infer<typeof TraceThreadPageSchema>

export const TracePagePublicSchema = z
  .object({
    page: z.int32().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content: z.array(TracePublicSchema).exactOptional(),
    sortableBy: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'TracePage_Public' })

export type TracePagePublic = z.infer<typeof TracePagePublicSchema>

export const FeedbackScoreBatchItemThreadSchema = z
  .object({
    project_name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .meta({ description: 'If null, the default project is used' })
      .exactOptional(),
    project_id: z.uuid().exactOptional(),
    name: z.string().min(1),
    category_name: z.string().exactOptional(),
    value: z.number().min(-1000000000).max(1000000000),
    reason: z.string().exactOptional(),
    source: z.enum(['ui', 'sdk', 'online_scoring']),
    author: z.string().exactOptional(),
    source_queue_id: z.uuid().exactOptional(),
    thread_id: z.string().min(1),
  })
  .meta({ ref: 'FeedbackScoreBatchItemThread' })

export type FeedbackScoreBatchItemThread = z.infer<typeof FeedbackScoreBatchItemThreadSchema>

export const FeedbackScoreBatchThreadSchema = z
  .object({ scores: z.array(FeedbackScoreBatchItemThreadSchema).min(1).max(1000) })
  .meta({ ref: 'FeedbackScoreBatchThread' })

export type FeedbackScoreBatchThread = z.infer<typeof FeedbackScoreBatchThreadSchema>

export const TraceThreadSearchStreamRequestSchema = z
  .object({
    project_name: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    filters: z.array(TraceThreadFilterSchema).exactOptional(),
    last_retrieved_thread_model_id: z.uuid().exactOptional(),
    limit: z
      .int32()
      .min(1)
      .max(2000)
      .default(500)
      .meta({ description: 'Max number of trace thread to be streamed' })
      .exactOptional(),
    truncate: z
      .boolean()
      .default(true)
      .meta({ description: 'Truncate input, output and metadata to slim payloads' })
      .exactOptional(),
    strip_attachments: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
      })
      .exactOptional(),
    from_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Filter trace threads created from this time (ISO-8601 format).' })
      .exactOptional(),
    to_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'TraceThreadSearchStreamRequest' })

export type TraceThreadSearchStreamRequest = z.infer<typeof TraceThreadSearchStreamRequestSchema>

export const TraceSearchStreamRequestPublicSchema = z
  .object({
    project_name: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    filters: z.array(TraceFilterPublicSchema).exactOptional(),
    last_retrieved_id: z.uuid().exactOptional(),
    limit: z
      .int32()
      .min(1)
      .max(2000)
      .default(500)
      .meta({ description: 'Max number of traces to be streamed' })
      .exactOptional(),
    truncate: z
      .boolean()
      .default(true)
      .meta({ description: 'Truncate input, output and metadata to slim payloads' })
      .exactOptional(),
    strip_attachments: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
      })
      .exactOptional(),
    exclude: z
      .array(
        z
          .enum([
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
          ])
          .meta({ description: 'Fields to exclude from the response' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Fields to exclude from the response' })
      .exactOptional(),
    from_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Filter traces created from this time (ISO-8601 format).' })
      .exactOptional(),
    to_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'TraceSearchStreamRequest_Public' })

export type TraceSearchStreamRequestPublic = z.infer<typeof TraceSearchStreamRequestPublicSchema>

export const ViewInputSchema = z
  .object({
    kind: z.literal('query').meta({ description: 'Source type' }),
    query_id: z.string().min(0).max(150).meta({ description: 'The saved query to run' }),
    columns: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              'The columns the author saw when it ran the query, name to type. Informational',
          }),
      )
      .meta({
        description:
          'The columns the author saw when it ran the query, name to type. Informational',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A data source of a view; the host resolves it and passes the result under the input name',
  })
  .meta({ ref: 'ViewInput' })

export type ViewInput = z.infer<typeof ViewInputSchema>

export const ViewVersionSchema = z
  .object({
    view_id: z.uuid().exactOptional(),
    version: z.int32().exactOptional(),
    author: z.enum(['user', 'ollie', 'agent']).exactOptional(),
    summary: z.string().exactOptional(),
    type: z.literal('html').exactOptional(),
    engine_version: z
      .int32()
      .meta({ description: 'HTML contract version the view was written against' })
      .exactOptional(),
    inputs: z.record(z.string(), ViewInputSchema).exactOptional(),
    libraries: z
      .array(
        z
          .string()
          .meta({
            description: 'Libraries the host loads before the view runs; omitted when it uses none',
          }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Libraries the host loads before the view runs; omitted when it uses none',
      })
      .exactOptional(),
    html: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().exactOptional(),
  })
  .meta({ description: 'An immutable version of a view' })
  .meta({ ref: 'ViewVersion' })

export type ViewVersion = z.infer<typeof ViewVersionSchema>

export const ViewSchema = z
  .object({
    id: z.uuid().exactOptional(),
    area: z.literal('widget').exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    current_version: z.int32().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().exactOptional(),
    last_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_updated_by: z.string().exactOptional(),
    version: ViewVersionSchema.exactOptional(),
  })
  .meta({ description: 'A generated view and the version that renders' })
  .meta({ ref: 'View' })

export type View = z.infer<typeof ViewSchema>

export const ViewCreateSchema = z
  .object({
    area: z
      .literal('widget')
      .meta({ description: 'The content area the view is written for; fixed after creation' }),
    name: z.string().min(0).max(150),
    description: z.string().min(0).max(1000).exactOptional(),
    summary: z
      .string()
      .min(0)
      .max(500)
      .meta({ description: 'What the first version shows, one line' })
      .exactOptional(),
    author: z
      .enum(['user', 'ollie', 'agent'])
      .meta({
        description: 'Who produced the version: user (default), ollie or agent. Informational only',
      })
      .exactOptional(),
    type: z.literal('html').meta({ description: 'View type' }),
    engine_version: z
      .int32()
      .min(1)
      .meta({ description: 'HTML contract version the view was written against' }),
    libraries: z
      .array(
        z
          .string()
          .regex(/^[a-z][a-z0-9-]*$/)
          .min(0)
          .max(50)
          .meta({
            description: 'Libraries the host loads before the view runs; none when omitted',
          }),
      )
      .min(0)
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Libraries the host loads before the view runs; none when omitted' })
      .exactOptional(),
    inputs: z
      .record(z.string(), ViewInputSchema)
      .meta({
        description:
          'Input name to data source, one or several; the view receives one data object with a key per input',
      }),
    html: z
      .string()
      .min(0)
      .max(1000000)
      .meta({ description: 'The view: HTML, CSS and script rendered in a sandboxed iframe' }),
  })
  .meta({ ref: 'ViewCreate' })

export type ViewCreate = z.infer<typeof ViewCreateSchema>

export const ViewVersionCreateSchema = z
  .object({
    summary: z
      .string()
      .min(0)
      .max(500)
      .meta({ description: 'What changed, one line' })
      .exactOptional(),
    author: z
      .enum(['user', 'ollie', 'agent'])
      .meta({
        description: 'Who produced the version: user (default), ollie or agent. Informational only',
      })
      .exactOptional(),
    type: z.literal('html').meta({ description: 'View type' }),
    engine_version: z
      .int32()
      .min(1)
      .meta({ description: 'HTML contract version the view was written against' }),
    libraries: z
      .array(
        z
          .string()
          .regex(/^[a-z][a-z0-9-]*$/)
          .min(0)
          .max(50)
          .meta({
            description: 'Libraries the host loads before the view runs; none when omitted',
          }),
      )
      .min(0)
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Libraries the host loads before the view runs; none when omitted' })
      .exactOptional(),
    inputs: z
      .record(z.string(), ViewInputSchema)
      .meta({
        description:
          'Input name to data source, one or several; the view receives one data object with a key per input',
      }),
    html: z
      .string()
      .min(0)
      .max(1000000)
      .meta({ description: 'The view: HTML, CSS and script rendered in a sandboxed iframe' }),
  })
  .meta({ ref: 'ViewVersionCreate' })

export type ViewVersionCreate = z.infer<typeof ViewVersionCreateSchema>

export const ViewVersionSummarySchema = z
  .object({
    version: z.int32().exactOptional(),
    author: z.enum(['user', 'ollie', 'agent']).exactOptional(),
    summary: z
      .string()
      .meta({ description: 'Change summary; omitted when the author gave none' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().exactOptional(),
  })
  .meta({ description: 'A version of a view without its HTML' })
  .meta({ ref: 'ViewVersionSummary' })

export type ViewVersionSummary = z.infer<typeof ViewVersionSummarySchema>

export const ViewVersionPageSchema = z
  .object({
    content: z.array(ViewVersionSummarySchema).exactOptional(),
    page: z.int32().exactOptional(),
    size: z.int32().meta({ description: 'Number of versions in this page' }).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: "A page of a view's versions, newest first" })
  .meta({ ref: 'ViewVersionPage' })

export type ViewVersionPage = z.infer<typeof ViewVersionPageSchema>

export const ViewCurrentVersionSchema = z
  .object({
    version: z
      .int32()
      .min(1)
      .meta({ description: 'An existing version number of the view, starting at 1' }),
  })
  .meta({ description: 'The version to make current' })
  .meta({ ref: 'ViewCurrentVersion' })

export type ViewCurrentVersion = z.infer<typeof ViewCurrentVersionSchema>

export const ViewUpdateSchema = z
  .object({
    name: z
      .string()
      .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
      .min(0)
      .max(150)
      .exactOptional(),
    description: z
      .string()
      .min(0)
      .max(1000)
      .meta({ description: 'Omit to keep the description; an empty or blank string clears it' })
      .exactOptional(),
  })
  .meta({ ref: 'ViewUpdate' })

export type ViewUpdate = z.infer<typeof ViewUpdateSchema>

export const WelcomeWizardTrackingSchema = z
  .object({
    completed: z
      .boolean()
      .meta({ description: 'Whether the welcome wizard has been completed' })
      .exactOptional(),
  })
  .meta({ ref: 'WelcomeWizardTracking' })

export type WelcomeWizardTracking = z.infer<typeof WelcomeWizardTrackingSchema>

export const WelcomeWizardSubmissionSchema = z
  .object({
    role: z.string().min(0).max(100).meta({ description: 'Optional user role' }).exactOptional(),
    integrations: z
      .array(z.string().meta({ description: 'List of integrations the user selected' }))
      .meta({ description: 'List of integrations the user selected' })
      .exactOptional(),
    email: z.email().min(0).max(255).meta({ description: 'Optional user email' }).exactOptional(),
    join_beta_program: z
      .boolean()
      .meta({ description: 'Whether user wants to join beta programs' })
      .exactOptional(),
  })
  .meta({ ref: 'WelcomeWizardSubmission' })

export type WelcomeWizardSubmission = z.infer<typeof WelcomeWizardSubmissionSchema>

export const PermissionSchema = z
  .object({
    permissionName: z.string().exactOptional(),
    permissionValue: z.string().exactOptional(),
  })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const WorkspaceUserPermissionsSchema = z
  .object({
    userName: z.string().exactOptional(),
    workspaceName: z.string().exactOptional(),
    permissions: z.array(PermissionSchema).exactOptional(),
  })
  .meta({ ref: 'WorkspaceUserPermissions' })

export type WorkspaceUserPermissions = z.infer<typeof WorkspaceUserPermissionsSchema>

export const WorkspaceMetricsSummaryRequestSchema = z
  .object({
    project_ids: z
      .array(z.uuid())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    interval_start: z.iso.datetime({ offset: true }),
    interval_end: z.iso.datetime({ offset: true }),
    start_before_end: z.boolean().exactOptional(),
  })
  .meta({ ref: 'WorkspaceMetricsSummaryRequest' })

export type WorkspaceMetricsSummaryRequest = z.infer<typeof WorkspaceMetricsSummaryRequestSchema>

export const DataPointDoubleSchema = z
  .object({ time: z.iso.datetime({ offset: true }), value: z.number().exactOptional() })
  .meta({ ref: 'DataPointDouble' })

export type DataPointDouble = z.infer<typeof DataPointDoubleSchema>

export const WorkspaceMetricResponseSchema = z
  .object({ results: z.array(ResultSchema).exactOptional() })
  .meta({ ref: 'WorkspaceMetricResponse' })

export type WorkspaceMetricResponse = z.infer<typeof WorkspaceMetricResponseSchema>

export const WorkspaceMetricRequestSchema = z
  .object({
    project_ids: z
      .array(z.uuid())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    interval_start: z.iso.datetime({ offset: true }),
    interval_end: z.iso.datetime({ offset: true }),
    start_before_end: z.boolean().exactOptional(),
  })
  .meta({ ref: 'WorkspaceMetricRequest' })

export type WorkspaceMetricRequest = z.infer<typeof WorkspaceMetricRequestSchema>

export const WorkspaceConfigurationSchema = z
  .object({
    timeout_to_mark_thread_as_inactive: z
      .string()
      .meta({
        description:
          'Duration in ISO-8601 format (e.g., PT30M for 30 minutes, PT2H for 2 hours, P1D for 1 day). Minimum precision supported is seconds, please use a duration with seconds precision or higher. Also, the max duration allowed is 7 days.',
      })
      .exactOptional(),
    truncation_on_tables: z
      .boolean()
      .meta({
        description:
          'Enable or disable data truncation in table views. When disabled, the frontend will limit pagination to prevent performance issues. Default: true (truncation enabled).',
        examples: [true],
      })
      .exactOptional(),
    color_map: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
          }),
      )
      .meta({
        description:
          'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'WorkspaceConfiguration' })

export type WorkspaceConfiguration = z.infer<typeof WorkspaceConfigurationSchema>

export const BreakdownConfigSchema = z
  .object({
    field: z
      .enum([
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
      ])
      .meta({
        description:
          'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
      })
      .exactOptional(),
    metadata_key: z.string().exactOptional(),
    sub_metric: z.string().exactOptional(),
  })
  .meta({ ref: 'BreakdownConfig' })

export type BreakdownConfig = z.infer<typeof BreakdownConfigSchema>

export const WorkspaceSpanMetricRequestSchema = z
  .object({
    project_ids: z
      .array(z.uuid())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    metric_type: z
      .enum([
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
      ])
      .exactOptional(),
    interval: z.enum(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL']).exactOptional(),
    breakdown: BreakdownConfigSchema.exactOptional(),
    filters: z.array(SpanFilterSchema).exactOptional(),
    interval_start: z.iso.datetime({ offset: true }),
    interval_end: z.iso.datetime({ offset: true }).exactOptional(),
    start_before_end: z.boolean().exactOptional(),
  })
  .meta({ ref: 'WorkspaceSpanMetricRequest' })

export type WorkspaceSpanMetricRequest = z.infer<typeof WorkspaceSpanMetricRequestSchema>

export const WorkspaceTokenUsageNamesRequestSchema = z
  .object({
    project_ids: z
      .array(z.uuid())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'WorkspaceTokenUsageNamesRequest' })

export type WorkspaceTokenUsageNamesRequest = z.infer<typeof WorkspaceTokenUsageNamesRequestSchema>

export const WorkspaceMetricsSummaryResponseSchema = z
  .object({ results: z.array(ResultSchema).exactOptional() })
  .meta({ ref: 'WorkspaceMetricsSummaryResponse' })

export type WorkspaceMetricsSummaryResponse = z.infer<typeof WorkspaceMetricsSummaryResponseSchema>
