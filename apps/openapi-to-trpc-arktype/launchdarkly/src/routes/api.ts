import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AIConfigSchema,
  AIConfigTargetingSchema,
  AIConfigVariationPostSchema,
  AIConfigVariationSchema,
  AIConfigVariationsResponseSchema,
  AIConfigsSchema,
  AIToolSchema,
  AIToolsSchema,
  AccessTokenPostSchema,
  AdaptiveTriggerResourceKindSchema,
  AdaptiveTriggerSchema,
  AdaptiveTriggerTaskSchema,
  AdaptiveTriggersSchema,
  AgentGraphEdgePostSchema,
  AgentGraphEdgeSchema,
  AgentGraphSchema,
  AgentGraphsSchema,
  AgentOptimizationAcceptanceStatementSchema,
  AgentOptimizationJudgeSchema,
  AgentOptimizationResultActivitySchema,
  AgentOptimizationResultSchema,
  AgentOptimizationResultStatusSchema,
  AgentOptimizationResultsSchema,
  AgentOptimizationRunsSchema,
  AgentOptimizationSchema,
  AgentOptimizationsSchema,
  AgentSkillReferencesSchema,
  AgentSkillSchema,
  AgentSkillsSchema,
  AnalysisConfigInputSchema,
  AnnouncementJSONPatchSchema,
  AnnouncementResponseSchema,
  ApplicationCollectionRepSchema,
  ApplicationRepSchema,
  ApplicationVersionRepSchema,
  ApplicationVersionsCollectionRepSchema,
  ApprovalRequestResponseSchema,
  ApprovalRequestSettingsSchema,
  AssignmentDataSourceInputSchema,
  AuditLogEntryListingRepCollectionSchema,
  AuditLogEntryRepSchema,
  BigSegmentStoreIntegrationCollectionSchema,
  BigSegmentStoreIntegrationSchema,
  BigSegmentTargetSchema,
  BooleanFlagDefaultsSchema,
  BranchCollectionRepSchema,
  BranchRepSchema,
  BulkEditMembersRepSchema,
  BulkEditTeamsRepSchema,
  CallerIdentityRepSchema,
  CapabilityConfigPostSchema,
  ClassifierSchema,
  CleanupBehaviorSchema,
  ClientCollectionSchema,
  ClientSchema,
  ClientSideAvailabilityPostSchema,
  ContextAttributeNamesCollectionSchema,
  ContextAttributeValuesCollectionSchema,
  ContextInstanceEvaluationsSchema,
  ContextInstanceSchema,
  ContextInstanceSegmentMembershipsSchema,
  ContextKindsCollectionRepSchema,
  ContextsSchema,
  CountBucketsResultSchema,
  CreateAnnouncementBodySchema,
  CreateApprovalRequestRequestSchema,
  CreateFlagReleasePlanRequestSchema,
  CreateIpAllowlistEntryRequestSchema,
  CreatePhaseInputSchema,
  CreateWorkflowTemplateInputSchema,
  CustomPropertiesSchema,
  CustomRolePostSchema,
  CustomRoleSchema,
  CustomRolesSchema,
  CustomWorkflowOutputSchema,
  CustomWorkflowsListingOutputSchema,
  DataExportProjectRankingRepSchema,
  DataExportSeriesListRepSchema,
  DefaultClientSideAvailabilitySchema,
  DefaultsSchema,
  DenominatorPostSchema,
  DependentFlagsByEnvironmentSchema,
  DeploymentCollectionRepSchema,
  DeploymentRepSchema,
  DestinationSchema,
  DestinationsSchema,
  EnvironmentReleaseAdvancementModeSchema,
  EnvironmentReleaseCollectionSchema,
  EnvironmentReleaseMetricInputSchema,
  EnvironmentReleasePhaseInputSchema,
  EnvironmentReleasePlanProgressiveReleaseSchema,
  EnvironmentReleasePlanSchema,
  EnvironmentReleasePlansSchema,
  EnvironmentReleaseResolutionSchema,
  EnvironmentReleaseSchema,
  EnvironmentSchema,
  EnvironmentsSchema,
  EventFilterSchema,
  ExpandableApprovalRequestResponseSchema,
  ExpandableApprovalRequestsResponseSchema,
  ExperimentCollectionRepSchema,
  ExperimentSchema,
  ExpiringTargetGetResponseSchema,
  ExpiringTargetPatchResponseSchema,
  ExpiringUserTargetGetResponseSchema,
  ExpiringUserTargetPatchResponseSchema,
  ExportSchema,
  ExtinctionCollectionRepSchema,
  ExtinctionListPostSchema,
  FeatureFlagScheduledChangeSchema,
  FeatureFlagScheduledChangesSchema,
  FeatureFlagSchema,
  FeatureFlagStatusAcrossEnvironmentsSchema,
  FeatureFlagStatusesSchema,
  FeatureFlagsSchema,
  FlagConfigApprovalRequestResponseSchema,
  FlagConfigApprovalRequestsResponseSchema,
  FlagCopyConfigEnvironmentSchema,
  FlagDefaultsRepSchema,
  FlagEventCollectionRepSchema,
  FlagFollowersByProjEnvGetRepSchema,
  FlagFollowersGetRepSchema,
  FlagImportIntegrationCollectionSchema,
  FlagImportIntegrationSchema,
  FlagLinkCollectionRepSchema,
  FlagLinkRepSchema,
  FlagPrerequisitePostSchema,
  FlagReleasePlanSchema,
  FlagStatusRepSchema,
  FlagsInputSchema,
  FormVariableConfigSchema,
  GenerateTrustPolicyPostRepSchema,
  GenerateWarehouseDestinationKeyPairPostRepSchema,
  GetAnnouncementsPublic200ResponseSchema,
  HoldoutDetailRepSchema,
  HoldoutRepSchema,
  HoldoutsCollectionRepSchema,
  ImportSchema,
  InsightGroupCollectionSchema,
  InsightGroupSchema,
  InsightScoresSchema,
  InsightsChartSchema,
  InsightsRepositoryCollectionSchema,
  InsightsRepositoryProjectCollectionSchema,
  InsightsRepositoryProjectMappingsSchema,
  InstructionSchema,
  InstructionUserRequestSchema,
  InstructionsSchema,
  IntegrationConfigurationCollectionRepSchema,
  IntegrationConfigurationsRepSchema,
  IntegrationDeliveryConfigurationCollectionSchema,
  IntegrationDeliveryConfigurationResponseSchema,
  IntegrationDeliveryConfigurationSchema,
  IntegrationSchema,
  IntegrationsSchema,
  IpAllowlistEntryResponseSchema,
  IpAllowlistResponseSchema,
  IpListSchema,
  IterationInputSchema,
  IterationRepSchema,
  JSONPatchSchema,
  JudgeConfigurationSchema,
  LayerCollectionRepSchema,
  LayerRepSchema,
  LinkResourceSuccessResponseSchema,
  ListFlagReleasePlansResponseSchema,
  MemberSchema,
  MembersPatchInputSchema,
  MembersSchema,
  MessageSchema,
  MetricCollectionRepSchema,
  MetricDataSourceRefRepSchema,
  MetricEventDefaultRepSchema,
  MetricGroupCollectionRepSchema,
  MetricGroupRepSchema,
  MetricInMetricGroupInputSchema,
  MetricInputSchema,
  MetricRepSchema,
  MetricsByVariationSchema,
  MetricsInputSchema,
  MetricsSchema,
  MigrationSafetyIssueRepSchema,
  MigrationSettingsPostSchema,
  ModelConfigSchema,
  ModelConfigsSchema,
  MultiEnvironmentDependentFlagsSchema,
  NewMemberFormListPostSchema,
  OauthClientPostSchema,
  ObjectIdSchema,
  ObservabilityAlertSourceSchema,
  PatchIpAllowlistConfigRequestSchema,
  PatchSegmentExpiringTargetInstructionSchema,
  PatchSegmentInstructionSchema,
  PermissionGrantInputSchema,
  PhaseStatusSchema,
  PipelineReleaseAudienceConfigInputSchema,
  PipelineReleaseProgressionCollectionSchema,
  PipelineReleaseSchema,
  PostDeploymentEventInputSchema,
  PostInsightGroupParamsSchema,
  ProjectPostSchema,
  ProjectRepSchema,
  ProjectSchema,
  ProjectsSchema,
  PromptSnippetSchema,
  PromptSnippetsSchema,
  PullRequestCollectionRepSchema,
  PutFlagReleasePlanRequestSchema,
  QuickStatsSchema,
  RandomizationSettingsRepSchema,
  RandomizationUnitInputSchema,
  ReferenceRepSchema,
  RelayAutoConfigCollectionRepSchema,
  RelayAutoConfigPostSchema,
  RelayAutoConfigRepSchema,
  ReleaseHealthCheckKindSchema,
  ReleasePipelineCollectionSchema,
  ReleasePipelineSchema,
  RepositoryCollectionRepSchema,
  RepositoryPostSchema,
  RepositoryRepSchema,
  RestrictedModelsResponseSchema,
  RoleAttributeMapSchema,
  RootResponseSchema,
  SdkKeyForPutSdkKeyViewsSchema,
  SdkKeySchema,
  SdkKeysForGetSdkKeysSchema,
  SdkKeysSchema,
  SdkListRepSchema,
  SdkVersionDetailsRepSchema,
  SdkVersionListRepSchema,
  SegmentInstructionSchema,
  SegmentScheduledChangeSchema,
  SegmentScheduledChangesSchema,
  SegmentUserListSchema,
  SeriesListRepFloatSchema,
  SeriesListRepSchema,
  SkillToolRefSchema,
  SnippetReferencesSchema,
  SourceEnvSchema,
  SourceFlagSchema,
  StageInputSchema,
  StatementPostListSchema,
  StatisticCollectionRepSchema,
  StatisticsRootSchema,
  TagsCollectionSchema,
  TeamCustomRolesSchema,
  TeamImportsRepSchema,
  TeamMaintainersSchema,
  TeamSchema,
  TeamsPatchInputSchema,
  TeamsSchema,
  TokenSchema,
  TokensSchema,
  ToolReferencesSchema,
  TreatmentsInputSchema,
  TriggerWorkflowCollectionRepSchema,
  TriggerWorkflowRepSchema,
  UnixMillisSchema,
  UnlinkResourceSuccessResponseSchema,
  UpsertPayloadRepSchema,
  UpsertResponseRepSchema,
  UrlPostSchema,
  UserFlagSettingSchema,
  UserFlagSettingsSchema,
  UserRecordSchema,
  UserSegmentSchema,
  UserSegmentsSchema,
  UsersRepSchema,
  UsersSchema,
  VariationSchema,
  VariationSkillPostSchema,
  VariationToolPostSchema,
  VersionsRepSchema,
  ViewLinkRequestSchema,
  ViewLinkedResourcesSchema,
  ViewSchema,
  ViewsSchema,
  WarehouseDestinationSetupScriptRepSchema,
  WebhookPostSchema,
  WebhookSchema,
  WebhooksSchema,
  WorkflowTemplateOutputSchema,
  WorkflowTemplatesListingOutputRepSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2: t.procedure.output(RootResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AccountRelayAutoConfigs: t.procedure
    .output(RelayAutoConfigCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountRelayAutoConfigs: t.procedure
    .input(RelayAutoConfigPostSchema)
    .output(RelayAutoConfigRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountRelayAutoConfigsId: t.procedure
    .input(type({ id: type('string').describe('The relay auto config id') }))
    .output(RelayAutoConfigRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AccountRelayAutoConfigsId: t.procedure
    .input(type({ id: type('string').describe('The relay auto config id') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AccountRelayAutoConfigsId: t.procedure
    .input(
      type({
        id: type('string').describe('The relay auto config id'),
        patch: JSONPatchSchema.describe('A JSON patch representation of the change to make'),
        'comment?': type('string').describe('Optional comment'),
      }),
    )
    .output(RelayAutoConfigRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountRelayAutoConfigsIdReset: t.procedure
    .input(
      type({
        id: type('string').describe('The Relay Proxy configuration ID'),
        'expiry?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
          ),
      }),
    )
    .output(RelayAutoConfigRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Applications: t.procedure
    .input(
      type({
        'filter?': type('string').describe(
          'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of applications to return. Defaults to 10.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
        ),
      }),
    )
    .output(ApplicationCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApplicationsApplicationKey: t.procedure
    .input(
      type({
        applicationKey: type('string').describe('The application key'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
        ),
      }),
    )
    .output(ApplicationRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApplicationsApplicationKey: t.procedure
    .input(type({ applicationKey: type('string').describe('The application key') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApplicationsApplicationKey: t.procedure
    .input(
      type({
        applicationKey: type('string').describe('The application key'),
        body: JSONPatchSchema,
      }),
    )
    .output(ApplicationRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApplicationsApplicationKeyVersions: t.procedure
    .input(
      type({
        'filter?': type('string').describe(
          'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
        ),
        applicationKey: type('string').describe('The application key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of versions to return. Defaults to 50.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
        ),
      }),
    )
    .output(ApplicationVersionsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApplicationsApplicationKeyVersionsVersionKey: t.procedure
    .input(
      type({
        applicationKey: type('string').describe('The application key'),
        versionKey: type('string').describe('The application version key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApplicationsApplicationKeyVersionsVersionKey: t.procedure
    .input(
      type({
        applicationKey: type('string').describe('The application key'),
        versionKey: type('string').describe('The application version key'),
        body: JSONPatchSchema,
      }),
    )
    .output(ApplicationVersionRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequests: t.procedure
    .input(
      type({
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of approvals to return. Defaults to 20. Maximum limit is 200.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(ExpandableApprovalRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequests: t.procedure
    .input(CreateApprovalRequestRequestSchema)
    .output(ApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequestsId: t.procedure
    .input(
      type({
        id: type('string').describe('The approval request ID'),
        'expand?': type('string').describe(
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
        ),
      }),
    )
    .output(ExpandableApprovalRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApprovalRequestsId: t.procedure
    .input(type({ id: type('string').describe('The approval request ID') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalRequestsId: t.procedure
    .input(
      type({
        id: type('string').describe('The approval ID'),
        'comment?': type('string').describe('Optional comment describing the update'),
        instructions: InstructionsSchema.describe('The instructions to perform when updating'),
      }),
    )
    .output(FlagConfigApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequestsIdApply: t.procedure
    .input(
      type({
        id: type('string').describe('The approval request ID'),
        'comment?': type('string').describe('Optional comment about the approval request'),
      }),
    )
    .output(ApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequestsIdReviews: t.procedure
    .input(
      type({
        id: type('string').describe('The approval request ID'),
        'kind?': type("'approve' | 'comment' | 'decline'").describe(
          'The type of review for this approval request',
        ),
        'comment?': type('string').describe('Optional comment about the approval request'),
      }),
    )
    .output(ApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Auditlog: t.procedure
    .input(
      type({
        'before?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
          ),
        'after?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
          ),
        'q?': type('string').describe(
          'Text to search for. You can search for the full or partial name of the resource.',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          ),
        'spec?': type('string').describe(
          'A resource specifier that lets you filter audit log listings by resource',
        ),
        'member?': type('string').describe(
          'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
        ),
        'token?': type('string').describe(
          'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
        ),
      }),
    )
    .output(AuditLogEntryListingRepCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Auditlog: t.procedure
    .input(
      type({
        'before?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
          ),
        'after?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
          ),
        'q?': type('string').describe(
          'Text to search for. You can search for the full or partial name of the resource.',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          ),
        'member?': type('string').describe(
          'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
        ),
        'token?': type('string').describe(
          'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
        ),
        'rollup?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
          ),
        body: StatementPostListSchema,
      }),
    )
    .output(AuditLogEntryListingRepCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuditlogCounts: t.procedure
    .input(
      type({
        'before?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
          ),
        after: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
          ),
        'buckets?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of time buckets to divide the range into. Default 50, max 500.'),
        'member?': type('string').describe(
          'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
        ),
        'token?': type('string').describe(
          'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
        ),
        body: StatementPostListSchema,
      }),
    )
    .output(CountBucketsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditlogId: t.procedure
    .input(type({ id: type('string').describe('The ID of the audit log entry') }))
    .output(AuditLogEntryRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CallerIdentity: t.procedure.output(CallerIdentityRepSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2CodeRefsExtinctions: t.procedure
    .input(
      type({
        'repoName?': type('string').describe('Filter results to a specific repository'),
        'branchName?': type('string').describe(
          'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
        ),
        'projKey?': type('string').describe('Filter results to a specific project'),
        'flagKey?': type('string').describe('Filter results to a specific flag key'),
        'from?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
          ),
        'to?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
          ),
      }),
    )
    .output(ExtinctionCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositories: t.procedure
    .input(
      type({
        'withBranches?': type('string').describe(
          'If set to any value, the endpoint returns repositories with associated branch data',
        ),
        'withReferencesForDefaultBranch?': type('string').describe(
          'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
        ),
        'projKey?': type('string').describe(
          'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
        ),
        'flagKey?': type('string').describe(
          'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
        ),
      }),
    )
    .output(RepositoryCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositories: t.procedure
    .input(RepositoryPostSchema)
    .output(RepositoryRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(type({ repo: type('string').describe('The repository name') }))
    .output(RepositoryRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(type({ repo: type('string').describe('The repository name') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(type({ repo: type('string').describe('The repository name'), body: JSONPatchSchema }))
    .output(RepositoryRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositoriesRepoBranchDeleteTasks: t.procedure
    .input(
      type({
        repo: type('string').describe('The repository name to delete branches for.'),
        body: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepoBranches: t.procedure
    .input(type({ repo: type('string').describe('The repository name') }))
    .output(BranchCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepoBranchesBranch: t.procedure
    .input(
      type({
        repo: type('string').describe('The repository name'),
        branch: type('string').describe('The url-encoded branch name'),
        'projKey?': type('string').describe('Filter results to a specific project'),
        'flagKey?': type('string').describe('Filter results to a specific flag key'),
      }),
    )
    .output(BranchRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CodeRefsRepositoriesRepoBranchesBranch: t.procedure
    .input(
      type({
        repo: type('string').describe('The repository name'),
        branch: type('string').describe('The URL-encoded branch name'),
        name: type('string').describe('The branch name'),
        head: type('string').describe(
          'An ID representing the branch HEAD. For example, a commit SHA.',
        ),
        'updateSequenceId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'An optional ID used to prevent older data from overwriting newer data. If no sequence ID is included, the newly submitted data will always be saved.',
          ),
        syncTime: UnixMillisSchema.describe(
          'A timestamp indicating when the branch was last synced',
        ),
        'references?': type(ReferenceRepSchema)
          .array()
          .describe('An array of flag references found on the branch'),
        'commitTime?': UnixMillisSchema.describe('A timestamp of the current commit'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositoriesRepoBranchesBranchExtinctionEvents: t.procedure
    .input(
      type({
        repo: type('string').describe('The repository name'),
        branch: type('string').describe('The URL-encoded branch name'),
        body: ExtinctionListPostSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsStatistics: t.procedure.output(StatisticsRootSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2CodeRefsStatisticsProjectKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'flagKey?': type('string').describe('Filter results to a specific flag key'),
      }),
    )
    .output(StatisticCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Destinations: t.procedure.output(DestinationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2DestinationsGenerateWarehouseDestinationKeyPair: t.procedure
    .output(GenerateWarehouseDestinationKeyPairPostRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateTrustPolicy: t.procedure
    .input(
      type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
      }),
    )
    .output(GenerateTrustPolicyPostRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateWarehouseDestinationKeyPair:
    t.procedure
      .input(
        type({
          projKey: type('string').describe('The project key'),
          envKey: type('string').describe('The environment key'),
        }),
      )
      .output(GenerateWarehouseDestinationKeyPairPostRepSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindCompleteSetup: t.procedure
    .input(
      type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
        kind: type('string').describe(
          'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
        ),
        'publicKey?': 'string',
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindSetup: t.procedure
    .input(
      type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
        kind: type('string').describe('The destination kind (snowflake-v2, redshift, clickhouse)'),
        'name?': 'string',
        'snowflakeHostAddress?': 'string',
        'databaseName?': 'string',
        'warehouseName?': 'string',
        'roleName?': 'string',
        'schemaName?': 'string',
        'userName?': 'string',
        'includeNetworkPolicy?': 'boolean',
        'clusterIdentifier?': 'string',
        'clusterRegion?': 'string',
        'clusterAwsAccountId?': 'string',
        'endpoint?': 'string',
        'clickHouseDatabaseName?': 'string',
        'clickHouseUserName?': 'string',
        'clickHouseS3BucketName?': 'string',
        'clickHouseIncludeHostRestriction?': 'boolean',
        'clickHouseServiceRoleArn?': 'string',
        'clickHousePassword?': 'string',
        's3BucketName?': 'string',
      }),
    )
    .output(WarehouseDestinationSetupScriptRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectKeyEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'name?': type('string').describe('A human-readable name for your Data Export destination'),
        'kind?': type(
          "'google-pubsub' | 'kinesis' | 'mparticle' | 'segment' | 'azure-event-hubs' | 'snowflake-v2' | 'databricks' | 'bigquery' | 'redshift'",
        ).describe('The type of Data Export destination'),
        'config?': type('unknown').describe(
          'An object with the configuration parameters required for the destination type',
        ),
        'on?': type('boolean').describe(
          'Whether the export is on. Displayed as the integration status in the LaunchDarkly UI.',
        ),
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The Data Export destination ID'),
      }),
    )
    .output(DestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The Data Export destination ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The Data Export destination ID'),
        body: JSONPatchSchema,
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    )
    .output(FlagLinkCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        'key?': type('string').describe('The flag link key'),
        'integrationKey?': type('string').describe(
          'The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration. Do not include for URL flag links.',
        ),
        'timestamp?': UnixMillisSchema.describe(
          'The time, in Unix milliseconds, to mark this flag link as associated with the external URL. If omitted, defaults to the creation time of this flag link.',
        ),
        'deepLink?': type('string').describe(
          'The URL for the external resource you are linking the flag to',
        ),
        'title?': type('string').describe('The title of the flag link'),
        'description?': type('string').describe('The description of the flag link'),
        'metadata?': type({ '[string]': 'string' }).describe(
          "The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>.",
        ),
      }),
    )
    .output(FlagLinkRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag link ID or Key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag link ID'),
        body: JSONPatchSchema,
      }),
    )
    .output(FlagLinkRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusProjectKeyFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        'env?': type('string').describe('Optional environment filter'),
      }),
    )
    .output(FeatureFlagStatusAcrossEnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusesProjectKeyEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    )
    .output(FeatureFlagStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusesProjectKeyEnvironmentKeyFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    )
    .output(FlagStatusRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'env?': type('string').describe('Filter configurations by environment'),
        'tag?': type('string').describe('Filter feature flags by tag'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of feature flags to return. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'archived?': type('boolean').describe(
          'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
        ),
        'summary?': type('boolean').describe(
          'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
        ),
        'compare?': type('boolean').describe(
          'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
        ),
      }),
    )
    .output(FeatureFlagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'clone?': type('string').describe(
          'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
        ),
        name: type('string').describe('A human-friendly name for the feature flag'),
        key: type('string').describe('A unique key used to reference the flag in your code'),
        'description?': type('string').describe(
          'Description of the feature flag. Defaults to an empty string.',
        ),
        'includeInSnippet?': type('boolean').describe(
          'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK. Defaults to <code>false</code>.',
        ),
        'clientSideAvailability?': ClientSideAvailabilityPostSchema.describe(
          'Which type of client-side SDKs the feature flag is available to',
        ),
        'variations?': type(VariationSchema)
          .array()
          .describe(
            'An array of possible variations for the flag. The variation values must be unique. If omitted, two boolean variations of <code>true</code> and <code>false</code> will be used.',
          ),
        'temporary?': type('boolean').describe(
          'Whether the flag is a temporary flag. Defaults to <code>true</code>.',
        ),
        'tags?': type('string[]').describe(
          'Tags for the feature flag. Defaults to an empty array.',
        ),
        'customProperties?': CustomPropertiesSchema.describe(
          'Metadata attached to the feature flag, in the form of the property key associated with a name and array of values for the metadata to associate with this flag. Typically used to store data related to an integration.',
        ),
        'defaults?': DefaultsSchema.describe(
          'The indices, from the array of variations, for the variations to serve by default when targeting is on and when targeting is off. These variations will be used for this flag in new environments. If omitted, the first and last variation will be used.',
        ),
        'purpose?': type("'migration' | 'holdout'").describe('Purpose of the flag'),
        'migrationSettings?': MigrationSettingsPostSchema.describe(
          'Settings relevant to flags where <code>purpose</code> is <code>migration</code>',
        ),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this feature flag',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this feature flag',
        ),
        'initialPrerequisites?': type(FlagPrerequisitePostSchema)
          .array()
          .describe('Initial set of prerequisite flags for all environments'),
        'isFlagOn?': type('boolean').describe(
          'Whether to automatically turn the flag on across all environments at creation. Defaults to <code>false</code>.',
        ),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyEnvironmentKeyFeatureFlagKeyDependentFlags: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    )
    .output(DependentFlagsByEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        'env?': type('string').describe('Filter configurations by environment'),
        'expand?': type('string').describe(
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
        ),
      }),
    )
    .output(FeatureFlagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe(
          'The feature flag key. The key identifies the flag in your code.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe(
          'The feature flag key. The key identifies the flag in your code.',
        ),
        'ignoreConflicts?': type('boolean').describe(
          'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
        ),
        'dryRun?': type('boolean').describe(
          'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
        ),
        patch: JSONPatchSchema.describe('A JSON patch representation of the change to make'),
        'comment?': type('string').describe('Optional comment'),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKeyFeatureFlagKeyCopy: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe(
          'The feature flag key. The key identifies the flag in your code.',
        ),
        source: FlagCopyConfigEnvironmentSchema.describe('The source environment'),
        target: FlagCopyConfigEnvironmentSchema.describe('The target environment'),
        'comment?': type('string').describe('Optional comment'),
        'includedActions?': type(
          "'updateOn' | 'updateRules' | 'updateFallthrough' | 'updateOffVariation' | 'updatePrerequisites' | 'updateTargets' | 'updateFlagConfigMigrationSettings'",
        )
          .array()
          .describe(
            'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
          ),
        'excludedActions?': type(
          "'updateOn' | 'updateRules' | 'updateFallthrough' | 'updateOffVariation' | 'updatePrerequisites' | 'updateTargets' | 'updateFlagConfigMigrationSettings'",
        )
          .array()
          .describe(
            'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either  <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
          ),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyDependentFlags: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    )
    .output(MultiEnvironmentDependentFlagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    )
    .output(ExpiringTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        'comment?': type('string').describe('Optional comment describing the change'),
        instructions: type(InstructionSchema)
          .array()
          .describe('The instructions to perform when updating'),
      }),
    )
    .output(ExpiringTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        'comment?': type('string').describe('Optional comment describing the change'),
        instructions: type(InstructionSchema)
          .array()
          .describe('The instructions to perform when updating'),
      }),
    )
    .output(ExpiringUserTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    )
    .output(TriggerWorkflowCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        'comment?': type('string').describe('Optional comment describing the trigger'),
        'instructions?': type(InstructionSchema)
          .array()
          .describe(
            'The action to perform when triggering. This should be an array with a single object that looks like <code>{"kind": "flag_action"}</code>. Supported flag actions are <code>turnFlagOn</code> and <code>turnFlagOff</code>.',
          ),
        integrationKey: type('string').describe(
          'The unique identifier of the integration for your trigger. Use <code>generic-trigger</code> for integrations not explicitly supported.',
        ),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The flag trigger ID'),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag trigger ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag trigger ID'),
        'comment?': type('string').describe('Optional comment describing the update'),
        'instructions?': type(InstructionSchema)
          .array()
          .describe(
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "trigger_action"}</code>.',
          ),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
      }),
    )
    .output(PipelineReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
        body: JSONPatchSchema,
      }),
    )
    .output(PipelineReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesBigSegmentStore: t.procedure
    .output(BigSegmentStoreIntegrationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
        'on?': type('boolean').describe(
          'Whether the integration configuration is active. Default value is false.',
        ),
        config: FormVariableConfigSchema.describe(
          'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
        ),
        'tags?': type('string[]').describe('Tags to associate with the integration'),
        'name?': type('string').describe('Name to identify the integration'),
      }),
    )
    .output(BigSegmentStoreIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          environmentKey: type('string').describe('The environment key'),
          integrationKey: type('string').describe(
            'The integration key, either `redis` or `dynamodb`',
          ),
          integrationId: type('string').describe('The integration ID'),
        }),
      )
      .output(BigSegmentStoreIntegrationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          environmentKey: type('string').describe('The environment key'),
          integrationKey: type('string').describe(
            'The integration key, either `redis` or `dynamodb`',
          ),
          integrationId: type('string').describe('The integration ID'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          environmentKey: type('string').describe('The environment key'),
          integrationKey: type('string').describe(
            'The integration key, either `redis` or `dynamodb`',
          ),
          integrationId: type('string').describe('The integration ID'),
          body: JSONPatchSchema,
        }),
      )
      .output(BigSegmentStoreIntegrationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationCapabilitiesFeatureStore: t.procedure
    .output(IntegrationDeliveryConfigurationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    )
    .output(IntegrationDeliveryConfigurationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        'on?': type('boolean').describe(
          'Whether the integration configuration is active. Default value is false.',
        ),
        config: FormVariableConfigSchema.describe(
          'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
        ),
        'tags?': type('string[]').describe('Tags to associate with the integration'),
        'name?': type('string').describe('Name to identify the integration'),
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          environmentKey: type('string').describe('The environment key'),
          integrationKey: type('string').describe('The integration key'),
          id: type('string').describe('The configuration ID'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
        body: JSONPatchSchema,
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdValidate:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          environmentKey: type('string').describe('The environment key'),
          integrationKey: type('string').describe('The integration key'),
          id: type('string').describe('The configuration ID'),
        }),
      )
      .output(IntegrationDeliveryConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationCapabilitiesFlagImport: t.procedure
    .output(FlagImportIntegrationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        config: FormVariableConfigSchema.describe(
          'The global configuration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this configuration.',
        ),
        'tags?': type('string[]').describe('Tags to associate with the configuration'),
        'name?': type('string').describe('Name to identify the configuration'),
      }),
    )
    .output(FlagImportIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key, for example, `split`'),
        integrationId: type('string').describe('The integration ID'),
      }),
    )
    .output(FlagImportIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        integrationId: type('string').describe('The integration ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        integrationId: type('string').describe('The integration ID'),
        body: JSONPatchSchema,
      }),
    )
    .output(FlagImportIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdTrigger:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          integrationKey: type('string').describe('The integration key'),
          integrationId: type('string').describe('The integration ID'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationConfigurationsKeysIntegrationKey: t.procedure
    .input(
      type({
        integrationKey: type('string').describe(
          'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
        ),
        'includePending?': type('boolean').describe(
          'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
        ),
      }),
    )
    .output(IntegrationConfigurationCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationConfigurationsKeysIntegrationKey: t.procedure
    .input(
      type({
        integrationKey: type('string').describe('The integration key'),
        name: type('string').describe('The name of the integration configuration'),
        'enabled?': type('boolean').describe(
          'Whether the integration configuration is enabled. If omitted, defaults to true',
        ),
        'tags?': type('string[]').describe('Tags for the integration'),
        configValues: type({ '[string]': 'unknown' }).describe(
          'The unique set of fields required to configure the integration. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
        ),
        'capabilityConfig?': CapabilityConfigPostSchema.describe(
          'The capability configuration for the integration',
        ),
      }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      type({ integrationConfigurationId: type('string').describe('Integration configuration ID') }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      type({
        integrationConfigurationId: type('string').describe(
          'The ID of the integration configuration to be deleted',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      type({
        integrationConfigurationId: type('string').describe(
          'The ID of the integration configuration',
        ),
        body: JSONPatchSchema,
      }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationsIntegrationKey: t.procedure
    .input(type({ integrationKey: type('string').describe('The integration key') }))
    .output(IntegrationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationsIntegrationKey: t.procedure
    .input(
      type({
        integrationKey: type('string').describe('The integration key'),
        name: type('string').describe('A human-friendly name for your audit log subscription.'),
        'statements?': StatementPostListSchema.describe(
          'The set of resources you wish to subscribe to audit log notifications for.',
        ),
        'on?': type('boolean').describe(
          'Whether or not you want your subscription to actively send events.',
        ),
        'tags?': type('string[]').describe('An array of tags for this subscription.'),
        config: type({ '[string]': 'unknown' }).describe(
          'The unique set of fields required to configure an audit log subscription integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
        ),
        'url?': type('string').describe(
          'Slack webhook receiver URL. Only necessary for legacy Slack webhook integrations.',
        ),
        'apiKey?': type('string').describe(
          'Datadog API key. Only necessary for legacy Datadog webhook integrations.',
        ),
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      type({
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The subscription ID'),
      }),
    )
    .output(IntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      type({
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The subscription ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      type({
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The ID of the audit log subscription'),
        body: JSONPatchSchema,
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Members: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of members to return in the response. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
        ),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Members: t.procedure
    .input(NewMemberFormListPostSchema)
    .output(MembersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Members: t.procedure
    .input(MembersPatchInputSchema)
    .output(BulkEditMembersRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MembersId: t.procedure
    .input(
      type({
        id: type('string').describe('The member ID'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MembersId: t.procedure
    .input(type({ id: type('string').describe('The member ID') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2MembersId: t.procedure
    .input(type({ id: type('string').describe('The member ID'), body: JSONPatchSchema }))
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MembersIdTeams: t.procedure
    .input(
      type({
        id: type('string').describe('The member ID'),
        teamKeys: type('string[]').describe('List of team keys'),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MetricsProjectKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
          ),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
        'sort?': type('string').describe(
          'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
        ),
        'filter?': type('string').describe(
          "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
        ),
      }),
    )
    .output(MetricCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MetricsProjectKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        key: type('string').describe('A unique key to reference the metric'),
        'name?': type('string').describe('A human-friendly name for the metric'),
        'description?': type('string').describe('Description of the metric'),
        kind: type("'pageview' | 'click' | 'custom' | 'trace'").describe(
          'The kind of event your metric will track',
        ),
        'selector?': type('string').describe(
          'One or more CSS selectors. Required for click metrics only.',
        ),
        'urls?': type(UrlPostSchema)
          .array()
          .describe('One or more target URLs. Required for click and pageview metrics only.'),
        'isNumeric?': type('boolean').describe(
          'Whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>). Required for custom and trace metrics only.',
        ),
        'unit?': type('string').describe(
          'The unit of measure. Applicable for numeric custom and trace metrics only.',
        ),
        'eventKey?': type('string').describe(
          'The event key to use in your code. Required for custom conversion/binary and custom numeric metrics only.',
        ),
        'successCriteria?': type("'HigherThanBaseline' | 'LowerThanBaseline'").describe(
          'Success criteria. Required for custom and trace numeric metrics, optional for custom and trace conversion metrics.',
        ),
        'tags?': type('string[]').describe('Tags for the metric'),
        'randomizationUnits?': type('string[]').describe(
          'Deprecated, use <code>analysisUnits</code> instead.',
        ),
        'analysisUnits?': type('string[]').describe(
          'An array of analysis units allowed for this metric.',
        ),
        'maintainerId?': type('string').describe('The ID of the member who maintains this metric'),
        'unitAggregationType?': type("'average' | 'sum' | 'count_distinct'").describe(
          'The method by which multiple unit event values are aggregated',
        ),
        'analysisType?': type('string').describe('The method for analyzing metric events'),
        'percentileValue?': type('number.integer').describe(
          'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
        ),
        'eventDefault?': MetricEventDefaultRepSchema,
        'dataSource?': MetricDataSourceRefRepSchema,
        'filters?': EventFilterSchema.describe(
          'Filters for the metric to exclude certain events from being included. This is only supported for custom metrics.',
        ),
        'windowStartOffset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
          ),
        'windowEndOffset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
          ),
        'winsorLowerPercentile?': type('number').describe(
          'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
        ),
        'winsorUpperPercentile?': type('number').describe(
          'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
        ),
        'winsorIncludeImputed?': type('boolean').describe(
          "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
        ),
        'traceQuery?': type('string').describe(
          'The trace query to use for the metric. Required for trace metrics.',
        ),
        'traceValueLocation?': type('string').describe(
          'The location in the trace to use for numeric values. Required for numeric trace metrics.',
        ),
        'unitAggregationField?': type('string').describe(
          'The warehouse column to use for counting distinct values. Required when the unitAggregationType is count_distinct.',
        ),
        'valueColumn?': type('string').describe(
          'For numeric warehouse-native metrics, the column holding the numeric value. Overrides the value column mapped on the data source.',
        ),
        'denominator?': DenominatorPostSchema.describe(
          'For ratio metrics, the denominator event configuration. Only supported for warehouse native custom metrics.',
        ),
      }),
    )
    .output(MetricRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        metricKey: type('string').describe('The metric key'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
        ),
        'versionId?': type('string').describe('The specific version ID of the metric'),
      }),
    )
    .output(MetricRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        metricKey: type('string').describe('The metric key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        metricKey: type('string').describe('The metric key'),
        body: JSONPatchSchema,
      }),
    )
    .output(MetricRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClients: t.procedure.output(ClientCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2OauthClients: t.procedure
    .input(OauthClientPostSchema)
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClientsClientId: t.procedure
    .input(type({ clientId: type('string').describe('The client ID') }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthClientsClientId: t.procedure
    .input(type({ clientId: type('string').describe('The client ID') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2OauthClientsClientId: t.procedure
    .input(type({ clientId: type('string').describe('The client ID'), body: JSONPatchSchema }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OpenapiJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Projects: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of projects to return in the response. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is constructed as `field:value`.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    )
    .output(ProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Projects: t.procedure
    .input(ProjectPostSchema)
    .output(ProjectRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key.'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKey: t.procedure
    .input(type({ projectKey: type('string').describe('The project key') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKey: t.procedure
    .input(type({ projectKey: type('string').describe('The project key'), body: JSONPatchSchema }))
    .output(ProjectRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyContextKinds: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
        ),
      }),
    )
    .output(ContextKindsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyContextKindsKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        key: type('string').describe('The context kind key'),
        name: type('string').describe('The context kind name'),
        'description?': type('string').describe('The context kind description'),
        'hideInTargeting?': type('boolean').describe('Alias for archived.'),
        'archived?': type('boolean').describe(
          'Whether the context kind is archived. Archived context kinds are unavailable for targeting.',
        ),
        'version?': type('number.integer').describe(
          'The context kind version. If not specified when the context kind is created, defaults to 1.',
        ),
      }),
    )
    .output(UpsertResponseRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironments: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of environments to return in the response. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
        ),
      }),
    )
    .output(EnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironments: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        name: type('string').describe('A human-friendly name for the new environment'),
        key: type('string').describe('A project-unique key for the new environment'),
        color: type('string').describe('A color to indicate this environment in the UI'),
        'defaultTtl?': type('number.integer').describe(
          'The default time (in minutes) that the PHP SDK can cache feature flag rules locally',
        ),
        'secureMode?': type('boolean').describe(
          'Ensures that one end user of the client-side SDK cannot inspect the variations for another end user',
        ),
        'defaultTrackEvents?': type('boolean').describe(
          "The initial value of trackEvents for flags created in this environment. Does not affect existing flags. Required for Data Export, but doesn't enable Data Export on its own.",
        ),
        'confirmChanges?': type('boolean').describe(
          'Requires confirmation for all flag and segment changes via the UI in this environment',
        ),
        'requireComments?': type('boolean').describe(
          'Requires comments for all flag and segment changes via the UI in this environment',
        ),
        'tags?': type('string[]').describe('Tags to apply to the new environment'),
        'source?': SourceEnvSchema.describe(
          'Indicates that the new environment created will be cloned from the provided source environment',
        ),
        'critical?': type('boolean').describe('Whether the environment is critical'),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    )
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        body: JSONPatchSchema,
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyApiKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'expiry?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
          ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributes: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
          ),
      }),
    )
    .output(ContextAttributeNamesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesAttributeName: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        attributeName: type('string').describe('The attribute name'),
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
          ),
      }),
    )
    .output(ContextAttributeValuesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsSearch: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          ),
        'continuationToken?': type('string').describe(
          'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
        ),
        'sort?': type('string').describe(
          'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'includeTotalCount?': type('boolean').describe(
          'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
        ),
      }),
    )
    .output(ContextsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsContextKindContextKeyFlagsFeatureFlagKey:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          environmentKey: type('string').describe('The environment key'),
          contextKind: type('string').describe('The context kind'),
          contextKey: type('string').describe('The context key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          'setting?': type('unknown').describe(
            "The variation value to set for the context. Must match the flag's variation type.",
          ),
          'comment?': type('string').describe('Optional comment describing the change'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        kind: type('string').describe('The context kind'),
        key: type('string').describe('The context key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          ),
        'continuationToken?': type('string').describe(
          'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
        ),
        'sort?': type('string').describe(
          'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'includeTotalCount?': type('boolean').describe(
          'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
        ),
      }),
    )
    .output(ContextsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        kind: type('string').describe(
          'The context kind. Multi-contexts are not stored, so delete each single context.',
        ),
        key: type('string').describe('The context key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of experiments to return. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
        'lifecycleState?': type('string').describe(
          'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
        ),
      }),
    )
    .output(ExperimentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        name: type('string').describe('The experiment name'),
        'description?': type('string').describe('The experiment description'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this experiment',
        ),
        key: type('string').describe('The experiment key'),
        iteration: IterationInputSchema.describe(
          'Details on the construction of the initial iteration',
        ),
        'holdoutId?': type('string').describe('The ID of the holdout'),
        'tags?': type('string[]').describe('Tags for the experiment'),
        'methodology?': type("'bayesian' | 'frequentist' | 'export_only'").describe(
          'The results analysis approach. Defaults to "frequentist" when not provided, or "bayesian" for multi-armed bandit experiments.',
        ),
        'analysisConfig?': AnalysisConfigInputSchema.describe(
          'Details of the Analysis Configuration for this experiment',
        ),
        'dataSource?': type("'launchdarkly' | 'snowflake'").describe(
          'The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided.',
        ),
        'type?': type("'experiment' | 'mab' | 'holdout'").describe('The type of experiment.'),
      }),
    )
    .output(ExperimentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        experimentKey: type('string').describe('The experiment key'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
      }),
    )
    .output(ExperimentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        experimentKey: type('string').describe('The experiment key'),
        'comment?': type('string').describe('Optional comment describing the update'),
        instructions: InstructionsSchema.describe(
          'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
        ),
      }),
    )
    .output(ExperimentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyIterations:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          environmentKey: type('string').describe('The environment key'),
          experimentKey: type('string').describe('The experiment key'),
          hypothesis: type('string').describe('The expected outcome of this experiment'),
          'canReshuffleTraffic?': type('boolean').describe(
            'Whether to allow the experiment to reassign traffic to different variations when you increase or decrease the traffic in your experiment audience (true) or keep all traffic assigned to its initial variation (false). Defaults to true.',
          ),
          metrics: MetricsInputSchema.describe('Details on the metrics for this experiment'),
          'primarySingleMetricKey?': type('string').describe(
            'The key of the primary metric for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
          ),
          'primaryFunnelKey?': type('string').describe(
            'The key of the primary funnel group for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
          ),
          treatments: TreatmentsInputSchema.describe(
            'Details on the variations you are testing in the experiment. You establish these variations in feature flags, and then reuse them in experiments.',
          ),
          flags: FlagsInputSchema.describe(
            'Details on the feature flag and targeting rules for this iteration',
          ),
          'assignmentDataSource?': AssignmentDataSourceInputSchema.describe(
            'Details on the custom assignment data source configuration for this iteration',
          ),
          'randomizationUnit?': type('string').describe(
            'The unit of randomization for this iteration. Defaults to user.',
          ),
          'reallocationFrequencyMillis?': type('number.integer').describe(
            'The cadence (in milliseconds) to update the allocation.',
          ),
          'covariateId?': type('string').describe('The ID of the covariate CSV'),
          'attributes?': type('string[]').describe(
            "The attributes that this iteration's results can be sliced by, whose values come from flag evaluation events",
          ),
        }),
      )
      .output(IterationRepSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFlagsEvaluate: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of feature flags to return. Defaults to -1, which returns all flags',
          ),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
        ),
        body: ContextInstanceSchema,
      }),
    )
    .output(ContextInstanceEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFollowers: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    )
    .output(FlagFollowersByProjEnvGetRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of holdouts to return in the response. Defaults to 20'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(HoldoutsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'name?': type('string').describe('A human-friendly name for the holdout'),
        'key?': type('string').describe('A key that identifies the holdout'),
        'description?': type('string').describe('Description of the holdout'),
        'randomizationunit?': type('string').describe(
          'The chosen randomization unit for the holdout base experiment',
        ),
        'attributes?': type('string[]').describe(
          "The attributes that the holdout iteration's results can be sliced by",
        ),
        'holdoutamount?': type('string').describe('Audience allocation for the holdout'),
        'primarymetrickey?': type('string').describe(
          'The key of the primary metric for this holdout',
        ),
        'metrics?': type(MetricInputSchema)
          .array()
          .describe('Details on the metrics for this experiment'),
        'prerequisiteflagkey?': type('string').describe(
          'The key of the flag that the holdout is dependent on',
        ),
        'maintainerId?': type('string').describe('Maintainer id'),
      }),
    )
    .output(HoldoutRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsIdHoldoutId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutId: type('string').describe('The holdout experiment ID'),
      }),
    )
    .output(HoldoutRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutKey: type('string').describe('The holdout experiment key'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
        ),
      }),
    )
    .output(HoldoutDetailRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutKey: type('string').describe('The holdout key'),
        'comment?': type('string').describe('Optional comment describing the update'),
        instructions: InstructionsSchema.describe(
          'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
        ),
      }),
    )
    .output(HoldoutRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyMobileKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySegmentsEvaluate: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        body: ContextInstanceSchema,
      }),
    )
    .output(ContextInstanceSegmentMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyExperimentationSettings: t.procedure
    .input(type({ projectKey: type('string').describe('The project key') }))
    .output(RandomizationSettingsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyExperimentationSettings: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        randomizationUnits: type(RandomizationUnitInputSchema)
          .array()
          .describe('An array of randomization units allowed for this project.'),
      }),
    )
    .output(RandomizationSettingsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyExperiments: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of experiments to return. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
        'lifecycleState?': type('string').describe(
          'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
        ),
      }),
    )
    .output(ExperimentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(type({ projectKey: type('string').describe('The project key') }))
    .output(FlagDefaultsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        tags: type('string[]').describe('A list of default tags for each flag'),
        temporary: type('boolean').describe('Whether the flag should be temporary by default'),
        booleanDefaults: BooleanFlagDefaultsSchema,
        defaultClientSideAvailability: DefaultClientSideAvailabilitySchema.describe(
          'Which client-side SDK types can use this flag by default.',
        ),
      }),
    )
    .output(UpsertPayloadRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(type({ projectKey: type('string').describe('The project key'), body: JSONPatchSchema }))
    .output(UpsertPayloadRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
        }),
      )
      .output(FlagConfigApprovalRequestsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          'comment?': type('string').describe('Optional comment describing the approval request'),
          description: type('string').describe(
            "A brief description of the changes you're requesting",
          ),
          instructions: InstructionsSchema.describe(
            'List of instructions in semantic patch format to be applied to the feature flag. Review the [Update feature flag](https://launchdarkly.com/docs/ld-docs/api/feature-flags/patch-feature-flag) documentation for details on available instructions.',
          ),
          'notifyMemberIds?': type('string[]').describe(
            'An array of member IDs. These members are notified to review the approval request.',
          ),
          'notifyTeamKeys?': type('string[]').describe(
            'An array of team keys. The members of these teams are notified to review the approval request.',
          ),
          'executionDate?': UnixMillisSchema.describe(
            'Timestamp for when instructions will be executed',
          ),
          'operatingOnId?': type('string').describe(
            'The ID of a scheduled change. Include this if your <code>instructions</code> include editing or deleting a scheduled change.',
          ),
          'integrationConfig?': FormVariableConfigSchema.describe(
            'Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework.',
          ),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsFlagCopy:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key for the target environment'),
          'comment?': type('string').describe('Optional comment describing the approval request'),
          description: type('string').describe('A brief description of your changes'),
          'notifyMemberIds?': type('string[]').describe(
            'An array of member IDs. These members are notified to review the approval request.',
          ),
          'notifyTeamKeys?': type('string[]').describe(
            'An array of team keys. The members of these teams are notified to review the approval request.',
          ),
          source: SourceFlagSchema.describe('The flag to copy'),
          'includedActions?': type(
            "'updateOn' | 'updateFallthrough' | 'updateOffVariation' | 'updateRules' | 'updateTargets' | 'updatePrerequisites'",
          )
            .array()
            .describe(
              'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
            ),
          'excludedActions?': type(
            "'updateOn' | 'updateFallthrough' | 'updateOffVariation' | 'updateRules' | 'updateTargets' | 'updatePrerequisites'",
          )
            .array()
            .describe(
              'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
            ),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          id: type('string').describe('The feature flag approval request ID'),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          id: type('string').describe('The feature flag approval request ID'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          id: type('string').describe('The approval ID'),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdApply:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          id: type('string').describe('The feature flag approval request ID'),
          'comment?': type('string').describe('Optional comment about the approval request'),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdReviews:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          id: type('string').describe('The feature flag approval request ID'),
          'kind?': type("'approve' | 'comment' | 'decline'").describe(
            'The type of review for this approval request',
          ),
          'comment?': type('string').describe('Optional comment about the approval request'),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowers: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    )
    .output(FlagFollowersGetRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          memberId: type('string').describe(
            'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          memberId: type('string').describe(
            'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
        }),
      )
      .output(FeatureFlagScheduledChangesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          'ignoreConflicts?': type('boolean').describe(
            'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
          ),
          'comment?': type('string').describe('Optional comment describing the scheduled changes'),
          executionDate: UnixMillisSchema.describe('When the scheduled changes should be executed'),
          instructions: InstructionsSchema.describe(
            'The actions to perform on the execution date for these scheduled changes. This should be an array with a single object that looks like <code>{"kind": "scheduled_action"}</code>. Supported scheduled actions include any semantic patch instructions available when updating a feature flag.',
          ),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          id: type('string').describe('The scheduled change id'),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          id: type('string').describe('The scheduled change id'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          id: type('string').describe('The scheduled change ID'),
          'ignoreConflicts?': type('boolean').describe(
            'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
          ),
          'comment?': type('string').describe(
            'Optional comment describing the update to the scheduled changes',
          ),
          instructions: InstructionsSchema.describe(
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
          ),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        'status?': type('string').describe(
          'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
        ),
        'sort?': type('string').describe(
          'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of workflows to return. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(CustomWorkflowsListingOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows: t.procedure
    .input(
      type({
        'templateKey?': type('string').describe(
          'The template key to apply as a starting point for the new workflow',
        ),
        'dryRun?': type('boolean').describe('Whether to call the endpoint in dry-run mode'),
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        'maintainerId?': ObjectIdSchema.describe(
          'The ID of the workflow maintainer. Defaults to the workflow creator.',
        ),
        name: type('string').describe('The workflow name'),
        'description?': type('string').describe('The workflow description'),
        'stages?': type(StageInputSchema).array().describe('A list of the workflow stages'),
      }),
    )
    .output(CustomWorkflowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          workflowId: type('string').describe('The workflow ID'),
        }),
      )
      .output(CustomWorkflowOutputSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          featureFlagKey: type('string').describe('The feature flag key'),
          environmentKey: type('string').describe('The environment key'),
          workflowId: type('string').describe('The workflow id'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyMigrationSafetyIssues:
    t.procedure
      .input(
        type({
          projectKey: type('string').describe('The project key'),
          flagKey: type('string').describe('The migration flag key'),
          environmentKey: type('string').describe('The environment key'),
          instructions: InstructionsSchema.describe(
            'Semantic patch instructions. The same ones that are valid for flags are valid here.',
          ),
          'comment?': 'string',
        }),
      )
      .output(type(MigrationSafetyIssueRepSchema).array())
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyRelease: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
        'releaseVariationId?': type('string').describe(
          'The variation id to release to across all phases',
        ),
        releasePipelineKey: type('string').describe(
          'The key of the release pipeline to attach the flag to',
        ),
      }),
    )
    .output(PipelineReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyReleasePhasesPhaseId: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
        phaseId: type('string').describe('The phase ID'),
        'status?': PhaseStatusSchema.describe('Status of the phase'),
        'audiences?': type(PipelineReleaseAudienceConfigInputSchema)
          .array()
          .describe('Extra configuration for audiences required upon phase initialization.'),
      }),
    )
    .output(PipelineReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyLayers: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'filter?': type('string').describe(
          'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
        ),
      }),
    )
    .output(LayerCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyLayers: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        key: type('string').describe('Unique identifier for the layer'),
        name: type('string').describe('Layer name'),
        description: type('string').describe('The checkout flow for the application'),
      }),
    )
    .output(LayerRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyLayersLayerKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        layerKey: type('string').describe('The layer key'),
        'comment?': type('string').describe('Optional comment describing the update'),
        'environmentKey?': type('string').describe(
          'The environment key used for making environment specific updates. For example, updating the reservation of an experiment',
        ),
        instructions: InstructionsSchema.describe(
          'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
        ),
      }),
    )
    .output(LayerRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyMetricGroups: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'filter?': type('string').describe(
          "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
        ),
        'expand?': type('string').describe(
          'This parameter is reserved for future use and is not currently supported on this endpoint.',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
          ),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
      }),
    )
    .output(MetricGroupCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyMetricGroups: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        key: type('string').describe('A unique key to reference the metric group'),
        name: type('string').describe('A human-friendly name for the metric group'),
        kind: type("'funnel' | 'standard'").describe('The type of the metric group'),
        'description?': type('string').describe('Description of the metric group'),
        maintainerId: type('string').describe(
          'The ID of the member who maintains this metric group',
        ),
        tags: type('string[]').describe('Tags for the metric group'),
        metrics: type(MetricInMetricGroupInputSchema)
          .array()
          .describe('An ordered list of the metrics in this metric group'),
      }),
    )
    .output(MetricGroupRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        metricGroupKey: type('string').describe('The metric group key'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    )
    .output(MetricGroupRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        metricGroupKey: type('string').describe('The metric group key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        metricGroupKey: type('string').describe('The metric group key'),
        body: JSONPatchSchema,
      }),
    )
    .output(MetricGroupRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelines: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of items to return. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(ReleasePipelineCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyReleasePipelines: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'description?': type('string').describe('The release pipeline description'),
        key: type('string').describe('The unique identifier of this release pipeline'),
        name: type('string').describe('The name of the release pipeline'),
        phases: type(CreatePhaseInputSchema)
          .array()
          .describe(
            'A logical grouping of one or more environments that share attributes for rolling out changes',
          ),
        'tags?': type('string[]').describe('A list of tags for this release pipeline'),
        'isProjectDefault?': type('boolean').describe(
          'Whether or not the newly created pipeline should be set as the default pipeline for this project',
        ),
        'isLegacy?': type('boolean').describe(
          'Whether or not the pipeline is enabled for Release Automation.',
        ),
      }),
    )
    .output(ReleasePipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        pipelineKey: type('string').describe('The release pipeline key'),
      }),
    )
    .output(ReleasePipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        pipelineKey: type('string').describe('The release pipeline key'),
        'description?': type('string').describe('The release pipeline description'),
        name: type('string').describe('The name of the release pipeline'),
        phases: type(CreatePhaseInputSchema)
          .array()
          .describe(
            'A logical grouping of one or more environments that share attributes for rolling out changes',
          ),
        'tags?': type('string[]').describe('A list of tags for this release pipeline'),
      }),
    )
    .output(ReleasePipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        pipelineKey: type('string').describe('The release pipeline key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyReleases: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        pipelineKey: type('string').describe('The pipeline key'),
        'filter?': type('string').describe(
          'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of items to return. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(PipelineReleaseProgressionCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PublicIpList: t.procedure.output(IpListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Roles: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of custom roles to return. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(CustomRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Roles: t.procedure
    .input(CustomRolePostSchema)
    .output(CustomRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesCustomRoleKey: t.procedure
    .input(type({ customRoleKey: type('string').describe('The custom role key or ID') }))
    .output(CustomRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RolesCustomRoleKey: t.procedure
    .input(type({ customRoleKey: type('string').describe('The custom role key') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2RolesCustomRoleKey: t.procedure
    .input(
      type({
        customRoleKey: type('string').describe('The custom role key'),
        patch: JSONPatchSchema.describe('A JSON patch representation of the change to make'),
        'comment?': type('string').describe('Optional comment'),
      }),
    )
    .output(CustomRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of segments to return. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
        ),
        'filter?': type('string').describe(
          "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
        ),
      }),
    )
    .output(UserSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        name: type('string').describe('A human-friendly name for the segment'),
        key: type('string').describe('A unique key used to reference the segment'),
        'description?': type('string').describe("A description of the segment's purpose"),
        'tags?': type('string[]').describe('Tags for the segment'),
        'unbounded?': type('boolean').describe(
          'Whether to create a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based and smaller list-based segments. Big segments include larger list-based segments and synced segments. Only use a big segment if you need to add more than 15,000 individual targets.',
        ),
        'unboundedContextKind?': type('string').describe(
          'For big segments, the targeted context kind.',
        ),
      }),
    )
    .output(UserSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    )
    .output(UserSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        'dryRun?': type('boolean').describe(
          'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
        ),
        patch: JSONPatchSchema.describe('A JSON patch representation of the change to make'),
        'comment?': type('string').describe('Optional comment'),
      }),
    )
    .output(UserSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContexts: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        'included?': SegmentUserListSchema,
        'excluded?': SegmentUserListSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsContextKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        contextKey: type('string').describe('The context key'),
      }),
    )
    .output(BigSegmentTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExports: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsExportID: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        exportID: type('string').describe('The export ID'),
      }),
    )
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImports: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsImportID: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        importID: type('string').describe('The import ID'),
      }),
    )
    .output(ImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsers: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        'included?': SegmentUserListSchema,
        'excluded?': SegmentUserListSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersUserKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        userKey: type('string').describe('The user key'),
      }),
    )
    .output(BigSegmentTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    )
    .output(ExpiringTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        'comment?': type('string').describe('Optional description of changes'),
        instructions: type(PatchSegmentExpiringTargetInstructionSchema)
          .array()
          .describe('Semantic patch instructions for the desired changes to the resource'),
      }),
    )
    .output(ExpiringTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        'comment?': type('string').describe('Optional description of changes'),
        instructions: type(PatchSegmentInstructionSchema)
          .array()
          .describe('Semantic patch instructions for the desired changes to the resource'),
      }),
    )
    .output(ExpiringUserTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Teams: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of teams to return in the response. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is constructed as `field:value`.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    )
    .output(TeamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Teams: t.procedure
    .input(
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
        'customRoleKeys?': type('string[]').describe(
          'List of custom role keys the team will access',
        ),
        'description?': type('string').describe('A description of the team'),
        key: type('string').describe('The team key'),
        'memberIDs?': type('string[]').describe('A list of member IDs who belong to the team'),
        name: type('string').describe('A human-friendly name for the team'),
        'permissionGrants?': type(PermissionGrantInputSchema)
          .array()
          .describe(
            'A list of permission grants. Permission grants allow access to a specific action, without having to create or update a custom role.',
          ),
        'roleAttributes?': RoleAttributeMapSchema.describe('A map of role attributes for the team'),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Teams: t.procedure
    .input(TeamsPatchInputSchema)
    .output(BulkEditTeamsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKey: t.procedure
    .input(
      type({
        teamKey: type('string').describe('The team key.'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    )
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TeamsTeamKey: t.procedure
    .input(type({ teamKey: type('string').describe('The team key') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TeamsTeamKey: t.procedure
    .input(
      type({
        teamKey: type('string').describe('The team key'),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
        'comment?': type('string').describe('Optional comment describing the update'),
        instructions: InstructionsSchema.describe(
          'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object.',
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKeyMaintainers: t.procedure
    .input(
      type({
        teamKey: type('string').describe('The team key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of maintainers to return in the response. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(TeamMaintainersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TeamsTeamKeyMembers: t.procedure
    .input(type({ teamKey: type('string').describe('The team key') }))
    .output(TeamImportsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKeyRoles: t.procedure
    .input(
      type({
        teamKey: type('string').describe('The team key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of roles to return in the response. Defaults to 20.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(TeamCustomRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Templates: t.procedure
    .input(
      type({
        'summary?': type('boolean').describe(
          'Whether the entire template object or just a summary should be returned',
        ),
        'search?': type('string').describe(
          'The substring in either the name or description of a template',
        ),
      }),
    )
    .output(WorkflowTemplatesListingOutputRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Templates: t.procedure
    .input(CreateWorkflowTemplateInputSchema)
    .output(WorkflowTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TemplatesTemplateKey: t.procedure
    .input(type({ templateKey: type('string').describe('The template key') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tokens: t.procedure
    .input(
      type({
        'showAll?': type('boolean').describe(
          "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of access tokens to return in the response. Defaults to 25.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    )
    .output(TokensSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Tokens: t.procedure
    .input(AccessTokenPostSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TokensId: t.procedure
    .input(type({ id: type('string').describe('The ID of the access token') }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TokensId: t.procedure
    .input(type({ id: type('string').describe('The ID of the access token to update') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TokensId: t.procedure
    .input(
      type({
        id: type('string').describe('The ID of the access token to update'),
        body: JSONPatchSchema,
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TokensIdReset: t.procedure
    .input(
      type({
        id: type('string').describe('The ID of the access token to update'),
        'expiry?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
          ),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageAiRuns: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'sdkVersion?': type('string').describe(
          'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
        ),
        'sdkType?': type('string').describe(
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageClientsideContexts: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'contextKind?': type('string').describe(
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageClientsideMau: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageDataExportEvents: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'eventKind?': type('string').describe(
          'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
        ),
        'destinationKind?': type('string').describe(
          'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
        ),
        'groupBy?': type('string').describe(
          "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    )
    .output(DataExportSeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageEvaluationsProjectKeyEnvironmentKeyFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
        'tz?': type('string').describe(
          'The timezone to use for breaks between days when returning daily data.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageEventsType: t.procedure
    .input(
      type({
        type: type('string').describe(
          'The type of event to retrieve. Must be either `received` or `published`.',
        ),
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageExperimentationEvents: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'eventKey?': type('string').describe(
          'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
        ),
        'eventKind?': type('string').describe(
          'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageExperimentationKeys: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'experimentId?': type('string').describe(
          'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMau: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
        'project?': type('string').describe(
          'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
        ),
        'environment?': type('string').describe(
          'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
        ),
        'sdktype?': type('string').describe(
          'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
        ),
        'sdk?': type('string').describe(
          'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
        ),
        'anonymous?': type('string').describe(
          'If specified, filters results to either anonymous or nonanonymous users.',
        ),
        'groupby?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
        ),
        'aggregationType?': type('string').describe(
          'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
        ),
        'contextKind?': type('string').describe(
          'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMauBycategory: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMauSdks: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
        ),
        'to?': type('string').describe(
          'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
        ),
        'sdktype?': type('string').describe(
          'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
        ),
      }),
    )
    .output(SdkListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityErrors: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityLogs: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityMetrics: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilitySessions: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityTraces: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageSdkVersionsAll: t.procedure
    .input(
      type({
        'environmentId?': type('string').describe('Filter to a specific environment ID.'),
        'projectId?': type('string').describe('Filter to a specific project ID.'),
        'sdkName?': type('string').describe('Filter to a specific SDK name.'),
        'sdkType?': type('string').describe(
          "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
        ),
        'sdkAppId?': type('string').describe('Filter to a specific SDK application ID.'),
        'connectionType?': type('string').describe(
          "Filter to a specific connection type (for example, 'direct', 'proxy').",
        ),
      }),
    )
    .output(type(SdkVersionDetailsRepSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageSdkVersionsDetails: t.procedure
    .output(type(SdkVersionDetailsRepSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageServersideContexts: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'contextKind?': type('string').describe(
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageServiceConnections: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'connectionType?': type('string').describe(
          'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
        ),
        'relayVersion?': type('string').describe(
          'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'sdkVersion?': type('string').describe(
          'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
        ),
        'sdkType?': type('string').describe(
          'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
        ),
        'sdkAppId?': type('string').describe(
          'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    )
    .output(SeriesListRepFloatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSource: t.procedure
    .input(
      type({
        source: type('string').describe(
          'The source of streaming connections to describe. Must be either `client` or `server`.',
        ),
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
        'tz?': type('string').describe(
          'The timezone to use for breaks between days when returning daily data.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSourceBysdkversion: t.procedure
    .input(
      type({
        source: type('string').describe(
          'The source of streaming connections to describe. Must be either `client` or `server`.',
        ),
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
        'tz?': type('string').describe(
          'The timezone to use for breaks between days when returning daily data.',
        ),
        'sdk?': type('string').describe(
          'If included, this filters the returned series to only those that match this SDK name.',
        ),
        'version?': type('string').describe(
          'If included, this filters the returned series to only those that match this SDK version.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSourceSdkversions: t.procedure
    .input(
      type({
        source: type('string').describe(
          'The source of streaming connections to describe. Must be either `client` or `server`.',
        ),
      }),
    )
    .output(SdkVersionListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageTotalContexts: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'contextKind?': type('string').describe(
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'sdkType?': type('string').describe(
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageTotalMau: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'sdkType?': type('string').describe(
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageVegaAi: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageWarehouseExport: t.procedure
    .input(
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'destinationKind?': type('string').describe(
          'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
        ),
        'destination?': type('string').describe(
          'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
        ),
        'groupBy?': type('string').describe(
          "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    )
    .output(DataExportSeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserSearchProjectKeyEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'q?': type('string').describe(
          'Full-text search for users based on name, first name, last name, e-mail address, or key',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          ),
        'searchAfter?': type('string').describe(
          'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
        ),
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of elements to return per page'),
        'searchAfter?': type('string').describe(
          'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
        ),
      }),
    )
    .output(UsersRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
      }),
    )
    .output(UserRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlags: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
      }),
    )
    .output(UserFlagSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    )
    .output(UserFlagSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        'setting?': type('unknown').describe(
          "The variation value to set for the context. Must match the flag's variation type.",
        ),
        'comment?': type('string').describe('Optional comment describing the change'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        userKey: type('string').describe('The user key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        userKey: type('string').describe('The user key'),
        environmentKey: type('string').describe('The environment key'),
        'comment?': type('string').describe('Optional comment describing the change'),
        instructions: type(InstructionUserRequestSchema)
          .array()
          .describe('The instructions to perform when updating'),
      }),
    )
    .output(ExpiringUserTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Versions: t.procedure.output(VersionsRepSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Webhooks: t.procedure.output(WebhooksSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Webhooks: t.procedure
    .input(WebhookPostSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2WebhooksId: t.procedure
    .input(type({ id: type('string').describe('The ID of the webhook') }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WebhooksId: t.procedure
    .input(type({ id: type('string').describe('The ID of the webhook to delete') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2WebhooksId: t.procedure
    .input(
      type({
        id: type('string').describe('The ID of the webhook to update'),
        body: JSONPatchSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      type({
        'kind?': 'string[]',
        'pre?': 'string',
        'archived?': 'boolean',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'asOf?': 'string',
      }),
    )
    .output(TagsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageDataExportEventsProjectsRanking: t.procedure
    .input(
      type({
        from: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        to: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'source?': 'string',
        'dimension?': 'string',
        'projectKey?': 'string[]',
        'search?': 'string',
        'cursor?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(DataExportProjectRankingRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting: t.procedure
    .input(type({ projectKey: 'string', configKey: 'string' }))
    .output(AIConfigTargetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting: t.procedure
    .input(
      type({
        projectKey: 'string',
        configKey: 'string',
        'comment?': type('string').describe('A comment describing the change'),
        environmentKey: type('string').describe('The environment key'),
        instructions: type('unknown[]').describe('The semantic patch instructions to apply'),
      }),
    )
    .output(AIConfigTargetingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigs: t.procedure
    .input(
      type({
        projectKey: 'string',
        'sort?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'filter?': 'string',
      }),
    )
    .output(AIConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigs: t.procedure
    .input(
      type({
        projectKey: 'string',
        'description?': type('string').describe('A description of the agent config'),
        key: type('string').describe('A unique key for the agent config'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this resource',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this resource',
        ),
        'mode?': type("'agent' | 'completion' | 'judge'").describe('The agent config mode'),
        name: type('string').describe('A human-readable name for the agent config'),
        'tags?': type('string[]').describe('Tags for this resource'),
        'viewKeys?': type('string[]').describe('Keys of the views to add the agent config to'),
        'defaultVariation?': AIConfigVariationPostSchema,
        'evaluationMetricKey?': type('string').describe('Evaluation metric key for this config'),
        'isInverted?': type('boolean').describe(
          "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\n**Required for a custom judge.** A custom judge has `mode` set to `judge` and a `key` that is not a built-in judge key. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`. For a built-in judge key, this field is optional, and the API always uses the built-in direction.\n\nDo not send this field when `mode` is `agent` or `completion`.\n\nThis field is not in the schema's `required` list, because only custom judges need it.\n\nThe API returns a `400` error in these cases:\n- `isInverted is required for a custom judge: ...`: You create a custom judge without this field. Send `true` or `false`.\n- `isInverted is only supported for judge mode`: You send this field and `mode` is `agent` or `completion`. Remove the field, or set `mode` to `judge`.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
        ),
        'defaultThreshold?': type('number').describe(
          "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. Omit it to create the judge with no threshold.\n\nSend this field only when `mode` is `judge`.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: The default variation uses classifier rules.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
        ),
      }),
    )
    .output(AIConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(type({ projectKey: 'string', configKey: 'string' }))
    .output(AIConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(type({ projectKey: 'string', configKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        configKey: 'string',
        'defaultVariationKey?': type('string').describe(
          'Key of the variation this config serves by default',
        ),
        'description?': type('string').describe('A description of the agent config'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this resource',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this resource',
        ),
        'name?': type('string').describe('A human-readable name for the agent config'),
        'tags?': type('string[]').describe('Tags for this resource'),
        'evaluationMetricKey?': type('string').describe('Evaluation metric key for this config'),
        'isInverted?': type('boolean').describe(
          "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\nSend this field only when the agent config's `mode` is `judge`. If you omit it, the current direction does not change. For a built-in judge key, the API always returns the built-in direction. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`.\n\nThe API returns a `400` error in these cases:\n- `isInverted is only supported for judge mode`: You send this field and the agent config's `mode` is `agent` or `completion`. Remove the field.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
        ),
        'defaultThreshold?': type('number').describe(
          "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. If you omit it, the current threshold does not change. To remove the threshold, send `clearDefaultThreshold` instead.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and the agent config's `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: Every active variation of the judge uses classifier rules. Archived variations don't count.\n- `Threshold can't be set and cleared in the same request`: You send this field and `clearDefaultThreshold: true`.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
        ),
        'clearDefaultThreshold?': type('boolean').describe(
          "Set to `true` to remove the judge's threshold. Don't send it with `defaultThreshold`.\n\nThe API returns a `400` error with `Threshold is not supported` when thresholds are not available for your account.\n",
        ),
      }),
    )
    .output(AIConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsConfigKeyVariations: t.procedure
    .input(
      type({
        projectKey: 'string',
        configKey: 'string',
        'classifiers?': type(ClassifierSchema)
          .array()
          .describe(
            'Classifier rules for a judge variation. When this array is non-empty, messages must be empty.\n',
          ),
        'comment?': type('string').describe('Human-readable description of this variation'),
        'description?': type('string').describe(
          'Returns the description for the agent. This is only returned for agent variations.',
        ),
        'instructions?': type('string').describe(
          'Returns the instructions for the agent. This is only returned for agent variations.',
        ),
        key: type('string').describe('A unique key for the variation'),
        'messages?': type(MessageSchema).array().describe('The prompt messages for this variation'),
        'model?': type({}).describe(
          'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        ),
        name: type('string').describe('A human-readable name for the variation'),
        'modelConfigKey?': type('string').describe(
          "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
        ),
        'modelConfigVersion?': type('number.integer >= 1').describe(
          "The exact model config version to set this variation to. Requires modelConfigKey to be\nset, and the version must exist for that model config. When omitted, the variation\nrecords the model config's current (latest) version.\n",
        ),
        'outputFormat?': type('unknown').describe(
          'JSON Schema defining the structured output format for the variation.',
        ),
        'tools?': type(VariationToolPostSchema)
          .array()
          .describe(
            'List of tools to use for this variation. The latest version of the tool will be used.',
          ),
        'toolKeys?': type('string[]').describe(
          'List of tool keys to use for this variation. The latest version of the tool will be used.',
        ),
        'skills?': type(VariationSkillPostSchema)
          .array()
          .describe('List of agent skills to attach to this variation.'),
        'judgeConfiguration?': JudgeConfigurationSchema,
      }),
    )
    .output(AIConfigVariationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(type({ projectKey: 'string', configKey: 'string', variationKey: 'string' }))
    .output(AIConfigVariationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(type({ projectKey: 'string', configKey: 'string', variationKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        configKey: 'string',
        variationKey: 'string',
        'classifiers?': type(ClassifierSchema)
          .array()
          .describe(
            'Replaces classifier rules on a judge variation. An empty array clears them. When this array is\nnon-empty, messages must be empty.\n',
          ),
        'comment?': type('string').describe(
          'Human-readable description of what this patch changes',
        ),
        'description?': type('string').describe(
          'Description for agent when the config is in agent mode.',
        ),
        'instructions?': type('string').describe(
          'Instructions for agent when the config is in agent mode.',
        ),
        'messages?': type(MessageSchema).array().describe('The prompt messages for this variation'),
        'model?': type({}).describe(
          'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        ),
        'modelConfigKey?': type('string').describe(
          "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
        ),
        'modelConfigVersion?': type('number.integer >= 1').describe(
          "The exact model config version to set this variation to. Requires modelConfigKey to be\nset (either in this patch or already on the variation), and the version must exist for\nthat model config. When omitted, the variation keeps the version it is currently set to,\nunless the patch changes modelConfigKey, in which case the variation records the new\nmodel config's current (latest) version.\n",
        ),
        'name?': type('string').describe('A human-readable name for the variation'),
        'outputFormat?': type('unknown').describe(
          'JSON Schema defining the structured output format for the variation.',
        ),
        'published?': type('boolean').describe('Whether to publish this version of the variation'),
        'state?': type("'archived' | 'published'").describe(
          'The state to move the variation to. Omit this field to keep the current state.\n- `archived`: Archive a published variation. You cannot archive a variation that is already archived. You also cannot archive the only variation of an agent config. An agent config itself cannot be archived.\n- `published`: Restore an archived variation. You cannot publish a variation that is already published.\n',
        ),
        'tools?': type(VariationToolPostSchema)
          .array()
          .describe(
            'List of tools to use for this variation. The latest version of the tool will be used.',
          ),
        'toolKeys?': type('string[]').describe(
          'List of tool keys to use for this variation. The latest version of the tool will be used.',
        ),
        'skills?': type(VariationSkillPostSchema)
          .array()
          .describe(
            'List of agent skills to attach to this variation. Replaces the current attachments.',
          ),
        'judgeConfiguration?': JudgeConfigurationSchema,
      }),
    )
    .output(AIConfigVariationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsQuickStats: t.procedure
    .input(type({ projectKey: 'string', env: 'string' }))
    .output(QuickStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetrics: t.procedure
    .input(
      type({
        projectKey: 'string',
        configKey: 'string',
        from: 'number.integer',
        to: 'number.integer',
        env: 'string',
        'contextKind?': 'string',
        'contextKey?': 'string',
        'includeShadow?': 'boolean',
      }),
    )
    .output(MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsByVariation: t.procedure
    .input(
      type({
        projectKey: 'string',
        configKey: 'string',
        from: 'number.integer',
        to: 'number.integer',
        env: 'string',
        'contextKind?': 'string',
        'contextKey?': 'string',
        'includeShadow?': 'boolean',
      }),
    )
    .output(MetricsByVariationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted: t.procedure
    .input(
      type({
        projectKey: 'string',
        keys: type('string[]').describe(
          'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
        ),
      }),
    )
    .output(RestrictedModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted: t.procedure
    .input(
      type({
        projectKey: 'string',
        keys: type('string[]').describe(
          'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigs: t.procedure
    .input(
      type({
        projectKey: 'string',
        'restricted?': 'boolean',
        'sort?': 'string',
        'filter?': 'string',
      }),
    )
    .output(type(ModelConfigSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsModelConfigs: t.procedure
    .input(
      type({
        projectKey: 'string',
        name: type('string').describe('Human readable name of the model'),
        key: type('string').describe(
          'Unique key for the model config in the project, in the format `Provider.model-id`. Config variations reject other formats. Keys of global catalog models are reserved.',
        ),
        id: type('string').describe(
          "Model ID that the provider's API uses. Cannot be changed after creation.",
        ),
        'maintainerId?': type('string').describe(
          'The member ID of the maintainer. Not applied on create. To set the maintainer, update the model config after you create it.',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains the model config. Not applied on create. To set the maintainer, update the model config after you create it.',
        ),
        'icon?': type('string').describe('Icon for the model'),
        'provider?': type('string').describe(
          'Provider for the model. Use the provider prefix of `key`. Cannot be changed after creation.',
        ),
        'params?': type({}).describe(
          'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        ),
        'customParams?': type({}).describe(
          'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        ),
        'tags?': type('string[]').describe('Tags for the model config'),
        'costPerInputToken?': type('number').describe('Cost per input token in USD'),
        'costPerOutputToken?': type('number').describe('Cost per output token in USD'),
        'costPerCachedInputToken?': type('number').describe('Cost per cached input token in USD'),
      }),
    )
    .output(ModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      type({ projectKey: 'string', modelConfigKey: 'string', 'version?': 'number.integer >= 0' }),
    )
    .output(ModelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(type({ projectKey: 'string', modelConfigKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        modelConfigKey: 'string',
        'id?': type('string').describe(
          'Immutable provider model identifier. To use a different model identifier, create a new model config.',
        ),
        'provider?': type('string').describe(
          'Immutable model provider. To use a different provider, create a new model config.',
        ),
        'name?': type('string').describe('Human-readable name of the model'),
        'costPerInputToken?': type('number').describe('Cost per input token in USD'),
        'costPerOutputToken?': type('number').describe('Cost per output token in USD'),
        'costPerCachedInputToken?': type('number').describe('Cost per cached input token in USD'),
        'params?': type({}).describe(
          'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        ),
        'customParams?': type({}).describe(
          'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
        ),
        'tags?': type('string[]').describe('Tags for the model config. Replaces the current tags.'),
        'maintainerId?': type('string').describe(
          'The member ID of the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both. An empty string removes the maintainer.',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team to set as the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both.',
        ),
      }),
    )
    .output(ModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyVersions: t.procedure
    .input(
      type({
        projectKey: 'string',
        modelConfigKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(ModelConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiTools: t.procedure
    .input(
      type({
        projectKey: 'string',
        'sort?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'filter?': 'string',
      }),
    )
    .output(AIToolsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiTools: t.procedure
    .input(
      type({
        projectKey: 'string',
        key: type('string').describe('A unique key for the tool'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this resource',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this resource',
        ),
        'description?': type('string').describe('A description of the tool'),
        schema: type({}).describe("JSON Schema defining the tool's parameters for LLM consumption"),
        'customParameters?': type({}).describe(
          'Custom metadata and configuration for application-level use (not sent to LLM)',
        ),
        'tags?': type('string[]').describe(
          'Tags for the tool. Tags can be used in custom role policies.',
        ),
      }),
    )
    .output(AIToolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKeyVersions: t.procedure
    .input(
      type({
        projectKey: 'string',
        toolKey: 'string',
        'sort?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(AIToolsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKeyReferences: t.procedure
    .input(
      type({
        projectKey: 'string',
        toolKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(ToolReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(type({ projectKey: 'string', toolKey: 'string' }))
    .output(AIToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(type({ projectKey: 'string', toolKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        toolKey: 'string',
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this resource',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this resource',
        ),
        'description?': type('string').describe('A description of the tool'),
        'schema?': type({}).describe(
          "JSON Schema defining the tool's parameters for LLM consumption",
        ),
        'customParameters?': type({}).describe(
          'Custom metadata and configuration for application-level use (not sent to LLM)',
        ),
        'tags?': type('string[]').describe(
          'Replaces the tags on the tool. Tags can be used in custom role policies.',
        ),
      }),
    )
    .output(AIToolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippets: t.procedure
    .input(
      type({
        projectKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'filter?': 'string',
      }),
    )
    .output(PromptSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsPromptSnippets: t.procedure
    .input(
      type({
        projectKey: 'string',
        key: type('string').describe('A unique key for the prompt snippet'),
        name: type('string').describe('A human-readable name for the prompt snippet'),
        'description?': type('string').describe('A description of the prompt snippet'),
        text: type('string').describe('The text content of the prompt snippet'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this resource',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this resource',
        ),
        'tags?': type('string[]').describe('Tags for this resource'),
      }),
    )
    .output(PromptSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(type({ projectKey: 'string', snippetKey: 'string' }))
    .output(PromptSnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(type({ projectKey: 'string', snippetKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        snippetKey: 'string',
        'name?': type('string').describe('A human-readable name for the prompt snippet'),
        'description?': type('string').describe('A description of the prompt snippet'),
        'text?': type('string').describe('The text content of the prompt snippet'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this resource',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this resource',
        ),
        'tags?': type('string[]').describe('Tags for this resource'),
      }),
    )
    .output(PromptSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyReferences: t.procedure
    .input(
      type({
        projectKey: 'string',
        snippetKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(SnippetReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyVersions: t.procedure
    .input(
      type({
        projectKey: 'string',
        snippetKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(PromptSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkills: t.procedure
    .input(
      type({
        projectKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(AgentSkillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsSkills: t.procedure
    .input(
      type({
        projectKey: 'string',
        key: type('string').describe(
          "A unique key for the agent skill. The key must match `^[a-z0-9][a-z0-9-]*$`: it can only contain lowercase letters, numbers, or '-', and must start with a lowercase letter or number. The key can be at most 64 characters, and Windows reserved file names (`con`, `prn`, `aux`, `nul`, `com0`-`com9`, and `lpt0`-`lpt9`) aren't allowed.",
        ),
        name: type('string').describe('Human-readable name of the agent skill.'),
        'description?': type('string').describe(
          'Human-readable description of what the agent skill does.',
        ),
        markdown: type('string').describe('The verbatim SKILL.md content of the agent skill'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this resource',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this resource',
        ),
        'tags?': type('string[]').describe(
          'Tags for the agent skill. Tags can be used in custom role policies.',
        ),
        'tools?': type(SkillToolRefSchema)
          .array()
          .describe(
            'AI tools in the same project to pin to the agent skill, in the order they reach the agent. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
          ),
      }),
    )
    .output(AgentSkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(type({ projectKey: 'string', skillKey: 'string' }))
    .output(AgentSkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(type({ projectKey: 'string', skillKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        skillKey: 'string',
        'name?': type('string').describe('Human-readable name of the agent skill.'),
        'description?': type('string').describe(
          'Human-readable description of what the agent skill does.',
        ),
        'markdown?': type('string').describe('The verbatim SKILL.md content of the agent skill'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this resource',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this resource',
        ),
        'tags?': type('string[]').describe(
          'Replaces the tags on the agent skill. Tags can be used in custom role policies. Changing only the tags does not create a new version.',
        ),
        'tools?': type(SkillToolRefSchema)
          .array()
          .describe(
            'Replaces the AI tools pinned to the agent skill, in the order they reach the agent. Leave it out to keep the current tools, or send an empty array to remove them all. A change to the tools or their order creates a new version. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
          ),
      }),
    )
    .output(AgentSkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyReferences: t.procedure
    .input(
      type({
        projectKey: 'string',
        skillKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(AgentSkillReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyVersions: t.procedure
    .input(
      type({
        projectKey: 'string',
        skillKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(AgentSkillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentGraphs: t.procedure
    .input(
      type({
        projectKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'filter?': 'string',
      }),
    )
    .output(AgentGraphsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentGraphs: t.procedure
    .input(
      type({
        projectKey: 'string',
        key: type('string').describe('A unique key for the agent graph'),
        name: type('string').describe('A human-readable name for the agent graph'),
        'description?': type('string').describe('A description of the agent graph'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this agent graph',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this agent graph',
        ),
        'rootConfigKey?': type('string').describe(
          'The config key of the root node. A missing root implies a newly created graph with metadata only.',
        ),
        'edges?': type(AgentGraphEdgePostSchema)
          .array()
          .describe(
            'The edges in the graph. If edges or rootConfigKey is present, both must be present.',
          ),
      }),
    )
    .output(AgentGraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(type({ projectKey: 'string', graphKey: 'string' }))
    .output(AgentGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(type({ projectKey: 'string', graphKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        graphKey: 'string',
        'name?': type('string').describe('A human-readable name for the agent graph'),
        'description?': type('string').describe('A description of the agent graph'),
        'maintainerId?': type('string').describe(
          'The ID of the member who maintains this agent graph. Pass an empty string to remove maintainer.',
        ),
        'maintainerTeamKey?': type('string').describe(
          'The key of the team that maintains this agent graph. Pass an empty string to remove maintainer.',
        ),
        'rootConfigKey?': type('string').describe(
          'The config key of the root node. If present, edges must also be present.',
        ),
        'edges?': type(AgentGraphEdgeSchema)
          .array()
          .describe(
            'The edges in the graph. If present, rootConfigKey must also be present. Replaces all existing edges.',
          ),
      }),
    )
    .output(AgentGraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizations: t.procedure
    .input(
      type({
        projectKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'filter?': 'string',
      }),
    )
    .output(AgentOptimizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentOptimizations: t.procedure
    .input(
      type({
        projectKey: 'string',
        key: type('string').describe('A unique key for the agent optimization'),
        aiConfigKey: type('string').describe('The key of the agent config to optimize'),
        maxAttempts: type('number.integer').describe('The maximum number of attempts'),
        'modelChoices?': type('string[]').describe('The models to try'),
        judgeModel: type('string').describe('The model used to judge responses'),
        'variableChoices?': type('unknown[]').describe('Sets of prompt variable values to try'),
        'acceptanceStatements?': type(AgentOptimizationAcceptanceStatementSchema)
          .array()
          .describe('Statements a response must satisfy to pass'),
        'judges?': type(AgentOptimizationJudgeSchema)
          .array()
          .describe('Judges that score each response'),
        'userInputOptions?': type('string[]').describe('User inputs to test with'),
        'groundTruthResponses?': type('string[]').describe('Expected responses to compare against'),
        'metricKey?': type('string').describe('The key of the metric to optimize'),
        'tokenLimit?': type('number.integer').describe('The maximum number of tokens to use'),
        'variationKey?': type('string').describe('The key of the variation to start from'),
        'label?': type('string').describe('A label for the optimization'),
        'latencyOptimization?': type('boolean').describe('Whether to optimize for lower latency'),
        'tokenOptimization?': type('boolean').describe('Whether to optimize for lower token use'),
        'autoCommit?': type('boolean').describe(
          'Whether to save the best result as a new variation automatically',
        ),
      }),
    )
    .output(AgentOptimizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(type({ projectKey: 'string', optimizationKey: 'string' }))
    .output(AgentOptimizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(type({ projectKey: 'string', optimizationKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        optimizationKey: 'string',
        'maxAttempts?': type('number.integer').describe('The maximum number of attempts'),
        'modelChoices?': type('string[]').describe('The models to try'),
        'judgeModel?': type('string').describe('The model used to judge responses'),
        'variableChoices?': type('unknown[]').describe('Sets of prompt variable values to try'),
        'acceptanceStatements?': type(AgentOptimizationAcceptanceStatementSchema)
          .array()
          .describe('Statements a response must satisfy to pass'),
        'judges?': type(AgentOptimizationJudgeSchema)
          .array()
          .describe('Judges that score each response'),
        'userInputOptions?': type('string[]').describe('User inputs to test with'),
        'groundTruthResponses?': type('string[]').describe('Expected responses to compare against'),
        'metricKey?': type('string').describe('The key of the metric to optimize'),
        'tokenLimit?': type('number.integer').describe('The maximum number of tokens to use'),
        'variationKey?': type('string').describe('The key of the variation to start from'),
        'label?': type('string').describe('A label for the optimization'),
        'latencyOptimization?': type('boolean').describe('Whether to optimize for lower latency'),
        'tokenOptimization?': type('boolean').describe('Whether to optimize for lower token use'),
        'autoCommit?': type('boolean').describe(
          'Whether to save the best result as a new variation automatically',
        ),
      }),
    )
    .output(AgentOptimizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults: t.procedure
    .input(
      type({
        projectKey: 'string',
        optimizationKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults: t.procedure
    .input(
      type({
        projectKey: 'string',
        optimizationKey: 'string',
        runId: type('string.uuid').describe('The ID of the run this result belongs to'),
        agentOptimizationVersion: type('number.integer').describe(
          'The version of the agent optimization used',
        ),
        iteration: type('number.integer').describe('The iteration number within the run'),
        instructions: type('string').describe('The instructions used for this attempt'),
        userInput: type('string').describe('The user input used for this attempt'),
        'parameters?': type('unknown').describe('The model parameters used for this attempt'),
      }),
    )
    .output(AgentOptimizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyAllResults: t.procedure
    .input(
      type({
        projectKey: 'string',
        optimizationKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRuns: t.procedure
    .input(
      type({
        projectKey: 'string',
        optimizationKey: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(AgentOptimizationRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunId: t.procedure
    .input(type({ projectKey: 'string', optimizationKey: 'string', runId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdResults: t.procedure
    .input(type({ projectKey: 'string', optimizationKey: 'string', runId: 'string.uuid' }))
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsResultId: t.procedure
    .input(
      type({
        projectKey: 'string',
        optimizationKey: 'string',
        resultId: 'string.uuid',
        'status?': AgentOptimizationResultStatusSchema,
        'activity?': AgentOptimizationResultActivitySchema,
        'completionResponse?': type('string').describe('The model response'),
        'variation?': type('unknown').describe('The variation that was tested'),
        'scores?': type('unknown').describe('The scores for the response'),
        'generationTokens?': type('unknown').describe('Token usage for generating the response'),
        'evaluationTokens?': type('unknown').describe('Token usage for judging the response'),
        'generationLatency?': type('number.integer').describe(
          'How long the response took to generate',
        ),
        'evaluationLatencies?': type('unknown').describe('How long each evaluation took'),
        'createdVariationKey?': type('string').describe(
          'The key of the variation created from this result',
        ),
      }),
    )
    .output(AgentOptimizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Announcements: t.procedure
    .input(
      type({
        'status?': "'active' | 'inactive' | 'scheduled'",
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(GetAnnouncementsPublic200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Announcements: t.procedure
    .input(CreateAnnouncementBodySchema)
    .output(AnnouncementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AnnouncementsAnnouncementId: t.procedure
    .input(type({ announcementId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AnnouncementsAnnouncementId: t.procedure
    .input(type({ announcementId: 'string', body: AnnouncementJSONPatchSchema }))
    .output(AnnouncementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequestsProjectsProjectKeySettings: t.procedure
    .input(
      type({
        projectKey: 'string',
        'environmentKey?': 'string',
        'resourceKind?': 'string',
        'expand?': 'string',
      }),
    )
    .output(ApprovalRequestSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalRequestsProjectsProjectKeySettings: t.procedure
    .input(
      type({
        projectKey: 'string',
        'autoApplyApprovedChanges?': type('boolean | null').describe(
          'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.\n',
        ),
        'bypassApprovalsForPendingChanges?': type('boolean').describe(
          'Whether to skip approvals for pending changes',
        ),
        'canApplyDeclinedChanges?': type('boolean').describe(
          'Allow applying the change as long as at least one person has approved',
        ),
        'canReviewOwnRequest?': type('boolean').describe(
          'Allow someone who makes an approval request to apply their own change',
        ),
        environmentKey: 'string',
        'minNumApprovals?': type('number.integer').describe(
          'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.\n',
        ),
        'required?': type('boolean').describe('If approvals are required for this environment'),
        'requiredApprovalTags?': type('string[]').describe(
          'Require approval only on flags with the provided tags. Otherwise all flags will require approval.\n',
        ),
        resourceKind: 'string',
        'serviceConfig?': type('unknown').describe('Arbitrary service-specific configuration'),
        'serviceKind?': type('string').describe('Which service to use for managing approvals'),
        'serviceKindConfigurationId?': type('string | null').describe(
          'Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.\n',
        ),
      }),
    )
    .output(ApprovalRequestSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViews: t.procedure
    .input(
      type({
        projectKey: 'string',
        'sort?': "'key' | 'name' | 'updatedAt'",
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'filter?': 'string',
        'expand?': type(
          "'flagsSummary' | 'segmentsSummary' | 'metricsSummary' | 'aiConfigsSummary' | 'resourceSummary'",
        ).array(),
      }),
    )
    .output(ViewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyViews: t.procedure
    .input(
      type({
        projectKey: 'string',
        key: type('string').describe(
          'Unique key for the view within the account/project. The key is converted to lowercase when the view is created, so use the lowercase form to reference the view afterward.',
        ),
        name: type('string').describe('Human-readable name for the view'),
        'description?': type('string').describe('Optional detailed description of the view'),
        'maintainerId?': type('string').describe(
          'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
        ),
        'maintainerTeamKey?': type('string').describe(
          'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
        ),
        'tags?': type('string[]').describe('Tags associated with this view'),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        viewKey: 'string',
        'sort?': "'key' | 'name' | 'updatedAt'",
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'filter?': 'string',
        'expand?': type(
          "'allFlags' | 'allSegments' | 'allMetrics' | 'allAIConfigs' | 'allResources' | 'maintainer' | 'flagsSummary' | 'segmentsSummary' | 'metricsSummary' | 'aiConfigsSummary' | 'resourceSummary'",
        ).array(),
      }),
    )
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(type({ projectKey: 'string', viewKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        viewKey: 'string',
        'name?': type('string').describe('Human-readable name for the view'),
        'description?': type('string').describe('Optional detailed description of the view'),
        'maintainerId?': type('string').describe(
          'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
        ),
        'maintainerTeamKey?': type('string').describe(
          'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
        ),
        'tags?': type('string[]').describe('Tags associated with this view'),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType: t.procedure
    .input(
      type({
        projectKey: 'string',
        viewKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
        body: ViewLinkRequestSchema,
      }),
    )
    .output(LinkResourceSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType: t.procedure
    .input(
      type({
        projectKey: 'string',
        viewKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
        body: ViewLinkRequestSchema,
      }),
    )
    .output(UnlinkResourceSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewsViewKeyLinkedResourceType: t.procedure
    .input(
      type({
        projectKey: 'string',
        viewKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': "'linkedAt' | 'name'",
        'query?': 'string',
        'filter?': 'string',
        'expand?': type("'maintainer' | 'resourceDetails'").array(),
      }),
    )
    .output(ViewLinkedResourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewAssociationsResourceTypeResourceKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
        resourceKey: 'string',
        'environmentId?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(ViewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases: t.procedure
    .input(
      type({
        projectKey: 'string',
        flagKey: 'string',
        environmentKey: 'string',
        'filter?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        '_snapshot?': 'string',
      }),
    )
    .output(EnvironmentReleaseCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases: t.procedure
    .input(
      type({
        projectKey: 'string',
        flagKey: 'string',
        environmentKey: 'string',
        'beforeRuleId?': type('string').describe(
          'Insert the newly created rule or phase rules before this rule. If\nomitted, append them to the end of the rule list.\n',
        ),
        originalVariationId: type('string.uuid').describe(
          'ID of the variation the release starts from. The release\ngradually moves traffic from it to the target variation, and\nmoves traffic back to it if the release reverts.\n',
        ),
        targetVariationId: type('string.uuid').describe(
          'ID of the variation being released. The release gradually moves\ntraffic to it from the original variation, and moves traffic back\nto the original variation if the release reverts.\n',
        ),
        'releasePlanKey?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Key of an environment release plan in this environment. The plan\nsupplies `randomizationUnit`, `phases`, `metrics`, `advancementMode`,\nand `cleanupBehavior`, so omit them. Omit this field to configure\nthe release inline.\n',
          ),
        'randomizationUnit?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Key of an existing, non-archived context kind in the project that\nthe release randomizes on, such as `user`. Each phase\'s rule must\ninclude the clause `{"contextKind": "<unit>", "attribute": "kind",\n"op": "in", "values": ["<unit>"]}`. Required unless `releasePlanKey`\nis set.\n',
          ),
        'advancementMode?': EnvironmentReleaseAdvancementModeSchema.describe(
          'How the release moves between phases. Required when `phases` has\nmore than one entry; a single-phase release ignores it and may omit it.\nOmit when `releasePlanKey` is set.\n',
        ),
        'phases?': type(type(EnvironmentReleasePhaseInputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Ordered phases of the release. Required unless `releasePlanKey` is set.'),
        'metrics?': type(EnvironmentReleaseMetricInputSchema)
          .array()
          .describe(
            "Metrics shared by every phase. Omit or pass an empty array for a\nprogressive release. Metric groups cannot be listed inline; a\nrelease plan's metric groups expand into their member metrics at\nstart. Omit when `releasePlanKey` is set.\n",
          ),
        'bypassHealthChecks?': type(ReleaseHealthCheckKindSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Health check kinds that do not block this request. LaunchDarkly\nstill runs and enforces every health check kind not listed here.\n',
          ),
        'cleanupBehavior?': CleanupBehaviorSchema.describe(
          'What happens to the release rules after the release completes. Omit\nfor `leave_rules_in_place`. Omit when `releasePlanKey` is set.\n',
        ),
        'comment?': type('string').describe(
          "Optional comment written to the flag's audit-log entry.",
        ),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseId: t.procedure
    .input(
      type({
        projectKey: 'string',
        flagKey: 'string',
        environmentKey: 'string',
        releaseId: 'string.uuid',
        'expand?': type("'metrics'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdStop: t.procedure
    .input(
      type({
        projectKey: 'string',
        flagKey: 'string',
        environmentKey: 'string',
        releaseId: 'string.uuid',
        resolution: EnvironmentReleaseResolutionSchema,
        'comment?': type('string').describe(
          "Optional comment written to the flag's audit-log entry.",
        ),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        'filter?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(EnvironmentReleasePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable name for this release plan'),
        key: type('string')
          .and(/^[a-zA-Z0-9][._\-a-zA-Z0-9]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "Unique key identifying this release plan within the project. Immutable once created. Unique only among active (non-deleted) plans — a soft-deleted plan's key can be reused by a new plan.",
          ),
        'description?': type('string').describe(
          "Human-readable description of this release plan's purpose",
        ),
        'releaseMethod?': type("'progressive_release'").describe(
          'Discriminates which nested config object is required',
        ),
        progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', releasePlanKey: 'string' }))
    .output(EnvironmentReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        releasePlanKey: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Human-readable name for this release plan'),
        'version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            "Optional. The plan version this request was based on, from a previous read. Plans start at version 1. When present it must match the plan's current version — on mismatch the request is rejected with 409 and no changes are applied, so a stale copy can't silently overwrite a concurrent edit. When omitted, the plan's version is not checked.",
          ),
        'description?': type('string').describe(
          "Human-readable description of this release plan's purpose",
        ),
        'releaseMethod?': type("'progressive_release'").describe(
          'Discriminates which nested config object is required',
        ),
        progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', releasePlanKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string' }))
    .output(EnvironmentReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Key of the release plan to set as the environment's default"),
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagReleasePlans: t.procedure
    .input(
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 50',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(ListFlagReleasePlansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagReleasePlans: t.procedure
    .input(
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        body: CreateFlagReleasePlanRequestSchema,
      }),
    )
    .output(FlagReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        planKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(FlagReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        planKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        body: PutFlagReleasePlanRequestSchema,
      }),
    )
    .output(FlagReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        planKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string' }))
    .output(SegmentScheduledChangesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        segmentKey: 'string',
        executionDate: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'comment?': type('string').describe('Optional comment describing the scheduled change'),
        instructions: type(SegmentInstructionSchema)
          .array()
          .describe('The segment semantic patch instructions to apply on the execution date'),
      }),
    )
    .output(SegmentScheduledChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string', id: 'string' }),
    )
    .output(SegmentScheduledChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string', id: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        segmentKey: 'string',
        id: 'string',
        'executionDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'comment?': type('string').describe(
          'The new comment describing the scheduled change. Leave out to keep the current comment, or send an empty string to clear it.',
        ),
      }),
    )
    .output(SegmentScheduledChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountIpAllowlist: t.procedure
    .input(type({ 'search?': 'string', 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(IpAllowlistResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountIpAllowlist: t.procedure
    .input(CreateIpAllowlistEntryRequestSchema)
    .output(IpAllowlistEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AccountIpAllowlist: t.procedure
    .input(PatchIpAllowlistConfigRequestSchema)
    .output(IpAllowlistResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AccountIpAllowlistId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2AccountIpAllowlistId: t.procedure
    .input(type({ id: 'string', description: 'string' }))
    .output(IpAllowlistEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeySdkKeys: t.procedure
    .input(
      type({
        projectKey: 'string',
        'filter?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'expand?': 'string',
        'sort?': "'createdAt' | '-createdAt' | 'environmentKey'",
      }),
    )
    .output(SdkKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        'filter?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': "'createdAt' | '-createdAt'",
      }),
    )
    .output(SdkKeysForGetSdkKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        'kind?': type("'sdk' | 'mobile'").describe(
          'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile). Defaults to "sdk" when not explicitly defined.',
        ),
        key: type('string').describe('The user-defined key of the SDK key.'),
        name: type('string').describe('The human-readable name of the SDK key.'),
        'description?': type('string').describe('The optional description of the SDK key.'),
        'expiry?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'viewKeys?': type('string[]').describe('List of view keys to associate with the SDK key.'),
      }),
    )
    .output(SdkKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' }))
    .output(SdkKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        sdkKeyKey: 'string',
        'version?': 'number.integer',
        'name?': type('string').describe('(Optional)The human-readable name of the SDK key.'),
        'description?': type('string').describe('(Optional) The description of the SDK key.'),
        'expiry?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SdkKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyViews: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        sdkKeyKey: 'string',
        'expand?': 'string',
        viewKeys: type('string[]').describe(
          'The complete target list of view keys to associate with this SDK key. An empty array removes all views from the SDK key.',
        ),
      }),
    )
    .output(SdkKeyForPutSdkKeyViewsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 50',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(AdaptiveTriggersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        name: 'string',
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: 'string',
        triggerSource: ObservabilityAlertSourceSchema,
        task: AdaptiveTriggerTaskSchema,
      }),
    )
    .output(AdaptiveTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }))
    .output(AdaptiveTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(
      type({
        projectKey: 'string',
        environmentKey: 'string',
        triggerID: 'string.uuid',
        'name?': 'string',
        'task?': AdaptiveTriggerTaskSchema,
      }),
    )
    .output(AdaptiveTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDEnable: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDDisable: t.procedure
    .input(type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsDeploymentsFrequency: t.procedure
    .input(
      type({
        'projectKey?': type('string').describe('The project key'),
        'environmentKey?': type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bucketType?': type('string').describe(
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
        ),
        'bucketMs?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          ),
        'groupBy?': type('string').describe('Options: `application`, `kind`'),
        'expand?': type('string').describe('Options: `metrics`'),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsFlagsStale: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'groupBy?': type('string').describe('Property to group results by. Options: `maintainer`'),
        'maintainerId?': type('string').describe(
          'Comma-separated list of individual maintainers to filter results.',
        ),
        'maintainerTeamKey?': type('string').describe(
          'Comma-separated list of team maintainer keys to filter results.',
        ),
        'expand?': type('string').describe('Options: `metrics`'),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsFlagsStatus: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsLeadTime: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'environmentKey?': type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'from?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
        'to?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is now.'),
        'bucketType?': type('string').describe(
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
        ),
        'bucketMs?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          ),
        'groupBy?': type('string').describe('Options: `application`, `stage`. Default: `stage`.'),
        'expand?': type('string').describe('Options: `metrics`, `percentiles`.'),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsReleasesFrequency: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'hasExperiments?': type('boolean').describe(
          'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
        ),
        'global?': type('string').describe(
          'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
        ),
        'groupBy?': type('string').describe('Property to group results by. Options: `impact`'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bucketType?': type('string').describe(
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
        ),
        'bucketMs?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          ),
        'expand?': type('string').describe('Options: `metrics`'),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EngineeringInsightsDeploymentEvents: t.procedure
    .input(PostDeploymentEventInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsDeployments: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of deployments to return. Default is 20. Maximum allowed is 100.'),
        'expand?': type('string').describe(
          'Expand properties in response. Options: `pullRequests`, `flagReferences`',
        ),
        'from?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
        'to?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is now.'),
        'after?': type('string').describe('Identifier used for pagination'),
        'before?': type('string').describe('Identifier used for pagination'),
        'kind?': type('string').describe('The deployment kind'),
        'status?': type('string').describe('The deployment status'),
      }),
    )
    .output(DeploymentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsDeploymentsDeploymentID: t.procedure
    .input(
      type({
        deploymentID: type('string').describe('The deployment ID'),
        'expand?': type('string').describe(
          'Expand properties in response. Options: `pullRequests`, `flagReferences`',
        ),
      }),
    )
    .output(DeploymentRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2EngineeringInsightsDeploymentsDeploymentID: t.procedure
    .input(
      type({ deploymentID: type('string').describe('The deployment ID'), body: JSONPatchSchema }),
    )
    .output(DeploymentRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsFlagEvents: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'query?': type('string').describe('Filter events by flag key'),
        'impactSize?': type('string').describe(
          'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
        ),
        'hasExperiments?': type('boolean').describe(
          'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
        ),
        'global?': type('string').describe(
          'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
        ),
        'expand?': type('string').describe('Expand properties in response. Options: `experiments`'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of deployments to return. Default is 20. Maximum allowed is 100.'),
        'from?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
        'to?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is now.'),
        'after?': type('string').describe('Identifier used for pagination'),
        'before?': type('string').describe('Identifier used for pagination'),
      }),
    )
    .output(FlagEventCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EngineeringInsightsInsightsGroup: t.procedure
    .input(PostInsightGroupParamsSchema)
    .output(InsightGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsGroups: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
          ),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
        ),
        'query?': type('string').describe('Filter list of insights groups by name.'),
        'expand?': type('string').describe('Options: `scores`, `environment`, `metadata`'),
      }),
    )
    .output(InsightGroupCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      type({
        insightGroupKey: type('string').describe('The insight group key'),
        'expand?': type('string').describe('Options: `scores`, `environment`'),
      }),
    )
    .output(InsightGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(type({ insightGroupKey: type('string').describe('The insight group key') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      type({
        insightGroupKey: type('string').describe('The insight group key'),
        body: JSONPatchSchema,
      }),
    )
    .output(InsightGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsScores: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
      }),
    )
    .output(InsightScoresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsPullRequests: t.procedure
    .input(
      type({
        projectKey: type('string').describe('The project key'),
        'environmentKey?': type('string').describe(
          "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
        ),
        'applicationKey?': type('string').describe(
          'Filter the results to pull requests deployed to a comma separated list of applications',
        ),
        'status?': type('string').describe(
          'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
        ),
        'query?': type('string').describe('Filter list of pull requests by title or author'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
          ),
        'expand?': type('string').describe(
          'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
        ),
        'sort?': type('string').describe(
          'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
        ),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type('string').describe('Identifier used for pagination'),
        'before?': type('string').describe('Identifier used for pagination'),
      }),
    )
    .output(PullRequestCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsRepositories: t.procedure
    .input(
      type({
        'expand?': type('string').describe('Expand properties in response. Options: `projects`'),
      }),
    )
    .output(InsightsRepositoryCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2EngineeringInsightsRepositoriesProjects: t.procedure
    .input(InsightsRepositoryProjectMappingsSchema)
    .output(InsightsRepositoryProjectCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EngineeringInsightsRepositoriesRepositoryKeyProjectsProjectKey: t.procedure
    .input(
      type({
        repositoryKey: type('string').describe('The repository key'),
        projectKey: type('string').describe('The project key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
