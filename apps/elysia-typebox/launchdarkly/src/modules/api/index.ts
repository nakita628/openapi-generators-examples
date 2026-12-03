import { Elysia, t } from 'elysia'
import {
  AIConfigSchema,
  AIConfigDependencySchema,
  AIConfigPatchSchema,
  AIConfigPostSchema,
  AIConfigRepSchema,
  AIConfigTargetingSchema,
  AIConfigTargetingDefaultsSchema,
  AIConfigTargetingEnvironmentSchema,
  AIConfigTargetingEnvironmentFallthroughSchema,
  AIConfigTargetingEnvironmentFallthroughRolloutSchema,
  AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocationSchema,
  AIConfigTargetingEnvironmentFallthroughRolloutVariationSchema,
  AIConfigTargetingEnvironmentRuleSchema,
  AIConfigTargetingEnvironmentRuleClauseSchema,
  AIConfigTargetingEnvironmentTargetSchema,
  AIConfigTargetingPatchSchema,
  AIConfigTargetingVariationSchema,
  AIConfigTargetingVariationBooleanSchema,
  AIConfigTargetingVariationJSONSchema,
  AIConfigTargetingVariationNumberSchema,
  AIConfigTargetingVariationStringSchema,
  AIConfigTargetingVariationValueSchema,
  AIConfigVariationSchema,
  AIConfigVariationPatchSchema,
  AIConfigVariationPostSchema,
  AIConfigVariationsResponseSchema,
  AIConfigMaintainerSchema,
  AIConfigsSchema,
  AIConfigsSummarySchema,
  AIToolSchema,
  AIToolPatchSchema,
  AIToolPostSchema,
  AIToolsSchema,
  AccessSchema,
  AccessAllowedReasonSchema,
  AccessAllowedRepSchema,
  AccessDeniedSchema,
  AccessDeniedReasonSchema,
  AccessTokenPostSchema,
  ActionIdentifierSchema,
  ActionInputSchema,
  ActionOutputSchema,
  ActionSpecifierSchema,
  AdaptiveTriggerSchema,
  AdaptiveTriggerInstructionSchema,
  AdaptiveTriggerResourceKindSchema,
  AdaptiveTriggerTaskSchema,
  AdaptiveTriggersSchema,
  AdaptiveTriggersPaginatedLinksSchema,
  AgentGraphSchema,
  AgentGraphEdgeSchema,
  AgentGraphEdgePostSchema,
  AgentGraphPatchSchema,
  AgentGraphPostSchema,
  AgentGraphMaintainerSchema,
  AgentGraphsSchema,
  AgentOptimizationSchema,
  AgentOptimizationAcceptanceStatementSchema,
  AgentOptimizationJudgeSchema,
  AgentOptimizationPatchSchema,
  AgentOptimizationPostSchema,
  AgentOptimizationResultSchema,
  AgentOptimizationResultActivitySchema,
  AgentOptimizationResultPatchSchema,
  AgentOptimizationResultPostSchema,
  AgentOptimizationResultStatusSchema,
  AgentOptimizationResultsSchema,
  AgentOptimizationRunSchema,
  AgentOptimizationRunsSchema,
  AgentOptimizationsSchema,
  AgentSkillSchema,
  AgentSkillPatchSchema,
  AgentSkillPostSchema,
  AgentSkillReferenceSchema,
  AgentSkillReferencesSchema,
  AgentSkillsSchema,
  AiConfigsAccessSchema,
  AiConfigsAccessAllowedReasonSchema,
  AiConfigsAccessAllowedRepSchema,
  AiConfigsAccessDeniedSchema,
  AiConfigsAccessDeniedReasonSchema,
  AiConfigsExperimentEnabledPeriodRepSchema,
  AiConfigsExperimentEnvironmentSettingRepSchema,
  AiConfigsExperimentInfoRepSchema,
  AiConfigsFilterSchema,
  AiConfigsLegacyExperimentRepSchema,
  AiConfigsLinkSchema,
  AiConfigsMaintainerTeamSchema,
  AiConfigsMemberSummarySchema,
  AiConfigsMetricDataSourceRefRepSchema,
  AiConfigsMetricDenominatorRepSchema,
  AiConfigsMetricEventDefaultRepSchema,
  AiConfigsMetricListingRepSchema,
  AiConfigsModificationSchema,
  AllVariationsSummarySchema,
  AnalysisConfigInputSchema,
  AnalysisConfigRepSchema,
  AnnouncementAccessSchema,
  AnnouncementAccessAllowedReasonSchema,
  AnnouncementAccessAllowedRepSchema,
  AnnouncementAccessDeniedSchema,
  AnnouncementAccessDeniedReasonSchema,
  AnnouncementAccessRepSchema,
  AnnouncementJSONPatchSchema,
  AnnouncementLinkSchema,
  AnnouncementPaginatedLinksSchema,
  AnnouncementPatchOperationSchema,
  AnnouncementResponseSchema,
  AnnouncementResponseLinksSchema,
  ApplicationCollectionRepSchema,
  ApplicationFlagCollectionRepSchema,
  ApplicationMaintainerRepSchema,
  ApplicationRepSchema,
  ApplicationVersionRepSchema,
  ApplicationVersionsCollectionRepSchema,
  ApprovalRequestResponseSchema,
  ApprovalRequestServiceKindSchema,
  ApprovalRequestSettingSchema,
  ApprovalRequestSettingWithEnvsSchema,
  ApprovalRequestSettingsSchema,
  ApprovalRequestSettingsPatchSchema,
  ApprovalSettingsSchema,
  ApprovalsCapabilityConfigSchema,
  AssignedToRepSchema,
  AssignmentDataSourceInputSchema,
  AudienceSchema,
  AudienceConfigurationSchema,
  AudiencePostSchema,
  AudienceStatusSchema,
  AudiencesSchema,
  AuditLogEntryListingRepSchema,
  AuditLogEntryListingRepCollectionSchema,
  AuditLogEntryRepSchema,
  AuditLogEventsHookCapabilityConfigPostSchema,
  AuditLogEventsHookCapabilityConfigRepSchema,
  AuthorizedAppDataRepSchema,
  BigSegmentStoreIntegrationSchema,
  BigSegmentStoreIntegrationCollectionSchema,
  BigSegmentStoreIntegrationCollectionLinksSchema,
  BigSegmentStoreIntegrationLinksSchema,
  BigSegmentStoreStatusSchema,
  BigSegmentTargetSchema,
  BooleanDefaultsSchema,
  BooleanFlagDefaultsSchema,
  BranchCollectionRepSchema,
  BranchRepSchema,
  BulkEditMembersRepSchema,
  BulkEditTeamsRepSchema,
  CallerIdentityRepSchema,
  CapabilityConfigPostSchema,
  CapabilityConfigRepSchema,
  ClassifierSchema,
  ClauseSchema,
  CleanupBehaviorSchema,
  ClientSchema,
  ClientCollectionSchema,
  ClientSideAvailabilitySchema,
  ClientSideAvailabilityPostSchema,
  CompletedBySchema,
  ConditionInputSchema,
  ConditionKindSchema,
  ConditionOutputSchema,
  ConflictSchema,
  ConflictOutputSchema,
  ContextAttributeNameSchema,
  ContextAttributeNamesSchema,
  ContextAttributeNamesCollectionSchema,
  ContextAttributeValueSchema,
  ContextAttributeValuesSchema,
  ContextAttributeValuesCollectionSchema,
  ContextInstanceSchema,
  ContextInstanceEvaluationSchema,
  ContextInstanceEvaluationReasonSchema,
  ContextInstanceEvaluationsSchema,
  ContextInstanceSegmentMembershipSchema,
  ContextInstanceSegmentMembershipsSchema,
  ContextKindCreatedFromSchema,
  ContextKindEnvironmentObservationSchema,
  ContextKindRepSchema,
  ContextKindsCollectionRepSchema,
  ContextRecordSchema,
  ContextSearchSchema,
  ContextsSchema,
  CopiedFromEnvSchema,
  CoreLinkSchema,
  CountBucketSchema,
  CountBucketsResultSchema,
  CovariateInfoRepSchema,
  CreateAdaptiveTriggerRequestSchema,
  CreateAnnouncementBodySchema,
  CreateApprovalRequestRequestSchema,
  CreateFlagReleasePlanRequestSchema,
  CreateIpAllowlistEntryRequestSchema,
  CreatePhaseInputSchema,
  CreatePipelineReleaseInputSchema,
  CreateReleasePipelineInputSchema,
  CreateWorkflowTemplateInputSchema,
  CustomPropertiesSchema,
  CustomRoleSchema,
  CustomRolePostSchema,
  CustomRolesSchema,
  CustomWorkflowInputSchema,
  CustomWorkflowMetaSchema,
  CustomWorkflowOutputSchema,
  CustomWorkflowStageMetaSchema,
  CustomWorkflowsListingOutputSchema,
  DataExportProjectIdentityIncompleteErrorSchema,
  DataExportProjectIdentityIncompleteErrorRepSchema,
  DataExportProjectRankComponentsRepSchema,
  DataExportProjectRankRepSchema,
  DataExportProjectRankingPageRepSchema,
  DataExportProjectRankingRepSchema,
  DataExportProjectRankingScopeRepSchema,
  DataExportSeriesListRepSchema,
  DateVersionSchema,
  DefaultClientSideAvailabilitySchema,
  DefaultClientSideAvailabilityPostSchema,
  DefaultsSchema,
  DenominatorPostSchema,
  DependentExperimentListRepSchema,
  DependentExperimentRepSchema,
  DependentFlagSchema,
  DependentFlagEnvironmentSchema,
  DependentFlagsByEnvironmentSchema,
  DependentMetricGroupRepSchema,
  DependentMetricGroupRepWithMetricsSchema,
  DependentMetricOrMetricGroupRepSchema,
  DependentReleasePhaseRepSchema,
  DeploymentCollectionRepSchema,
  DeploymentKindSchema,
  DeploymentRepSchema,
  DeploymentStatusSchema,
  DestinationSchema,
  DestinationPostSchema,
  DestinationsSchema,
  DurationUnitSchema,
  DynamicOptionFiltersItemsSchema,
  DynamicOptionsSchema,
  DynamicOptionsParserSchema,
  DynamicOptionsSourceSchema,
  EndpointSchema,
  EnvironmentSchema,
  EnvironmentPostSchema,
  EnvironmentReleaseSchema,
  EnvironmentReleaseAdvancementModeSchema,
  EnvironmentReleaseClauseSchema,
  EnvironmentReleaseCollectionSchema,
  EnvironmentReleaseExistingRulePhaseInputSchema,
  EnvironmentReleaseLinkSchema,
  EnvironmentReleaseMetricInputSchema,
  EnvironmentReleaseNewRulePhaseInputSchema,
  EnvironmentReleasePhaseSchema,
  EnvironmentReleasePhaseInputSchema,
  EnvironmentReleasePlanSchema,
  EnvironmentReleasePlanClauseSchema,
  EnvironmentReleasePlanMetricSchema,
  EnvironmentReleasePlanPhaseSchema,
  EnvironmentReleasePlanProgressiveReleaseSchema,
  EnvironmentReleasePlanProgressiveReleaseRepSchema,
  EnvironmentReleasePlanStepSchema,
  EnvironmentReleasePlansSchema,
  EnvironmentReleasePlansLinkSchema,
  EnvironmentReleasePlansPaginatedLinksSchema,
  EnvironmentReleaseResolutionSchema,
  EnvironmentReleaseStepInputSchema,
  EnvironmentReleasesAccessSchema,
  EnvironmentReleasesAccessAllowedRepSchema,
  EnvironmentReleasesAccessDeniedSchema,
  EnvironmentReleasesFilterSchema,
  EnvironmentReleasesMemberSummarySchema,
  EnvironmentReleasesMetricDenominatorRepSchema,
  EnvironmentReleasesMetricListingRepSchema,
  EnvironmentReleasesModificationSchema,
  EnvironmentSummarySchema,
  EnvironmentsSchema,
  ErrorSchema,
  EvaluationReasonSchema,
  EvaluationsSummarySchema,
  EventFilterSchema,
  EventTypeSchema,
  ExecutionModeSchema,
  ExecutionOutputSchema,
  ExpandableApprovalRequestResponseSchema,
  ExpandableApprovalRequestsResponseSchema,
  ExpandedAIConfigSchema,
  ExpandedDirectlyLinkedFlagSchema,
  ExpandedDirectlyLinkedFlagsSchema,
  ExpandedDirectlyLinkedSegmentSchema,
  ExpandedDirectlyLinkedSegmentsSchema,
  ExpandedExperimentRepSchema,
  ExpandedFlagSchema,
  ExpandedFlagMaintainerSchema,
  ExpandedFlagRepSchema,
  ExpandedLinkedAIConfigsSchema,
  ExpandedLinkedFlagsSchema,
  ExpandedLinkedMetricsSchema,
  ExpandedLinkedResourcesSchema,
  ExpandedLinkedResourcesFlagsSchema,
  ExpandedLinkedResourcesItemsSchema,
  ExpandedLinkedResourcesSegmentsSchema,
  ExpandedLinkedSegmentsSchema,
  ExpandedMetricSchema,
  ExpandedResourceRepSchema,
  ExpandedSegmentSchema,
  ExperimentSchema,
  ExperimentAllocationRepSchema,
  ExperimentCollectionRepSchema,
  ExperimentEnabledPeriodRepSchema,
  ExperimentEnvironmentSettingRepSchema,
  ExperimentInfoRepSchema,
  ExperimentPatchInputSchema,
  ExperimentPostSchema,
  ExperimentationLinkSchema,
  ExpiringTargetSchema,
  ExpiringTargetErrorSchema,
  ExpiringTargetGetResponseSchema,
  ExpiringTargetPatchResponseSchema,
  ExpiringUserTargetGetResponseSchema,
  ExpiringUserTargetItemSchema,
  ExpiringUserTargetPatchResponseSchema,
  ExportSchema,
  ExtinctionSchema,
  ExtinctionCollectionRepSchema,
  ExtinctionListPostSchema,
  FailedResourceLinkSchema,
  FailureReasonRepSchema,
  FeatureFlagSchema,
  FeatureFlagBodySchema,
  FeatureFlagConfigSchema,
  FeatureFlagScheduledChangeSchema,
  FeatureFlagScheduledChangesSchema,
  FeatureFlagStatusSchema,
  FeatureFlagStatusAcrossEnvironmentsSchema,
  FeatureFlagStatusesSchema,
  FeatureFlagsSchema,
  FeatureWorkflowIdSchema,
  FieldActionSchema,
  FileRepSchema,
  FilterSchema,
  FlagConfigApprovalRequestResponseSchema,
  FlagConfigApprovalRequestsResponseSchema,
  FlagConfigEvaluationSchema,
  FlagConfigMigrationSettingsRepSchema,
  FlagCopyConfigEnvironmentSchema,
  FlagCopyConfigPostSchema,
  FlagEventCollectionRepSchema,
  FlagEventExperimentSchema,
  FlagEventExperimentCollectionSchema,
  FlagEventExperimentIterationSchema,
  FlagEventImpactRepSchema,
  FlagEventMemberRepSchema,
  FlagEventRepSchema,
  FlagFollowersByProjEnvGetRepSchema,
  FlagFollowersGetRepSchema,
  FlagImportConfigurationPostSchema,
  FlagImportIntegrationSchema,
  FlagImportIntegrationCollectionSchema,
  FlagImportIntegrationCollectionLinksSchema,
  FlagImportIntegrationLinksSchema,
  FlagImportStatusSchema,
  FlagInputSchema,
  FlagLinkCollectionRepSchema,
  FlagLinkMemberSchema,
  FlagLinkRepSchema,
  FlagListingRepSchema,
  FlagMigrationSettingsRepSchema,
  FlagPrerequisitePostSchema,
  FlagReferenceCollectionRepSchema,
  FlagReferenceRepSchema,
  FlagReleasePlanSchema,
  FlagReleasePlanEnvironmentSchema,
  FlagReleasePlanRequestSchema,
  FlagReleasePlansErrorSchema,
  FlagReleasePlansLinkSchema,
  FlagReleasePlansPaginatedLinksSchema,
  FlagRepSchema,
  FlagScheduledChangesInputSchema,
  FlagStatusRepSchema,
  FlagSummarySchema,
  FlagTriggerInputSchema,
  FlagsInputSchema,
  FlagsSummarySchema,
  FollowFlagMemberSchema,
  ForbiddenErrorRepSchema,
  FormVariableSchema,
  FormVariableConfigSchema,
  GenerateTrustPolicyPostRepSchema,
  GenerateWarehouseDestinationKeyPairPostRepSchema,
  HMACSignatureSchema,
  HeaderItemsSchema,
  HoldoutDetailRepSchema,
  HoldoutPatchInputSchema,
  HoldoutPostRequestSchema,
  HoldoutRepSchema,
  HoldoutsCollectionRepSchema,
  HunkRepSchema,
  IPAllowlistSelfLinkSchema,
  ImpactReasonSchema,
  ImportSchema,
  InitiatorRepSchema,
  InsightGroupSchema,
  InsightGroupCollectionSchema,
  InsightGroupCollectionMetadataSchema,
  InsightGroupCollectionScoreMetadataSchema,
  InsightGroupScoresSchema,
  InsightGroupsCountByIndicatorSchema,
  InsightPeriodSchema,
  InsightScoresSchema,
  InsightsChartSchema,
  InsightsChartBoundsSchema,
  InsightsChartMetadataSchema,
  InsightsChartMetadataCustomValuesSchema,
  InsightsChartMetricSchema,
  InsightsChartMetricsSchema,
  InsightsChartSeriesSchema,
  InsightsChartSeriesDataPointSchema,
  InsightsChartSeriesMetadataSchema,
  InsightsChartSeriesMetadataAxisSchema,
  InsightsMetricIndicatorRangeSchema,
  InsightsMetricScoreSchema,
  InsightsMetricScoreIndicatorSchema,
  InsightsMetricTierDefinitionSchema,
  InsightsRepositorySchema,
  InsightsRepositoryCollectionSchema,
  InsightsRepositoryProjectSchema,
  InsightsRepositoryProjectCollectionSchema,
  InsightsRepositoryProjectMappingsSchema,
  InstructionSchema,
  InstructionsSchema,
  IntegrationSchema,
  IntegrationConfigurationCollectionRepSchema,
  IntegrationConfigurationPostSchema,
  IntegrationConfigurationsRepSchema,
  IntegrationDeliveryConfigurationSchema,
  IntegrationDeliveryConfigurationCollectionSchema,
  IntegrationDeliveryConfigurationCollectionLinksSchema,
  IntegrationDeliveryConfigurationLinksSchema,
  IntegrationDeliveryConfigurationPostSchema,
  IntegrationDeliveryConfigurationResponseSchema,
  IntegrationDeliveryConfigurationStatusSchema,
  IntegrationMetadataSchema,
  IntegrationStatusSchema,
  IntegrationStatusRepSchema,
  IntegrationSubscriptionStatusRepSchema,
  IntegrationsSchema,
  InvalidRequestErrorRepSchema,
  IpAllowlistEntryResponseSchema,
  IpAllowlistResponseSchema,
  IterationAssignmentDataSourceRepSchema,
  IterationInputSchema,
  IterationRepSchema,
  IterationStatusSchema,
  JSONPatchSchema,
  JudgeAttachmentSchema,
  JudgeConfigurationSchema,
  JudgeScoreSchema,
  LastSeenMetadataSchema,
  LayerCollectionRepSchema,
  LayerConfigurationRepSchema,
  LayerPatchInputSchema,
  LayerPostSchema,
  LayerRepSchema,
  LayerReservationRepSchema,
  LayerSnapshotRepSchema,
  LeadTimeStagesRepSchema,
  LegacyExperimentRepSchema,
  LinkSchema,
  LinkResourceSuccessResponseSchema,
  ListFlagReleasePlansResponseSchema,
  MaintainerSchema,
  MaintainerIdentifierSchema,
  MaintainerIdentifierMemberSchema,
  MaintainerIdentifierTeamSchema,
  MaintainerMemberSchema,
  MaintainerRepSchema,
  MaintainerResponseSchema,
  MaintainerResponseMemberSchema,
  MaintainerResponseTeamSchema,
  MaintainerTeamSchema,
  MemberSchema,
  MemberDataRepSchema,
  MemberImportItemSchema,
  MemberPermissionGrantSummaryRepSchema,
  MemberSummarySchema,
  MemberTeamSummaryRepSchema,
  MemberTeamsPostInputSchema,
  MembersSchema,
  MessageSchema,
  MethodNotAllowedErrorRepSchema,
  MetricByVariationSchema,
  MetricCollectionRepSchema,
  MetricDataSourceRefRepSchema,
  MetricDenominatorRepSchema,
  MetricEventDefaultRepSchema,
  MetricGroupCollectionRepSchema,
  MetricGroupPostSchema,
  MetricGroupRepSchema,
  MetricInGroupRepSchema,
  MetricInMetricGroupInputSchema,
  MetricInputSchema,
  MetricListingRepSchema,
  MetricPostSchema,
  MetricRepSchema,
  MetricV2RepSchema,
  MetricsSchema,
  MetricsByVariationSchema,
  MetricsInputSchema,
  MetricsSummarySchema,
  MigrationFlagStageCountSchema,
  MigrationSafetyIssueRepSchema,
  MigrationSettingsPostSchema,
  ModelConfigSchema,
  ModelConfigPatchSchema,
  ModelConfigPostSchema,
  ModelConfigsSchema,
  ModificationSchema,
  MultiEnvironmentDependentFlagSchema,
  MultiEnvironmentDependentFlagsSchema,
  MutableFieldsByStatusRepSchema,
  NamingConventionSchema,
  NewMemberFormSchema,
  NewMemberFormListPostSchema,
  NotFoundErrorRepSchema,
  OAuthProviderKindSchema,
  ObjectIdSchema,
  ObservabilityAlertSourceSchema,
  OperatorSchema,
  OptionsArraySchema,
  PaginatedLinksSchema,
  ParameterDefaultSchema,
  ParameterRepSchema,
  ParentAndSelfLinksSchema,
  ParentLinkSchema,
  ParentResourceRepSchema,
  PatchFailedErrorRepSchema,
  PatchOperationSchema,
  PatchSegmentScheduledChangeInputSchema,
  PatchWithCommentSchema,
  PhaseSchema,
  PhaseConfigurationSchema,
  PhaseInfoSchema,
  PhaseStatusSchema,
  PinnedSkillToolRefSchema,
  PipelineReleaseSchema,
  PipelineReleaseAudienceSchema,
  PipelineReleaseAudienceConfigInputSchema,
  PipelineReleaseGuardianConfigurationSchema,
  PipelineReleaseGuardianConfigurationInputSchema,
  PipelineReleasePhaseSchema,
  PipelineReleaseProgressionSchema,
  PipelineReleaseProgressionCollectionSchema,
  PipelineReleaseStrategySchema,
  PostDeploymentEventInputSchema,
  PostEnvironmentReleasePlanRequestSchema,
  PostFlagScheduledChangesInputSchema,
  PostInsightGroupParamsSchema,
  PostSegmentScheduledChangeInputSchema,
  PrerequisiteSchema,
  ProjectSchema,
  ProjectPostSchema,
  ProjectRepSchema,
  ProjectSummarySchema,
  ProjectSummaryCollectionSchema,
  ProjectsSchema,
  PromptSnippetSchema,
  PromptSnippetPatchSchema,
  PromptSnippetPostSchema,
  PromptSnippetsSchema,
  PullRequestCollectionRepSchema,
  PullRequestLeadTimeRepSchema,
  PullRequestRepSchema,
  PutDefaultEnvironmentReleasePlanRequestSchema,
  PutEnvironmentReleasePlanRequestSchema,
  PutFlagReleasePlanRequestSchema,
  QuickStatsSchema,
  RandomizationSettingsPutSchema,
  RandomizationSettingsRepSchema,
  RandomizationUnitInputSchema,
  RandomizationUnitRepSchema,
  RateLimitedErrorRepSchema,
  RecentTriggerBodySchema,
  RedshiftDataExportCompletedArtifactsRepSchema,
  ReferenceRepSchema,
  RelatedAIConfigSchema,
  RelatedExperimentSchema,
  RelatedExperimentRepSchema,
  RelatedFlagSchema,
  RelayAutoConfigCollectionRepSchema,
  RelayAutoConfigPostSchema,
  RelayAutoConfigRepSchema,
  ReleaseHealthCheckFailureSchema,
  ReleaseHealthCheckKindSchema,
  ReleaseMetricSchema,
  ReleaseMetricStatusSchema,
  ReleasePipelineSchema,
  ReleasePipelineCollectionSchema,
  ReleaseStatusSchema,
  ReleaseStatusReasonSchema,
  ReleaseStepSchema,
  ReleaseTypeSchema,
  RepositoryCollectionRepSchema,
  RepositoryRepSchema,
  ResourceAccessSchema,
  ResourceCategorySchema,
  ResourceIDResponseSchema,
  ResourceIdSchema,
  ResourceKindSchema,
  ResourceSummarySchema,
  RestrictedModelErrorSchema,
  RestrictedModelsRequestSchema,
  RestrictedModelsResponseSchema,
  ReviewOutputSchema,
  ReviewResponseSchema,
  RoleAttributeMapSchema,
  RoleAttributeValuesSchema,
  RoleTypeSchema,
  RolloutSchema,
  RootResponseSchema,
  RuleSchema,
  RuleClauseSchema,
  ScheduleKindSchema,
  SdkKeySchema,
  SdkKeyForPutSdkKeyViewsSchema,
  SdkKeyKindSchema,
  SdkKeyListItemSchema,
  SdkKeyPatchSchema,
  SdkKeyPostSchema,
  SdkKeyViewsPutSchema,
  SdkKeysSchema,
  SdkKeysEnvironmentSummarySchema,
  SdkKeysForGetSdkKeysSchema,
  SdkKeysSelfLinkSchema,
  SdkListRepSchema,
  SdkVersionDetailsRepSchema,
  SdkVersionListRepSchema,
  SdkVersionRepSchema,
  SegmentBodySchema,
  SegmentIdSchema,
  SegmentInstructionSchema,
  SegmentMetadataSchema,
  SegmentScheduledChangeSchema,
  SegmentScheduledChangeStatusSchema,
  SegmentScheduledChangesSchema,
  SegmentScheduledChangesLinkSchema,
  SegmentTargetSchema,
  SegmentUserListSchema,
  SegmentUserStateSchema,
  SegmentsSummarySchema,
  SeriesListRepSchema,
  SeriesListRepFloatSchema,
  SeriesMetadataRepSchema,
  SeriesTimeSliceRepSchema,
  SeriesTimeSliceRepFloatSchema,
  SimpleHoldoutRepSchema,
  SkillToolRefSchema,
  SnippetReferenceSchema,
  SnippetReferencesSchema,
  SourceEnvSchema,
  StageInputSchema,
  StageOutputSchema,
  StaleFlagDataSchema,
  StartEnvironmentReleaseBadRequestSchema,
  StartEnvironmentReleaseRequestSchema,
  StatementSchema,
  StatementPostSchema,
  StatementPostListSchema,
  StatisticCollectionRepSchema,
  StatisticRepSchema,
  StatisticsRootSchema,
  StatusConflictErrorRepSchema,
  StatusResponseSchema,
  StatusServiceUnavailableSchema,
  StopEnvironmentReleaseRequestSchema,
  StoreIntegrationErrorSchema,
  SubjectDataRepSchema,
  TagsCollectionSchema,
  TagsLinkSchema,
  TargetSchema,
  TargetResourceRepSchema,
  TeamSchema,
  TeamCustomRoleSchema,
  TeamCustomRolesSchema,
  TeamImportsRepSchema,
  TeamMaintainersSchema,
  TeamMembersSchema,
  TeamProjectsSchema,
  TeamsSchema,
  TimestampRepSchema,
  TokenSchema,
  TokenSummarySchema,
  TokensSchema,
  ToolReferenceSchema,
  ToolReferencesSchema,
  ToolSkillReferenceSchema,
  TreatmentInputSchema,
  TreatmentParameterInputSchema,
  TreatmentRepSchema,
  TreatmentsInputSchema,
  TriggerTypeSchema,
  TriggerWorkflowCollectionRepSchema,
  TriggerWorkflowRepSchema,
  TrustPolicyDetailsSchema,
  TrustPolicyStatementSchema,
  UnauthorizedErrorRepSchema,
  UnixMillisSchema,
  UnlinkResourceSuccessResponseSchema,
  UpdateAdaptiveTriggerRequestSchema,
  UpdatePhaseStatusInputSchema,
  UpdateReleasePipelineInputSchema,
  UpsertContextKindPayloadSchema,
  UpsertFlagDefaultsPayloadSchema,
  UpsertResponseRepSchema,
  UrlMatcherSchema,
  UrlMatchersSchema,
  UrlPostSchema,
  UserSchema,
  UserFlagSettingSchema,
  UserFlagSettingsSchema,
  UserRecordSchema,
  UserSegmentSchema,
  UserSegmentRuleSchema,
  UserSegmentsSchema,
  UsersSchema,
  UsersRepSchema,
  ValidationFailedErrorRepSchema,
  ValuePutSchema,
  VariationSchema,
  VariationEvalSummarySchema,
  VariationOrRolloutRepSchema,
  VariationSkillSchema,
  VariationSkillPostSchema,
  VariationSummarySchema,
  VariationToolSchema,
  VariationToolPostSchema,
  VersionsRepSchema,
  ViewSchema,
  ViewLinkRequestSchema,
  ViewLinkRequestFilterSchema,
  ViewLinkRequestKeysSchema,
  ViewLinkRequestSegmentIdentifierSchema,
  ViewLinkRequestSegmentIdentifiersSchema,
  ViewLinkedResourceSchema,
  ViewLinkedResourceDetailsSchema,
  ViewLinkedResourcesSchema,
  ViewPatchSchema,
  ViewPostSchema,
  ViewResourceSummarySchema,
  ViewSummarySchema,
  ViewsSchema,
  ViewsAccessSchema,
  ViewsAccessAllowedReasonSchema,
  ViewsAccessAllowedRepSchema,
  ViewsAccessDeniedSchema,
  ViewsAccessDeniedReasonSchema,
  ViewsAccessRepSchema,
  ViewsLinkSchema,
  ViewsMaintainerMemberSchema,
  ViewsMaintainerTeamSchema,
  ViewsMemberSummarySchema,
  ViewsMemberTeamSummaryRepSchema,
  ViewsPaginatedLinksSchema,
  ViewsSelfLinkSchema,
  WarehouseDestinationSetupScriptRepSchema,
  WebhookSchema,
  WebhooksSchema,
  WeightedVariationSchema,
  WorkflowTemplateMetadataSchema,
  WorkflowTemplateOutputSchema,
  WorkflowTemplateParameterSchema,
  WorkflowTemplatesListingOutputRepSchema,
  ApprovalRequestPatchInputSchema,
  CompleteSetupPostBodySchema,
  CreateCopyFlagConfigApprovalRequestRequestSchema,
  CreateFlagConfigApprovalRequestRequestSchema,
  CustomPropertySchema,
  FlagDefaultsRepSchema,
  FlagLinkPostSchema,
  FlagSempatchSchema,
  FollowersPerFlagSchema,
  GetAnnouncementsPublic200ResponseSchema,
  InstructionUserRequestSchema,
  IpListSchema,
  MembersPatchInputSchema,
  OauthClientPostSchema,
  PatchFlagsRequestSchema,
  PatchIpAllowlistConfigRequestSchema,
  PatchIpAllowlistEntryRequestSchema,
  PatchSegmentExpiringTargetInputRepSchema,
  PatchSegmentExpiringTargetInstructionSchema,
  PatchSegmentInstructionSchema,
  PatchSegmentRequestSchema,
  PatchUsersRequestSchema,
  PermissionGrantInputSchema,
  PostApprovalRequestApplyRequestSchema,
  PostApprovalRequestReviewRequestSchema,
  PutBranchSchema,
  RepositoryPostSchema,
  SourceFlagSchema,
  SubscriptionPostSchema,
  TeamPatchInputSchema,
  TeamPostInputSchema,
  TeamsPatchInputSchema,
  TriggerPostSchema,
  UpsertPayloadRepSchema,
  WarehouseSetupScriptPostBodySchema,
  WebhookPostSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AIConfig: AIConfigSchema,
    AIConfigDependency: AIConfigDependencySchema,
    AIConfigPatch: AIConfigPatchSchema,
    AIConfigPost: AIConfigPostSchema,
    AIConfigRep: AIConfigRepSchema,
    AIConfigTargeting: AIConfigTargetingSchema,
    AIConfigTargetingDefaults: AIConfigTargetingDefaultsSchema,
    AIConfigTargetingEnvironment: AIConfigTargetingEnvironmentSchema,
    AIConfigTargetingEnvironmentFallthrough: AIConfigTargetingEnvironmentFallthroughSchema,
    AIConfigTargetingEnvironmentFallthroughRollout:
      AIConfigTargetingEnvironmentFallthroughRolloutSchema,
    AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocation:
      AIConfigTargetingEnvironmentFallthroughRolloutExperimentationAllocationSchema,
    AIConfigTargetingEnvironmentFallthroughRolloutVariation:
      AIConfigTargetingEnvironmentFallthroughRolloutVariationSchema,
    AIConfigTargetingEnvironmentRule: AIConfigTargetingEnvironmentRuleSchema,
    AIConfigTargetingEnvironmentRuleClause: AIConfigTargetingEnvironmentRuleClauseSchema,
    AIConfigTargetingEnvironmentTarget: AIConfigTargetingEnvironmentTargetSchema,
    AIConfigTargetingPatch: AIConfigTargetingPatchSchema,
    AIConfigTargetingVariation: AIConfigTargetingVariationSchema,
    AIConfigTargetingVariationBoolean: AIConfigTargetingVariationBooleanSchema,
    AIConfigTargetingVariationJSON: AIConfigTargetingVariationJSONSchema,
    AIConfigTargetingVariationNumber: AIConfigTargetingVariationNumberSchema,
    AIConfigTargetingVariationString: AIConfigTargetingVariationStringSchema,
    AIConfigTargetingVariationValue: AIConfigTargetingVariationValueSchema,
    AIConfigVariation: AIConfigVariationSchema,
    AIConfigVariationPatch: AIConfigVariationPatchSchema,
    AIConfigVariationPost: AIConfigVariationPostSchema,
    AIConfigVariationsResponse: AIConfigVariationsResponseSchema,
    AIConfigMaintainer: AIConfigMaintainerSchema,
    AIConfigs: AIConfigsSchema,
    AIConfigsSummary: AIConfigsSummarySchema,
    AITool: AIToolSchema,
    AIToolPatch: AIToolPatchSchema,
    AIToolPost: AIToolPostSchema,
    AITools: AIToolsSchema,
    Access: AccessSchema,
    AccessAllowedReason: AccessAllowedReasonSchema,
    AccessAllowedRep: AccessAllowedRepSchema,
    AccessDenied: AccessDeniedSchema,
    AccessDeniedReason: AccessDeniedReasonSchema,
    AccessTokenPost: AccessTokenPostSchema,
    ActionIdentifier: ActionIdentifierSchema,
    ActionInput: ActionInputSchema,
    ActionOutput: ActionOutputSchema,
    ActionSpecifier: ActionSpecifierSchema,
    AdaptiveTrigger: AdaptiveTriggerSchema,
    AdaptiveTriggerInstruction: AdaptiveTriggerInstructionSchema,
    AdaptiveTriggerResourceKind: AdaptiveTriggerResourceKindSchema,
    AdaptiveTriggerTask: AdaptiveTriggerTaskSchema,
    AdaptiveTriggers: AdaptiveTriggersSchema,
    AdaptiveTriggersPaginatedLinks: AdaptiveTriggersPaginatedLinksSchema,
    AgentGraph: AgentGraphSchema,
    AgentGraphEdge: AgentGraphEdgeSchema,
    AgentGraphEdgePost: AgentGraphEdgePostSchema,
    AgentGraphPatch: AgentGraphPatchSchema,
    AgentGraphPost: AgentGraphPostSchema,
    AgentGraphMaintainer: AgentGraphMaintainerSchema,
    AgentGraphs: AgentGraphsSchema,
    AgentOptimization: AgentOptimizationSchema,
    AgentOptimizationAcceptanceStatement: AgentOptimizationAcceptanceStatementSchema,
    AgentOptimizationJudge: AgentOptimizationJudgeSchema,
    AgentOptimizationPatch: AgentOptimizationPatchSchema,
    AgentOptimizationPost: AgentOptimizationPostSchema,
    AgentOptimizationResult: AgentOptimizationResultSchema,
    AgentOptimizationResultActivity: AgentOptimizationResultActivitySchema,
    AgentOptimizationResultPatch: AgentOptimizationResultPatchSchema,
    AgentOptimizationResultPost: AgentOptimizationResultPostSchema,
    AgentOptimizationResultStatus: AgentOptimizationResultStatusSchema,
    AgentOptimizationResults: AgentOptimizationResultsSchema,
    AgentOptimizationRun: AgentOptimizationRunSchema,
    AgentOptimizationRuns: AgentOptimizationRunsSchema,
    AgentOptimizations: AgentOptimizationsSchema,
    AgentSkill: AgentSkillSchema,
    AgentSkillPatch: AgentSkillPatchSchema,
    AgentSkillPost: AgentSkillPostSchema,
    AgentSkillReference: AgentSkillReferenceSchema,
    AgentSkillReferences: AgentSkillReferencesSchema,
    AgentSkills: AgentSkillsSchema,
    AiConfigsAccess: AiConfigsAccessSchema,
    AiConfigsAccessAllowedReason: AiConfigsAccessAllowedReasonSchema,
    AiConfigsAccessAllowedRep: AiConfigsAccessAllowedRepSchema,
    AiConfigsAccessDenied: AiConfigsAccessDeniedSchema,
    AiConfigsAccessDeniedReason: AiConfigsAccessDeniedReasonSchema,
    AiConfigsExperimentEnabledPeriodRep: AiConfigsExperimentEnabledPeriodRepSchema,
    AiConfigsExperimentEnvironmentSettingRep: AiConfigsExperimentEnvironmentSettingRepSchema,
    AiConfigsExperimentInfoRep: AiConfigsExperimentInfoRepSchema,
    AiConfigsFilter: AiConfigsFilterSchema,
    AiConfigsLegacyExperimentRep: AiConfigsLegacyExperimentRepSchema,
    AiConfigsLink: AiConfigsLinkSchema,
    AiConfigsMaintainerTeam: AiConfigsMaintainerTeamSchema,
    AiConfigsMemberSummary: AiConfigsMemberSummarySchema,
    AiConfigsMetricDataSourceRefRep: AiConfigsMetricDataSourceRefRepSchema,
    AiConfigsMetricDenominatorRep: AiConfigsMetricDenominatorRepSchema,
    AiConfigsMetricEventDefaultRep: AiConfigsMetricEventDefaultRepSchema,
    AiConfigsMetricListingRep: AiConfigsMetricListingRepSchema,
    AiConfigsModification: AiConfigsModificationSchema,
    AllVariationsSummary: AllVariationsSummarySchema,
    AnalysisConfigInput: AnalysisConfigInputSchema,
    AnalysisConfigRep: AnalysisConfigRepSchema,
    AnnouncementAccess: AnnouncementAccessSchema,
    AnnouncementAccessAllowedReason: AnnouncementAccessAllowedReasonSchema,
    AnnouncementAccessAllowedRep: AnnouncementAccessAllowedRepSchema,
    AnnouncementAccessDenied: AnnouncementAccessDeniedSchema,
    AnnouncementAccessDeniedReason: AnnouncementAccessDeniedReasonSchema,
    AnnouncementAccessRep: AnnouncementAccessRepSchema,
    AnnouncementJSONPatch: AnnouncementJSONPatchSchema,
    AnnouncementLink: AnnouncementLinkSchema,
    AnnouncementPaginatedLinks: AnnouncementPaginatedLinksSchema,
    AnnouncementPatchOperation: AnnouncementPatchOperationSchema,
    AnnouncementResponse: AnnouncementResponseSchema,
    AnnouncementResponseLinks: AnnouncementResponseLinksSchema,
    ApplicationCollectionRep: ApplicationCollectionRepSchema,
    ApplicationFlagCollectionRep: ApplicationFlagCollectionRepSchema,
    ApplicationMaintainerRep: ApplicationMaintainerRepSchema,
    ApplicationRep: ApplicationRepSchema,
    ApplicationVersionRep: ApplicationVersionRepSchema,
    ApplicationVersionsCollectionRep: ApplicationVersionsCollectionRepSchema,
    ApprovalRequestResponse: ApprovalRequestResponseSchema,
    ApprovalRequestServiceKind: ApprovalRequestServiceKindSchema,
    ApprovalRequestSetting: ApprovalRequestSettingSchema,
    ApprovalRequestSettingWithEnvs: ApprovalRequestSettingWithEnvsSchema,
    ApprovalRequestSettings: ApprovalRequestSettingsSchema,
    ApprovalRequestSettingsPatch: ApprovalRequestSettingsPatchSchema,
    ApprovalSettings: ApprovalSettingsSchema,
    ApprovalsCapabilityConfig: ApprovalsCapabilityConfigSchema,
    AssignedToRep: AssignedToRepSchema,
    AssignmentDataSourceInput: AssignmentDataSourceInputSchema,
    Audience: AudienceSchema,
    AudienceConfiguration: AudienceConfigurationSchema,
    AudiencePost: AudiencePostSchema,
    AudienceStatus: AudienceStatusSchema,
    Audiences: AudiencesSchema,
    AuditLogEntryListingRep: AuditLogEntryListingRepSchema,
    AuditLogEntryListingRepCollection: AuditLogEntryListingRepCollectionSchema,
    AuditLogEntryRep: AuditLogEntryRepSchema,
    AuditLogEventsHookCapabilityConfigPost: AuditLogEventsHookCapabilityConfigPostSchema,
    AuditLogEventsHookCapabilityConfigRep: AuditLogEventsHookCapabilityConfigRepSchema,
    AuthorizedAppDataRep: AuthorizedAppDataRepSchema,
    BigSegmentStoreIntegration: BigSegmentStoreIntegrationSchema,
    BigSegmentStoreIntegrationCollection: BigSegmentStoreIntegrationCollectionSchema,
    BigSegmentStoreIntegrationCollectionLinks: BigSegmentStoreIntegrationCollectionLinksSchema,
    BigSegmentStoreIntegrationLinks: BigSegmentStoreIntegrationLinksSchema,
    BigSegmentStoreStatus: BigSegmentStoreStatusSchema,
    BigSegmentTarget: BigSegmentTargetSchema,
    BooleanDefaults: BooleanDefaultsSchema,
    BooleanFlagDefaults: BooleanFlagDefaultsSchema,
    BranchCollectionRep: BranchCollectionRepSchema,
    BranchRep: BranchRepSchema,
    BulkEditMembersRep: BulkEditMembersRepSchema,
    BulkEditTeamsRep: BulkEditTeamsRepSchema,
    CallerIdentityRep: CallerIdentityRepSchema,
    CapabilityConfigPost: CapabilityConfigPostSchema,
    CapabilityConfigRep: CapabilityConfigRepSchema,
    Classifier: ClassifierSchema,
    Clause: ClauseSchema,
    CleanupBehavior: CleanupBehaviorSchema,
    Client: ClientSchema,
    ClientCollection: ClientCollectionSchema,
    ClientSideAvailability: ClientSideAvailabilitySchema,
    ClientSideAvailabilityPost: ClientSideAvailabilityPostSchema,
    CompletedBy: CompletedBySchema,
    ConditionInput: ConditionInputSchema,
    ConditionKind: ConditionKindSchema,
    ConditionOutput: ConditionOutputSchema,
    Conflict: ConflictSchema,
    ConflictOutput: ConflictOutputSchema,
    ContextAttributeName: ContextAttributeNameSchema,
    ContextAttributeNames: ContextAttributeNamesSchema,
    ContextAttributeNamesCollection: ContextAttributeNamesCollectionSchema,
    ContextAttributeValue: ContextAttributeValueSchema,
    ContextAttributeValues: ContextAttributeValuesSchema,
    ContextAttributeValuesCollection: ContextAttributeValuesCollectionSchema,
    ContextInstance: ContextInstanceSchema,
    ContextInstanceEvaluation: ContextInstanceEvaluationSchema,
    ContextInstanceEvaluationReason: ContextInstanceEvaluationReasonSchema,
    ContextInstanceEvaluations: ContextInstanceEvaluationsSchema,
    ContextInstanceSegmentMembership: ContextInstanceSegmentMembershipSchema,
    ContextInstanceSegmentMemberships: ContextInstanceSegmentMembershipsSchema,
    ContextKindCreatedFrom: ContextKindCreatedFromSchema,
    ContextKindEnvironmentObservation: ContextKindEnvironmentObservationSchema,
    ContextKindRep: ContextKindRepSchema,
    ContextKindsCollectionRep: ContextKindsCollectionRepSchema,
    ContextRecord: ContextRecordSchema,
    ContextSearch: ContextSearchSchema,
    Contexts: ContextsSchema,
    CopiedFromEnv: CopiedFromEnvSchema,
    CoreLink: CoreLinkSchema,
    CountBucket: CountBucketSchema,
    CountBucketsResult: CountBucketsResultSchema,
    CovariateInfoRep: CovariateInfoRepSchema,
    CreateAdaptiveTriggerRequest: CreateAdaptiveTriggerRequestSchema,
    CreateAnnouncementBody: CreateAnnouncementBodySchema,
    CreateApprovalRequestRequest: CreateApprovalRequestRequestSchema,
    CreateFlagReleasePlanRequest: CreateFlagReleasePlanRequestSchema,
    CreateIpAllowlistEntryRequest: CreateIpAllowlistEntryRequestSchema,
    CreatePhaseInput: CreatePhaseInputSchema,
    CreatePipelineReleaseInput: CreatePipelineReleaseInputSchema,
    CreateReleasePipelineInput: CreateReleasePipelineInputSchema,
    CreateWorkflowTemplateInput: CreateWorkflowTemplateInputSchema,
    CustomProperties: CustomPropertiesSchema,
    CustomRole: CustomRoleSchema,
    CustomRolePost: CustomRolePostSchema,
    CustomRoles: CustomRolesSchema,
    CustomWorkflowInput: CustomWorkflowInputSchema,
    CustomWorkflowMeta: CustomWorkflowMetaSchema,
    CustomWorkflowOutput: CustomWorkflowOutputSchema,
    CustomWorkflowStageMeta: CustomWorkflowStageMetaSchema,
    CustomWorkflowsListingOutput: CustomWorkflowsListingOutputSchema,
    DataExportProjectIdentityIncompleteError: DataExportProjectIdentityIncompleteErrorSchema,
    DataExportProjectIdentityIncompleteErrorRep: DataExportProjectIdentityIncompleteErrorRepSchema,
    DataExportProjectRankComponentsRep: DataExportProjectRankComponentsRepSchema,
    DataExportProjectRankRep: DataExportProjectRankRepSchema,
    DataExportProjectRankingPageRep: DataExportProjectRankingPageRepSchema,
    DataExportProjectRankingRep: DataExportProjectRankingRepSchema,
    DataExportProjectRankingScopeRep: DataExportProjectRankingScopeRepSchema,
    DataExportSeriesListRep: DataExportSeriesListRepSchema,
    DateVersion: DateVersionSchema,
    DefaultClientSideAvailability: DefaultClientSideAvailabilitySchema,
    DefaultClientSideAvailabilityPost: DefaultClientSideAvailabilityPostSchema,
    Defaults: DefaultsSchema,
    DenominatorPost: DenominatorPostSchema,
    DependentExperimentListRep: DependentExperimentListRepSchema,
    DependentExperimentRep: DependentExperimentRepSchema,
    DependentFlag: DependentFlagSchema,
    DependentFlagEnvironment: DependentFlagEnvironmentSchema,
    DependentFlagsByEnvironment: DependentFlagsByEnvironmentSchema,
    DependentMetricGroupRep: DependentMetricGroupRepSchema,
    DependentMetricGroupRepWithMetrics: DependentMetricGroupRepWithMetricsSchema,
    DependentMetricOrMetricGroupRep: DependentMetricOrMetricGroupRepSchema,
    DependentReleasePhaseRep: DependentReleasePhaseRepSchema,
    DeploymentCollectionRep: DeploymentCollectionRepSchema,
    DeploymentKind: DeploymentKindSchema,
    DeploymentRep: DeploymentRepSchema,
    DeploymentStatus: DeploymentStatusSchema,
    Destination: DestinationSchema,
    DestinationPost: DestinationPostSchema,
    Destinations: DestinationsSchema,
    DurationUnit: DurationUnitSchema,
    DynamicOptionFiltersItems: DynamicOptionFiltersItemsSchema,
    DynamicOptions: DynamicOptionsSchema,
    DynamicOptionsParser: DynamicOptionsParserSchema,
    DynamicOptionsSource: DynamicOptionsSourceSchema,
    Endpoint: EndpointSchema,
    Environment: EnvironmentSchema,
    EnvironmentPost: EnvironmentPostSchema,
    EnvironmentRelease: EnvironmentReleaseSchema,
    EnvironmentReleaseAdvancementMode: EnvironmentReleaseAdvancementModeSchema,
    EnvironmentReleaseClause: EnvironmentReleaseClauseSchema,
    EnvironmentReleaseCollection: EnvironmentReleaseCollectionSchema,
    EnvironmentReleaseExistingRulePhaseInput: EnvironmentReleaseExistingRulePhaseInputSchema,
    EnvironmentReleaseLink: EnvironmentReleaseLinkSchema,
    EnvironmentReleaseMetricInput: EnvironmentReleaseMetricInputSchema,
    EnvironmentReleaseNewRulePhaseInput: EnvironmentReleaseNewRulePhaseInputSchema,
    EnvironmentReleasePhase: EnvironmentReleasePhaseSchema,
    EnvironmentReleasePhaseInput: EnvironmentReleasePhaseInputSchema,
    EnvironmentReleasePlan: EnvironmentReleasePlanSchema,
    EnvironmentReleasePlanClause: EnvironmentReleasePlanClauseSchema,
    EnvironmentReleasePlanMetric: EnvironmentReleasePlanMetricSchema,
    EnvironmentReleasePlanPhase: EnvironmentReleasePlanPhaseSchema,
    EnvironmentReleasePlanProgressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
    EnvironmentReleasePlanProgressiveReleaseRep: EnvironmentReleasePlanProgressiveReleaseRepSchema,
    EnvironmentReleasePlanStep: EnvironmentReleasePlanStepSchema,
    EnvironmentReleasePlans: EnvironmentReleasePlansSchema,
    EnvironmentReleasePlansLink: EnvironmentReleasePlansLinkSchema,
    EnvironmentReleasePlansPaginatedLinks: EnvironmentReleasePlansPaginatedLinksSchema,
    EnvironmentReleaseResolution: EnvironmentReleaseResolutionSchema,
    EnvironmentReleaseStepInput: EnvironmentReleaseStepInputSchema,
    EnvironmentReleasesAccess: EnvironmentReleasesAccessSchema,
    EnvironmentReleasesAccessAllowedRep: EnvironmentReleasesAccessAllowedRepSchema,
    EnvironmentReleasesAccessDenied: EnvironmentReleasesAccessDeniedSchema,
    EnvironmentReleasesFilter: EnvironmentReleasesFilterSchema,
    EnvironmentReleasesMemberSummary: EnvironmentReleasesMemberSummarySchema,
    EnvironmentReleasesMetricDenominatorRep: EnvironmentReleasesMetricDenominatorRepSchema,
    EnvironmentReleasesMetricListingRep: EnvironmentReleasesMetricListingRepSchema,
    EnvironmentReleasesModification: EnvironmentReleasesModificationSchema,
    EnvironmentSummary: EnvironmentSummarySchema,
    Environments: EnvironmentsSchema,
    Error: ErrorSchema,
    EvaluationReason: EvaluationReasonSchema,
    EvaluationsSummary: EvaluationsSummarySchema,
    EventFilter: EventFilterSchema,
    EventType: EventTypeSchema,
    ExecutionMode: ExecutionModeSchema,
    ExecutionOutput: ExecutionOutputSchema,
    ExpandableApprovalRequestResponse: ExpandableApprovalRequestResponseSchema,
    ExpandableApprovalRequestsResponse: ExpandableApprovalRequestsResponseSchema,
    ExpandedAIConfig: ExpandedAIConfigSchema,
    ExpandedDirectlyLinkedFlag: ExpandedDirectlyLinkedFlagSchema,
    ExpandedDirectlyLinkedFlags: ExpandedDirectlyLinkedFlagsSchema,
    ExpandedDirectlyLinkedSegment: ExpandedDirectlyLinkedSegmentSchema,
    ExpandedDirectlyLinkedSegments: ExpandedDirectlyLinkedSegmentsSchema,
    ExpandedExperimentRep: ExpandedExperimentRepSchema,
    ExpandedFlag: ExpandedFlagSchema,
    ExpandedFlagMaintainer: ExpandedFlagMaintainerSchema,
    ExpandedFlagRep: ExpandedFlagRepSchema,
    ExpandedLinkedAIConfigs: ExpandedLinkedAIConfigsSchema,
    ExpandedLinkedFlags: ExpandedLinkedFlagsSchema,
    ExpandedLinkedMetrics: ExpandedLinkedMetricsSchema,
    ExpandedLinkedResources: ExpandedLinkedResourcesSchema,
    ExpandedLinkedResourcesFlags: ExpandedLinkedResourcesFlagsSchema,
    ExpandedLinkedResourcesItems: ExpandedLinkedResourcesItemsSchema,
    ExpandedLinkedResourcesSegments: ExpandedLinkedResourcesSegmentsSchema,
    ExpandedLinkedSegments: ExpandedLinkedSegmentsSchema,
    ExpandedMetric: ExpandedMetricSchema,
    ExpandedResourceRep: ExpandedResourceRepSchema,
    ExpandedSegment: ExpandedSegmentSchema,
    Experiment: ExperimentSchema,
    ExperimentAllocationRep: ExperimentAllocationRepSchema,
    ExperimentCollectionRep: ExperimentCollectionRepSchema,
    ExperimentEnabledPeriodRep: ExperimentEnabledPeriodRepSchema,
    ExperimentEnvironmentSettingRep: ExperimentEnvironmentSettingRepSchema,
    ExperimentInfoRep: ExperimentInfoRepSchema,
    ExperimentPatchInput: ExperimentPatchInputSchema,
    ExperimentPost: ExperimentPostSchema,
    ExperimentationLink: ExperimentationLinkSchema,
    ExpiringTarget: ExpiringTargetSchema,
    ExpiringTargetError: ExpiringTargetErrorSchema,
    ExpiringTargetGetResponse: ExpiringTargetGetResponseSchema,
    ExpiringTargetPatchResponse: ExpiringTargetPatchResponseSchema,
    ExpiringUserTargetGetResponse: ExpiringUserTargetGetResponseSchema,
    ExpiringUserTargetItem: ExpiringUserTargetItemSchema,
    ExpiringUserTargetPatchResponse: ExpiringUserTargetPatchResponseSchema,
    Export: ExportSchema,
    Extinction: ExtinctionSchema,
    ExtinctionCollectionRep: ExtinctionCollectionRepSchema,
    ExtinctionListPost: ExtinctionListPostSchema,
    FailedResourceLink: FailedResourceLinkSchema,
    FailureReasonRep: FailureReasonRepSchema,
    FeatureFlag: FeatureFlagSchema,
    FeatureFlagBody: FeatureFlagBodySchema,
    FeatureFlagConfig: FeatureFlagConfigSchema,
    FeatureFlagScheduledChange: FeatureFlagScheduledChangeSchema,
    FeatureFlagScheduledChanges: FeatureFlagScheduledChangesSchema,
    FeatureFlagStatus: FeatureFlagStatusSchema,
    FeatureFlagStatusAcrossEnvironments: FeatureFlagStatusAcrossEnvironmentsSchema,
    FeatureFlagStatuses: FeatureFlagStatusesSchema,
    FeatureFlags: FeatureFlagsSchema,
    FeatureWorkflowId: FeatureWorkflowIdSchema,
    FieldAction: FieldActionSchema,
    FileRep: FileRepSchema,
    Filter: FilterSchema,
    FlagConfigApprovalRequestResponse: FlagConfigApprovalRequestResponseSchema,
    FlagConfigApprovalRequestsResponse: FlagConfigApprovalRequestsResponseSchema,
    FlagConfigEvaluation: FlagConfigEvaluationSchema,
    FlagConfigMigrationSettingsRep: FlagConfigMigrationSettingsRepSchema,
    FlagCopyConfigEnvironment: FlagCopyConfigEnvironmentSchema,
    FlagCopyConfigPost: FlagCopyConfigPostSchema,
    FlagEventCollectionRep: FlagEventCollectionRepSchema,
    FlagEventExperiment: FlagEventExperimentSchema,
    FlagEventExperimentCollection: FlagEventExperimentCollectionSchema,
    FlagEventExperimentIteration: FlagEventExperimentIterationSchema,
    FlagEventImpactRep: FlagEventImpactRepSchema,
    FlagEventMemberRep: FlagEventMemberRepSchema,
    FlagEventRep: FlagEventRepSchema,
    FlagFollowersByProjEnvGetRep: FlagFollowersByProjEnvGetRepSchema,
    FlagFollowersGetRep: FlagFollowersGetRepSchema,
    FlagImportConfigurationPost: FlagImportConfigurationPostSchema,
    FlagImportIntegration: FlagImportIntegrationSchema,
    FlagImportIntegrationCollection: FlagImportIntegrationCollectionSchema,
    FlagImportIntegrationCollectionLinks: FlagImportIntegrationCollectionLinksSchema,
    FlagImportIntegrationLinks: FlagImportIntegrationLinksSchema,
    FlagImportStatus: FlagImportStatusSchema,
    FlagInput: FlagInputSchema,
    FlagLinkCollectionRep: FlagLinkCollectionRepSchema,
    FlagLinkMember: FlagLinkMemberSchema,
    FlagLinkRep: FlagLinkRepSchema,
    FlagListingRep: FlagListingRepSchema,
    FlagMigrationSettingsRep: FlagMigrationSettingsRepSchema,
    FlagPrerequisitePost: FlagPrerequisitePostSchema,
    FlagReferenceCollectionRep: FlagReferenceCollectionRepSchema,
    FlagReferenceRep: FlagReferenceRepSchema,
    FlagReleasePlan: FlagReleasePlanSchema,
    FlagReleasePlanEnvironment: FlagReleasePlanEnvironmentSchema,
    FlagReleasePlanRequest: FlagReleasePlanRequestSchema,
    FlagReleasePlansError: FlagReleasePlansErrorSchema,
    FlagReleasePlansLink: FlagReleasePlansLinkSchema,
    FlagReleasePlansPaginatedLinks: FlagReleasePlansPaginatedLinksSchema,
    FlagRep: FlagRepSchema,
    FlagScheduledChangesInput: FlagScheduledChangesInputSchema,
    FlagStatusRep: FlagStatusRepSchema,
    FlagSummary: FlagSummarySchema,
    FlagTriggerInput: FlagTriggerInputSchema,
    FlagsInput: FlagsInputSchema,
    FlagsSummary: FlagsSummarySchema,
    FollowFlagMember: FollowFlagMemberSchema,
    ForbiddenErrorRep: ForbiddenErrorRepSchema,
    FormVariable: FormVariableSchema,
    FormVariableConfig: FormVariableConfigSchema,
    GenerateTrustPolicyPostRep: GenerateTrustPolicyPostRepSchema,
    GenerateWarehouseDestinationKeyPairPostRep: GenerateWarehouseDestinationKeyPairPostRepSchema,
    HMACSignature: HMACSignatureSchema,
    HeaderItems: HeaderItemsSchema,
    HoldoutDetailRep: HoldoutDetailRepSchema,
    HoldoutPatchInput: HoldoutPatchInputSchema,
    HoldoutPostRequest: HoldoutPostRequestSchema,
    HoldoutRep: HoldoutRepSchema,
    HoldoutsCollectionRep: HoldoutsCollectionRepSchema,
    HunkRep: HunkRepSchema,
    IPAllowlistSelfLink: IPAllowlistSelfLinkSchema,
    ImpactReason: ImpactReasonSchema,
    Import: ImportSchema,
    InitiatorRep: InitiatorRepSchema,
    InsightGroup: InsightGroupSchema,
    InsightGroupCollection: InsightGroupCollectionSchema,
    InsightGroupCollectionMetadata: InsightGroupCollectionMetadataSchema,
    InsightGroupCollectionScoreMetadata: InsightGroupCollectionScoreMetadataSchema,
    InsightGroupScores: InsightGroupScoresSchema,
    InsightGroupsCountByIndicator: InsightGroupsCountByIndicatorSchema,
    InsightPeriod: InsightPeriodSchema,
    InsightScores: InsightScoresSchema,
    InsightsChart: InsightsChartSchema,
    InsightsChartBounds: InsightsChartBoundsSchema,
    InsightsChartMetadata: InsightsChartMetadataSchema,
    InsightsChartMetadataCustomValues: InsightsChartMetadataCustomValuesSchema,
    InsightsChartMetric: InsightsChartMetricSchema,
    InsightsChartMetrics: InsightsChartMetricsSchema,
    InsightsChartSeries: InsightsChartSeriesSchema,
    InsightsChartSeriesDataPoint: InsightsChartSeriesDataPointSchema,
    InsightsChartSeriesMetadata: InsightsChartSeriesMetadataSchema,
    InsightsChartSeriesMetadataAxis: InsightsChartSeriesMetadataAxisSchema,
    InsightsMetricIndicatorRange: InsightsMetricIndicatorRangeSchema,
    InsightsMetricScore: InsightsMetricScoreSchema,
    InsightsMetricScoreIndicator: InsightsMetricScoreIndicatorSchema,
    InsightsMetricTierDefinition: InsightsMetricTierDefinitionSchema,
    InsightsRepository: InsightsRepositorySchema,
    InsightsRepositoryCollection: InsightsRepositoryCollectionSchema,
    InsightsRepositoryProject: InsightsRepositoryProjectSchema,
    InsightsRepositoryProjectCollection: InsightsRepositoryProjectCollectionSchema,
    InsightsRepositoryProjectMappings: InsightsRepositoryProjectMappingsSchema,
    Instruction: InstructionSchema,
    Instructions: InstructionsSchema,
    Integration: IntegrationSchema,
    IntegrationConfigurationCollectionRep: IntegrationConfigurationCollectionRepSchema,
    IntegrationConfigurationPost: IntegrationConfigurationPostSchema,
    IntegrationConfigurationsRep: IntegrationConfigurationsRepSchema,
    IntegrationDeliveryConfiguration: IntegrationDeliveryConfigurationSchema,
    IntegrationDeliveryConfigurationCollection: IntegrationDeliveryConfigurationCollectionSchema,
    IntegrationDeliveryConfigurationCollectionLinks:
      IntegrationDeliveryConfigurationCollectionLinksSchema,
    IntegrationDeliveryConfigurationLinks: IntegrationDeliveryConfigurationLinksSchema,
    IntegrationDeliveryConfigurationPost: IntegrationDeliveryConfigurationPostSchema,
    IntegrationDeliveryConfigurationResponse: IntegrationDeliveryConfigurationResponseSchema,
    IntegrationDeliveryConfigurationStatus: IntegrationDeliveryConfigurationStatusSchema,
    IntegrationMetadata: IntegrationMetadataSchema,
    IntegrationStatus: IntegrationStatusSchema,
    IntegrationStatusRep: IntegrationStatusRepSchema,
    IntegrationSubscriptionStatusRep: IntegrationSubscriptionStatusRepSchema,
    Integrations: IntegrationsSchema,
    InvalidRequestErrorRep: InvalidRequestErrorRepSchema,
    IpAllowlistEntryResponse: IpAllowlistEntryResponseSchema,
    IpAllowlistResponse: IpAllowlistResponseSchema,
    IterationAssignmentDataSourceRep: IterationAssignmentDataSourceRepSchema,
    IterationInput: IterationInputSchema,
    IterationRep: IterationRepSchema,
    IterationStatus: IterationStatusSchema,
    JSONPatch: JSONPatchSchema,
    JudgeAttachment: JudgeAttachmentSchema,
    JudgeConfiguration: JudgeConfigurationSchema,
    JudgeScore: JudgeScoreSchema,
    LastSeenMetadata: LastSeenMetadataSchema,
    LayerCollectionRep: LayerCollectionRepSchema,
    LayerConfigurationRep: LayerConfigurationRepSchema,
    LayerPatchInput: LayerPatchInputSchema,
    LayerPost: LayerPostSchema,
    LayerRep: LayerRepSchema,
    LayerReservationRep: LayerReservationRepSchema,
    LayerSnapshotRep: LayerSnapshotRepSchema,
    LeadTimeStagesRep: LeadTimeStagesRepSchema,
    LegacyExperimentRep: LegacyExperimentRepSchema,
    Link: LinkSchema,
    LinkResourceSuccessResponse: LinkResourceSuccessResponseSchema,
    ListFlagReleasePlansResponse: ListFlagReleasePlansResponseSchema,
    Maintainer: MaintainerSchema,
    MaintainerIdentifier: MaintainerIdentifierSchema,
    MaintainerIdentifierMember: MaintainerIdentifierMemberSchema,
    MaintainerIdentifierTeam: MaintainerIdentifierTeamSchema,
    MaintainerMember: MaintainerMemberSchema,
    MaintainerRep: MaintainerRepSchema,
    MaintainerResponse: MaintainerResponseSchema,
    MaintainerResponseMember: MaintainerResponseMemberSchema,
    MaintainerResponseTeam: MaintainerResponseTeamSchema,
    MaintainerTeam: MaintainerTeamSchema,
    Member: MemberSchema,
    MemberDataRep: MemberDataRepSchema,
    MemberImportItem: MemberImportItemSchema,
    MemberPermissionGrantSummaryRep: MemberPermissionGrantSummaryRepSchema,
    MemberSummary: MemberSummarySchema,
    MemberTeamSummaryRep: MemberTeamSummaryRepSchema,
    MemberTeamsPostInput: MemberTeamsPostInputSchema,
    Members: MembersSchema,
    Message: MessageSchema,
    MethodNotAllowedErrorRep: MethodNotAllowedErrorRepSchema,
    MetricByVariation: MetricByVariationSchema,
    MetricCollectionRep: MetricCollectionRepSchema,
    MetricDataSourceRefRep: MetricDataSourceRefRepSchema,
    MetricDenominatorRep: MetricDenominatorRepSchema,
    MetricEventDefaultRep: MetricEventDefaultRepSchema,
    MetricGroupCollectionRep: MetricGroupCollectionRepSchema,
    MetricGroupPost: MetricGroupPostSchema,
    MetricGroupRep: MetricGroupRepSchema,
    MetricInGroupRep: MetricInGroupRepSchema,
    MetricInMetricGroupInput: MetricInMetricGroupInputSchema,
    MetricInput: MetricInputSchema,
    MetricListingRep: MetricListingRepSchema,
    MetricPost: MetricPostSchema,
    MetricRep: MetricRepSchema,
    MetricV2Rep: MetricV2RepSchema,
    Metrics: MetricsSchema,
    MetricsByVariation: MetricsByVariationSchema,
    MetricsInput: MetricsInputSchema,
    MetricsSummary: MetricsSummarySchema,
    MigrationFlagStageCount: MigrationFlagStageCountSchema,
    MigrationSafetyIssueRep: MigrationSafetyIssueRepSchema,
    MigrationSettingsPost: MigrationSettingsPostSchema,
    ModelConfig: ModelConfigSchema,
    ModelConfigPatch: ModelConfigPatchSchema,
    ModelConfigPost: ModelConfigPostSchema,
    ModelConfigs: ModelConfigsSchema,
    Modification: ModificationSchema,
    MultiEnvironmentDependentFlag: MultiEnvironmentDependentFlagSchema,
    MultiEnvironmentDependentFlags: MultiEnvironmentDependentFlagsSchema,
    MutableFieldsByStatusRep: MutableFieldsByStatusRepSchema,
    NamingConvention: NamingConventionSchema,
    NewMemberForm: NewMemberFormSchema,
    NewMemberFormListPost: NewMemberFormListPostSchema,
    NotFoundErrorRep: NotFoundErrorRepSchema,
    OAuthProviderKind: OAuthProviderKindSchema,
    ObjectId: ObjectIdSchema,
    ObservabilityAlertSource: ObservabilityAlertSourceSchema,
    Operator: OperatorSchema,
    OptionsArray: OptionsArraySchema,
    PaginatedLinks: PaginatedLinksSchema,
    ParameterDefault: ParameterDefaultSchema,
    ParameterRep: ParameterRepSchema,
    ParentAndSelfLinks: ParentAndSelfLinksSchema,
    ParentLink: ParentLinkSchema,
    ParentResourceRep: ParentResourceRepSchema,
    PatchFailedErrorRep: PatchFailedErrorRepSchema,
    PatchOperation: PatchOperationSchema,
    PatchSegmentScheduledChangeInput: PatchSegmentScheduledChangeInputSchema,
    PatchWithComment: PatchWithCommentSchema,
    Phase: PhaseSchema,
    PhaseConfiguration: PhaseConfigurationSchema,
    PhaseInfo: PhaseInfoSchema,
    PhaseStatus: PhaseStatusSchema,
    PinnedSkillToolRef: PinnedSkillToolRefSchema,
    PipelineRelease: PipelineReleaseSchema,
    PipelineReleaseAudience: PipelineReleaseAudienceSchema,
    PipelineReleaseAudienceConfigInput: PipelineReleaseAudienceConfigInputSchema,
    PipelineReleaseGuardianConfiguration: PipelineReleaseGuardianConfigurationSchema,
    PipelineReleaseGuardianConfigurationInput: PipelineReleaseGuardianConfigurationInputSchema,
    PipelineReleasePhase: PipelineReleasePhaseSchema,
    PipelineReleaseProgression: PipelineReleaseProgressionSchema,
    PipelineReleaseProgressionCollection: PipelineReleaseProgressionCollectionSchema,
    PipelineReleaseStrategy: PipelineReleaseStrategySchema,
    PostDeploymentEventInput: PostDeploymentEventInputSchema,
    PostEnvironmentReleasePlanRequest: PostEnvironmentReleasePlanRequestSchema,
    PostFlagScheduledChangesInput: PostFlagScheduledChangesInputSchema,
    PostInsightGroupParams: PostInsightGroupParamsSchema,
    PostSegmentScheduledChangeInput: PostSegmentScheduledChangeInputSchema,
    Prerequisite: PrerequisiteSchema,
    Project: ProjectSchema,
    ProjectPost: ProjectPostSchema,
    ProjectRep: ProjectRepSchema,
    ProjectSummary: ProjectSummarySchema,
    ProjectSummaryCollection: ProjectSummaryCollectionSchema,
    Projects: ProjectsSchema,
    PromptSnippet: PromptSnippetSchema,
    PromptSnippetPatch: PromptSnippetPatchSchema,
    PromptSnippetPost: PromptSnippetPostSchema,
    PromptSnippets: PromptSnippetsSchema,
    PullRequestCollectionRep: PullRequestCollectionRepSchema,
    PullRequestLeadTimeRep: PullRequestLeadTimeRepSchema,
    PullRequestRep: PullRequestRepSchema,
    PutDefaultEnvironmentReleasePlanRequest: PutDefaultEnvironmentReleasePlanRequestSchema,
    PutEnvironmentReleasePlanRequest: PutEnvironmentReleasePlanRequestSchema,
    PutFlagReleasePlanRequest: PutFlagReleasePlanRequestSchema,
    QuickStats: QuickStatsSchema,
    RandomizationSettingsPut: RandomizationSettingsPutSchema,
    RandomizationSettingsRep: RandomizationSettingsRepSchema,
    RandomizationUnitInput: RandomizationUnitInputSchema,
    RandomizationUnitRep: RandomizationUnitRepSchema,
    RateLimitedErrorRep: RateLimitedErrorRepSchema,
    RecentTriggerBody: RecentTriggerBodySchema,
    RedshiftDataExportCompletedArtifactsRep: RedshiftDataExportCompletedArtifactsRepSchema,
    ReferenceRep: ReferenceRepSchema,
    RelatedAIConfig: RelatedAIConfigSchema,
    RelatedExperiment: RelatedExperimentSchema,
    RelatedExperimentRep: RelatedExperimentRepSchema,
    RelatedFlag: RelatedFlagSchema,
    RelayAutoConfigCollectionRep: RelayAutoConfigCollectionRepSchema,
    RelayAutoConfigPost: RelayAutoConfigPostSchema,
    RelayAutoConfigRep: RelayAutoConfigRepSchema,
    ReleaseHealthCheckFailure: ReleaseHealthCheckFailureSchema,
    ReleaseHealthCheckKind: ReleaseHealthCheckKindSchema,
    ReleaseMetric: ReleaseMetricSchema,
    ReleaseMetricStatus: ReleaseMetricStatusSchema,
    ReleasePipeline: ReleasePipelineSchema,
    ReleasePipelineCollection: ReleasePipelineCollectionSchema,
    ReleaseStatus: ReleaseStatusSchema,
    ReleaseStatusReason: ReleaseStatusReasonSchema,
    ReleaseStep: ReleaseStepSchema,
    ReleaseType: ReleaseTypeSchema,
    RepositoryCollectionRep: RepositoryCollectionRepSchema,
    RepositoryRep: RepositoryRepSchema,
    ResourceAccess: ResourceAccessSchema,
    ResourceCategory: ResourceCategorySchema,
    ResourceIDResponse: ResourceIDResponseSchema,
    ResourceId: ResourceIdSchema,
    ResourceKind: ResourceKindSchema,
    ResourceSummary: ResourceSummarySchema,
    RestrictedModelError: RestrictedModelErrorSchema,
    RestrictedModelsRequest: RestrictedModelsRequestSchema,
    RestrictedModelsResponse: RestrictedModelsResponseSchema,
    ReviewOutput: ReviewOutputSchema,
    ReviewResponse: ReviewResponseSchema,
    RoleAttributeMap: RoleAttributeMapSchema,
    RoleAttributeValues: RoleAttributeValuesSchema,
    RoleType: RoleTypeSchema,
    Rollout: RolloutSchema,
    RootResponse: RootResponseSchema,
    Rule: RuleSchema,
    RuleClause: RuleClauseSchema,
    ScheduleKind: ScheduleKindSchema,
    SdkKey: SdkKeySchema,
    SdkKeyForPutSdkKeyViews: SdkKeyForPutSdkKeyViewsSchema,
    SdkKeyKind: SdkKeyKindSchema,
    SdkKeyListItem: SdkKeyListItemSchema,
    SdkKeyPatch: SdkKeyPatchSchema,
    SdkKeyPost: SdkKeyPostSchema,
    SdkKeyViewsPut: SdkKeyViewsPutSchema,
    SdkKeys: SdkKeysSchema,
    SdkKeysEnvironmentSummary: SdkKeysEnvironmentSummarySchema,
    SdkKeysForGetSdkKeys: SdkKeysForGetSdkKeysSchema,
    SdkKeysSelfLink: SdkKeysSelfLinkSchema,
    SdkListRep: SdkListRepSchema,
    SdkVersionDetailsRep: SdkVersionDetailsRepSchema,
    SdkVersionListRep: SdkVersionListRepSchema,
    SdkVersionRep: SdkVersionRepSchema,
    SegmentBody: SegmentBodySchema,
    SegmentId: SegmentIdSchema,
    SegmentInstruction: SegmentInstructionSchema,
    SegmentMetadata: SegmentMetadataSchema,
    SegmentScheduledChange: SegmentScheduledChangeSchema,
    SegmentScheduledChangeStatus: SegmentScheduledChangeStatusSchema,
    SegmentScheduledChanges: SegmentScheduledChangesSchema,
    SegmentScheduledChangesLink: SegmentScheduledChangesLinkSchema,
    SegmentTarget: SegmentTargetSchema,
    SegmentUserList: SegmentUserListSchema,
    SegmentUserState: SegmentUserStateSchema,
    SegmentsSummary: SegmentsSummarySchema,
    SeriesListRep: SeriesListRepSchema,
    SeriesListRepFloat: SeriesListRepFloatSchema,
    SeriesMetadataRep: SeriesMetadataRepSchema,
    SeriesTimeSliceRep: SeriesTimeSliceRepSchema,
    SeriesTimeSliceRepFloat: SeriesTimeSliceRepFloatSchema,
    SimpleHoldoutRep: SimpleHoldoutRepSchema,
    SkillToolRef: SkillToolRefSchema,
    SnippetReference: SnippetReferenceSchema,
    SnippetReferences: SnippetReferencesSchema,
    SourceEnv: SourceEnvSchema,
    StageInput: StageInputSchema,
    StageOutput: StageOutputSchema,
    StaleFlagData: StaleFlagDataSchema,
    StartEnvironmentReleaseBadRequest: StartEnvironmentReleaseBadRequestSchema,
    StartEnvironmentReleaseRequest: StartEnvironmentReleaseRequestSchema,
    Statement: StatementSchema,
    StatementPost: StatementPostSchema,
    StatementPostList: StatementPostListSchema,
    StatisticCollectionRep: StatisticCollectionRepSchema,
    StatisticRep: StatisticRepSchema,
    StatisticsRoot: StatisticsRootSchema,
    StatusConflictErrorRep: StatusConflictErrorRepSchema,
    StatusResponse: StatusResponseSchema,
    StatusServiceUnavailable: StatusServiceUnavailableSchema,
    StopEnvironmentReleaseRequest: StopEnvironmentReleaseRequestSchema,
    StoreIntegrationError: StoreIntegrationErrorSchema,
    SubjectDataRep: SubjectDataRepSchema,
    TagsCollection: TagsCollectionSchema,
    TagsLink: TagsLinkSchema,
    Target: TargetSchema,
    TargetResourceRep: TargetResourceRepSchema,
    Team: TeamSchema,
    TeamCustomRole: TeamCustomRoleSchema,
    TeamCustomRoles: TeamCustomRolesSchema,
    TeamImportsRep: TeamImportsRepSchema,
    TeamMaintainers: TeamMaintainersSchema,
    TeamMembers: TeamMembersSchema,
    TeamProjects: TeamProjectsSchema,
    Teams: TeamsSchema,
    TimestampRep: TimestampRepSchema,
    Token: TokenSchema,
    TokenSummary: TokenSummarySchema,
    Tokens: TokensSchema,
    ToolReference: ToolReferenceSchema,
    ToolReferences: ToolReferencesSchema,
    ToolSkillReference: ToolSkillReferenceSchema,
    TreatmentInput: TreatmentInputSchema,
    TreatmentParameterInput: TreatmentParameterInputSchema,
    TreatmentRep: TreatmentRepSchema,
    TreatmentsInput: TreatmentsInputSchema,
    TriggerType: TriggerTypeSchema,
    TriggerWorkflowCollectionRep: TriggerWorkflowCollectionRepSchema,
    TriggerWorkflowRep: TriggerWorkflowRepSchema,
    TrustPolicyDetails: TrustPolicyDetailsSchema,
    TrustPolicyStatement: TrustPolicyStatementSchema,
    UnauthorizedErrorRep: UnauthorizedErrorRepSchema,
    UnixMillis: UnixMillisSchema,
    UnlinkResourceSuccessResponse: UnlinkResourceSuccessResponseSchema,
    UpdateAdaptiveTriggerRequest: UpdateAdaptiveTriggerRequestSchema,
    UpdatePhaseStatusInput: UpdatePhaseStatusInputSchema,
    UpdateReleasePipelineInput: UpdateReleasePipelineInputSchema,
    UpsertContextKindPayload: UpsertContextKindPayloadSchema,
    UpsertFlagDefaultsPayload: UpsertFlagDefaultsPayloadSchema,
    UpsertResponseRep: UpsertResponseRepSchema,
    UrlMatcher: UrlMatcherSchema,
    UrlMatchers: UrlMatchersSchema,
    UrlPost: UrlPostSchema,
    User: UserSchema,
    UserFlagSetting: UserFlagSettingSchema,
    UserFlagSettings: UserFlagSettingsSchema,
    UserRecord: UserRecordSchema,
    UserSegment: UserSegmentSchema,
    UserSegmentRule: UserSegmentRuleSchema,
    UserSegments: UserSegmentsSchema,
    Users: UsersSchema,
    UsersRep: UsersRepSchema,
    ValidationFailedErrorRep: ValidationFailedErrorRepSchema,
    ValuePut: ValuePutSchema,
    Variation: VariationSchema,
    VariationEvalSummary: VariationEvalSummarySchema,
    VariationOrRolloutRep: VariationOrRolloutRepSchema,
    VariationSkill: VariationSkillSchema,
    VariationSkillPost: VariationSkillPostSchema,
    VariationSummary: VariationSummarySchema,
    VariationTool: VariationToolSchema,
    VariationToolPost: VariationToolPostSchema,
    VersionsRep: VersionsRepSchema,
    View: ViewSchema,
    ViewLinkRequest: ViewLinkRequestSchema,
    ViewLinkRequestFilter: ViewLinkRequestFilterSchema,
    ViewLinkRequestKeys: ViewLinkRequestKeysSchema,
    ViewLinkRequestSegmentIdentifier: ViewLinkRequestSegmentIdentifierSchema,
    ViewLinkRequestSegmentIdentifiers: ViewLinkRequestSegmentIdentifiersSchema,
    ViewLinkedResource: ViewLinkedResourceSchema,
    ViewLinkedResourceDetails: ViewLinkedResourceDetailsSchema,
    ViewLinkedResources: ViewLinkedResourcesSchema,
    ViewPatch: ViewPatchSchema,
    ViewPost: ViewPostSchema,
    ViewResourceSummary: ViewResourceSummarySchema,
    ViewSummary: ViewSummarySchema,
    Views: ViewsSchema,
    ViewsAccess: ViewsAccessSchema,
    ViewsAccessAllowedReason: ViewsAccessAllowedReasonSchema,
    ViewsAccessAllowedRep: ViewsAccessAllowedRepSchema,
    ViewsAccessDenied: ViewsAccessDeniedSchema,
    ViewsAccessDeniedReason: ViewsAccessDeniedReasonSchema,
    ViewsAccessRep: ViewsAccessRepSchema,
    ViewsLink: ViewsLinkSchema,
    ViewsMaintainerMember: ViewsMaintainerMemberSchema,
    ViewsMaintainerTeam: ViewsMaintainerTeamSchema,
    ViewsMemberSummary: ViewsMemberSummarySchema,
    ViewsMemberTeamSummaryRep: ViewsMemberTeamSummaryRepSchema,
    ViewsPaginatedLinks: ViewsPaginatedLinksSchema,
    ViewsSelfLink: ViewsSelfLinkSchema,
    WarehouseDestinationSetupScriptRep: WarehouseDestinationSetupScriptRepSchema,
    Webhook: WebhookSchema,
    Webhooks: WebhooksSchema,
    WeightedVariation: WeightedVariationSchema,
    WorkflowTemplateMetadata: WorkflowTemplateMetadataSchema,
    WorkflowTemplateOutput: WorkflowTemplateOutputSchema,
    WorkflowTemplateParameter: WorkflowTemplateParameterSchema,
    WorkflowTemplatesListingOutputRep: WorkflowTemplatesListingOutputRepSchema,
    ApprovalRequestPatchInput: ApprovalRequestPatchInputSchema,
    CompleteSetupPostBody: CompleteSetupPostBodySchema,
    CreateCopyFlagConfigApprovalRequestRequest: CreateCopyFlagConfigApprovalRequestRequestSchema,
    CreateFlagConfigApprovalRequestRequest: CreateFlagConfigApprovalRequestRequestSchema,
    CustomProperty: CustomPropertySchema,
    FlagDefaultsRep: FlagDefaultsRepSchema,
    FlagLinkPost: FlagLinkPostSchema,
    FlagSempatch: FlagSempatchSchema,
    FollowersPerFlag: FollowersPerFlagSchema,
    GetAnnouncementsPublic200Response: GetAnnouncementsPublic200ResponseSchema,
    InstructionUserRequest: InstructionUserRequestSchema,
    IpList: IpListSchema,
    MembersPatchInput: MembersPatchInputSchema,
    OauthClientPost: OauthClientPostSchema,
    PatchFlagsRequest: PatchFlagsRequestSchema,
    PatchIpAllowlistConfigRequest: PatchIpAllowlistConfigRequestSchema,
    PatchIpAllowlistEntryRequest: PatchIpAllowlistEntryRequestSchema,
    PatchSegmentExpiringTargetInputRep: PatchSegmentExpiringTargetInputRepSchema,
    PatchSegmentExpiringTargetInstruction: PatchSegmentExpiringTargetInstructionSchema,
    PatchSegmentInstruction: PatchSegmentInstructionSchema,
    PatchSegmentRequest: PatchSegmentRequestSchema,
    PatchUsersRequest: PatchUsersRequestSchema,
    PermissionGrantInput: PermissionGrantInputSchema,
    PostApprovalRequestApplyRequest: PostApprovalRequestApplyRequestSchema,
    PostApprovalRequestReviewRequest: PostApprovalRequestReviewRequestSchema,
    PutBranch: PutBranchSchema,
    RepositoryPost: RepositoryPostSchema,
    SourceFlag: SourceFlagSchema,
    SubscriptionPost: SubscriptionPostSchema,
    TeamPatchInput: TeamPatchInputSchema,
    TeamPostInput: TeamPostInputSchema,
    TeamsPatchInput: TeamsPatchInputSchema,
    TriggerPost: TriggerPostSchema,
    UpsertPayloadRep: UpsertPayloadRepSchema,
    WarehouseSetupScriptPostBody: WarehouseSetupScriptPostBodySchema,
    WebhookPost: WebhookPostSchema,
  })
  .get('/api/v2', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RootResponse', 429: 'RateLimitedErrorRep' },
    detail: {
      tags: ['Other'],
      summary: 'Root resource',
      description:
        "Get all of the resource categories the API supports. In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.",
      operationId: 'getRoot',
    },
  })
  .get('/api/v2/account/relay-auto-configs', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'RelayAutoConfigCollectionRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Relay Proxy configurations'],
      summary: 'List Relay Proxy configs',
      description: 'Get a list of Relay Proxy configurations in the account.',
      operationId: 'getRelayProxyConfigs',
    },
  })
  .post('/api/v2/account/relay-auto-configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RelayAutoConfigPost',
    response: {
      201: 'RelayAutoConfigRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Relay Proxy configurations'],
      summary: 'Create a new Relay Proxy config',
      description: 'Create a Relay Proxy config.',
      operationId: 'postRelayAutoConfig',
    },
  })
  .get('/api/v2/account/relay-auto-configs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRelayProxyConfigParams,
    response: {
      200: 'RelayAutoConfigRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Relay Proxy configurations'],
      summary: 'Get Relay Proxy config',
      description: 'Get a single Relay Proxy auto config by ID.',
      operationId: 'getRelayProxyConfig',
    },
  })
  .delete('/api/v2/account/relay-auto-configs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRelayAutoConfigParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Relay Proxy configurations'],
      summary: 'Delete Relay Proxy config by ID',
      description: 'Delete a Relay Proxy config.',
      operationId: 'deleteRelayAutoConfig',
    },
  })
  .patch('/api/v2/account/relay-auto-configs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchRelayAutoConfigParams,
    body: 'PatchWithComment',
    response: {
      200: 'RelayAutoConfigRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      422: 'PatchFailedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Relay Proxy configurations'],
      summary: 'Update a Relay Proxy config',
      description:
        'Update a Relay Proxy configuration. Updating a configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      operationId: 'patchRelayAutoConfig',
    },
  })
  .post('/api/v2/account/relay-auto-configs/:id/reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetRelayAutoConfigParams,
    query: ApiModel.resetRelayAutoConfigQuery,
    response: {
      200: 'RelayAutoConfigRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Relay Proxy configurations'],
      summary: 'Reset Relay Proxy configuration key',
      description:
        "Reset a Relay Proxy configuration's secret key with an optional expiry time for the old key.",
      operationId: 'resetRelayAutoConfig',
    },
  })
  .get('/api/v2/applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApplicationsQuery,
    response: {
      200: 'ApplicationCollectionRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Applications (beta)'],
      summary: 'Get applications',
      description:
        '\nGet a list of applications.\n\n### Expanding the applications response\n\nLaunchDarkly supports expanding the "Get applications" response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `flags` includes details on the flags that have been evaluated by the application\n\nFor example, use `?expand=flags` to include the `flags` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getApplications',
    },
  })
  .get('/api/v2/applications/:applicationKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApplicationParams,
    query: ApiModel.getApplicationQuery,
    response: {
      200: 'ApplicationRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Applications (beta)'],
      summary: 'Get application by key',
      description:
        '\nRetrieve an application by the application key.\n\n### Expanding the application response\n\nLaunchDarkly supports expanding the "Get application" response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `flags` includes details on the flags that have been evaluated by the application\n\nFor example, use `?expand=flags` to include the `flags` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getApplication',
    },
  })
  .delete('/api/v2/applications/:applicationKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApplicationParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Applications (beta)'],
      summary: 'Delete application',
      description: 'Delete an application.',
      operationId: 'deleteApplication',
    },
  })
  .patch('/api/v2/applications/:applicationKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApplicationParams,
    body: 'JSONPatch',
    response: {
      200: 'ApplicationRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Applications (beta)'],
      summary: 'Update application',
      description:
        'Update an application. You can update the `description` and `kind` fields. Requires a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes to the application. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      operationId: 'patchApplication',
    },
  })
  .get('/api/v2/applications/:applicationKey/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApplicationVersionsParams,
    query: ApiModel.getApplicationVersionsQuery,
    response: {
      200: 'ApplicationVersionsCollectionRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Applications (beta)'],
      summary: 'Get application versions by application key',
      description: 'Get a list of versions for a specific application in an account.',
      operationId: 'getApplicationVersions',
    },
  })
  .delete('/api/v2/applications/:applicationKey/versions/:versionKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApplicationVersionParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Applications (beta)'],
      summary: 'Delete application version',
      description: 'Delete an application version.',
      operationId: 'deleteApplicationVersion',
    },
  })
  .patch('/api/v2/applications/:applicationKey/versions/:versionKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApplicationVersionParams,
    body: 'JSONPatch',
    response: {
      200: 'ApplicationVersionRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Applications (beta)'],
      summary: 'Update application version',
      description:
        'Update an application version. You can update the `supported` field. Requires a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes to the application version. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      operationId: 'patchApplicationVersion',
    },
  })
  .get('/api/v2/approval-requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApprovalRequestsQuery,
    response: {
      200: 'ExpandableApprovalRequestsResponse',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Approvals'],
      summary: 'List approval requests',
      description:
        'Get all approval requests.\n\n### Filtering approvals\n\nLaunchDarkly supports the `filter` query param for filtering, with the following fields:\n\n- `notifyMemberIds` filters for only approvals that are assigned to a member in the specified list. For example: `filter=notifyMemberIds anyOf ["memberId1", "memberId2"]`.\n- `requestorId` filters for only approvals that correspond to the ID of the member who requested the approval. For example: `filter=requestorId equals 457034721476302714390214`.\n- `resourceId` filters for only approvals that correspond to the the specified resource identifier. For example: `filter=resourceId equals proj/my-project:env/my-environment:flag/my-flag`.\n- `resourceKind` filters for only approvals that correspond to the specified resource kind. For example: `filter=resourceKind equals flag`. Currently, `flag`, `segment`, and `aiConfig` resource kinds are supported.\n- `reviewStatus` filters for only approvals which correspond to the review status in the specified list. The possible values are `approved`, `declined`, and `pending`. For example: `filter=reviewStatus anyOf ["pending", "approved"]`.\n- `status` filters for only approvals which correspond to the status in the specified list. The possible values are `pending`, `scheduled`, `failed`, and `completed`. For example: `filter=status anyOf ["pending", "scheduled"]`.\n- `creationDate` filters for only approvals created before or after a time. Use the `before` or `after` operator with Unix milliseconds or an RFC 3339 timestamp in quotes. Both are exclusive. For example: `filter=creationDate after 1794000000000` or `filter=creationDate after "2026-11-10T00:00:00Z", creationDate before "2026-11-17T00:00:00Z"`. URL-encode a `+` in a timestamp\'s offset as `%2B`, or use `Z`.\n\nYou can also apply multiple filters at once. For example, setting `filter=projectKey equals my-project, reviewStatus anyOf ["pending","approved"]` matches approval requests which correspond to the `my-project` project key, and a review status of either `pending` or `approved`.\n\n### Expanding approval response\n\nLaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:\n\n- `flag` includes the flag the approval request belongs to\n- `project` includes the project the approval request belongs to\n- `environments` includes the environments the approval request relates to\n\nFor example, `expand=project,flag` includes the `project` and `flag` fields in the response.\n',
      operationId: 'getApprovalRequests',
    },
  })
  .post('/api/v2/approval-requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateApprovalRequestRequest',
    response: {
      201: 'ApprovalRequestResponse',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Approvals'],
      summary: 'Create approval request',
      description:
        'Create an approval request.\n\nThis endpoint requires a list of `instructions`, in semantic patch format, that will be applied when the approval request is approved and applied.\n\n### Flags\n\nIf you are creating an approval request for a flag, you can use the following `instructions`:\n\n- `addVariation`\n- `removeVariation`\n- `updateVariation`\n- `updateDefaultVariation`\n\nFor details on using these instructions, read [Update feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag).\n\nTo create an approval for a flag specific to an environment, use [Create approval request for a flag](https://launchdarkly.com/docs/api/approvals/post-approval-request-for-flag).\n\n### AgentControl\n\nIf you are creating an approval request for an AgentControl config, you can use the semantic patch instructions listed under [Update config targeting](https://launchdarkly.com/docs/api/agent-control/patch-ai-config-targeting).\n\n### Segments\n\nIf you are creating an approval request for a segment, you can use the semantic patch instructions listed under [Patch segment](https://launchdarkly.com/docs/api/segments/patch-segment).\n',
      operationId: 'postApprovalRequest',
    },
  })
  .get('/api/v2/approval-requests/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApprovalRequestParams,
    query: ApiModel.getApprovalRequestQuery,
    response: {
      200: 'ExpandableApprovalRequestResponse',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Approvals'],
      summary: 'Get approval request',
      description:
        'Get an approval request by approval request ID.\n\n### Expanding approval response\n\nLaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:\n\n- `environments` includes the environments the approval request relates to\n- `flag` includes the flag the approval request belongs to\n- `project` includes the project the approval request belongs to\n- `resource` includes details on the resource (flag or segment) the approval request relates to\n\nFor example, `expand=project,flag` includes the `project` and `flag` fields in the response.\n',
      operationId: 'getApprovalRequest',
    },
  })
  .delete('/api/v2/approval-requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApprovalRequestParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Approvals'],
      summary: 'Delete approval request',
      description: 'Delete an approval request.',
      operationId: 'deleteApprovalRequest',
    },
  })
  .patch('/api/v2/approval-requests/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApprovalRequestParams,
    body: 'ApprovalRequestPatchInput',
    response: {
      200: 'FlagConfigApprovalRequestResponse',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Approvals (beta)'],
      summary: 'Update approval request',
      description:
        'Perform a partial update to an approval request. Updating an approval request uses the semantic patch format. This endpoint works with any approval requests.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating an approval request.\n\n#### addReviewers\n\nAdds the specified members and teams to the existing list of reviewers. You must include at least one of `notifyMemberIds` and `notifyTeamKeys`.\n\n##### Parameters\n\n- `notifyMemberIds`: (Optional) List of member IDs.\n- `notifyTeamKeys`: (Optional) List of team keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addReviewers",\n    "notifyMemberIds": [ "user-key-123abc", "user-key-456def" ],\n    "notifyTeamKeys": [ "team-key-789abc"]\n  }]\n}\n```\n\n#### updateDescription\n\nUpdates the description (title) of the approval request.\n\n##### Parameters\n\n- `value`: (Required) The new description for the approval request. Must be non-empty and no more than 5000 characters.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateDescription",\n    "value": "Updated approval request title"\n  }]\n}\n```\n',
      operationId: 'patchApprovalRequest',
    },
  })
  .post('/api/v2/approval-requests/:id/apply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApprovalRequestApplyParams,
    body: 'PostApprovalRequestApplyRequest',
    response: {
      200: 'ApprovalRequestResponse',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Approvals'],
      summary: 'Apply approval request',
      description:
        'Apply an approval request that has been approved. This endpoint works with any approval requests.',
      operationId: 'postApprovalRequestApply',
    },
  })
  .post('/api/v2/approval-requests/:id/reviews', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApprovalRequestReviewParams,
    body: 'PostApprovalRequestReviewRequest',
    response: {
      200: 'ApprovalRequestResponse',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Approvals'],
      summary: 'Review approval request',
      description: 'Review an approval request by approving or denying changes.',
      operationId: 'postApprovalRequestReview',
    },
  })
  .get('/api/v2/auditlog', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAuditLogEntriesQuery,
    response: {
      200: 'AuditLogEntryListingRepCollection',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Audit log'],
      summary: 'List audit log entries',
      description:
        'Get a list of all audit log entries. The query parameters let you restrict the results that return by date ranges, resource specifiers, or a full-text search query.\n\nLaunchDarkly uses a resource specifier syntax to name resources or collections of resources. To learn more, read [Specifying resources in the advanced editor](https://launchdarkly.com/docs/home/account/roles/role-resources#specifying-resources-in-the-advanced-editor).\n',
      operationId: 'getAuditLogEntries',
    },
  })
  .post('/api/v2/auditlog', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postAuditLogEntriesQuery,
    body: 'StatementPostList',
    response: {
      200: 'AuditLogEntryListingRepCollection',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Audit log'],
      summary: 'Search audit log entries',
      description:
        'Search your audit log entries. The query parameters let you restrict the results that return by date ranges, or a full-text search query. The request body lets you restrict the results that return by resource specifiers.\n\nLaunchDarkly uses a resource specifier syntax to name resources or collections of resources. To learn more, read [Specifying resources in the advanced editor](https://launchdarkly.com/docs/home/account/roles/role-resources#specifying-resources-in-the-advanced-editor).\n',
      operationId: 'postAuditLogEntries',
    },
  })
  .post('/api/v2/auditlog/counts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postAuditLogEntryCountsQuery,
    body: 'StatementPostList',
    response: {
      200: 'CountBucketsResult',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Audit log'],
      summary: 'Get audit log entry counts',
      description:
        'Returns aggregate counts of audit log entries per time bucket. Used for dashboard overlays that show flag targeting changes.',
      operationId: 'postAuditLogEntryCounts',
    },
  })
  .get('/api/v2/auditlog/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAuditLogEntryParams,
    response: {
      200: 'AuditLogEntryRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Audit log'],
      summary: 'Get audit log entry',
      description:
        'Fetch a detailed audit log entry representation. The detailed representation includes several fields that are not present in the summary representation, including:\n\n- `previousVersion`: a JSON representation of the previous version of the entity.\n- `currentVersion`: a JSON representation of the current version of the entity.\n- `delta`: the JSON patch body that was used in the request to update the entity. This is only included if the update was made through a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch). It is null when the update was made using [semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch). Because most [flag updates](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag) are made using semantic patch, this field is rarely returned.\n',
      operationId: 'getAuditLogEntry',
    },
  })
  .get('/api/v2/caller-identity', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CallerIdentityRep', 401: 'UnauthorizedErrorRep', 429: 'RateLimitedErrorRep' },
    detail: {
      tags: ['Other'],
      summary: 'Identify the caller',
      description:
        'Get basic information about the identity used (session cookie, API token, SDK keys, etc.) to call the API',
      operationId: 'getCallerIdentity',
    },
  })
  .get('/api/v2/code-refs/extinctions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getExtinctionsQuery,
    response: {
      200: 'ExtinctionCollectionRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'List extinctions',
      description:
        'Get a list of all extinctions. LaunchDarkly creates an extinction event after you remove all code references to a flag. To learn more, read [About extinction events](https://launchdarkly.com/docs/home/observability/code-references#about-extinction-events).',
      operationId: 'getExtinctions',
    },
  })
  .get('/api/v2/code-refs/repositories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRepositoriesQuery,
    response: {
      200: 'RepositoryCollectionRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'List repositories',
      description:
        'Get a list of connected repositories. Optionally, you can include branch metadata with the `withBranches` query parameter. Embed references for the default branch with `ReferencesForDefaultBranch`. You can also filter the list of code references by project key and flag key.',
      operationId: 'getRepositories',
    },
  })
  .post('/api/v2/code-refs/repositories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RepositoryPost',
    response: {
      200: 'RepositoryRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Create repository',
      description: 'Create a repository with the specified name.',
      operationId: 'postRepository',
    },
  })
  .get('/api/v2/code-refs/repositories/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRepositoryParams,
    response: {
      200: 'RepositoryRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Get repository',
      description: 'Get a single repository by name.',
      operationId: 'getRepository',
    },
  })
  .delete('/api/v2/code-refs/repositories/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRepositoryParams,
    response: {
      204: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Delete repository',
      description: 'Delete a repository with the specified name.',
      operationId: 'deleteRepository',
    },
  })
  .patch('/api/v2/code-refs/repositories/:repo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchRepositoryParams,
    body: 'JSONPatch',
    response: {
      200: 'RepositoryRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Update repository',
      description:
        "Update a repository's settings. Updating repository settings uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).",
      operationId: 'patchRepository',
    },
  })
  .post('/api/v2/code-refs/repositories/:repo/branch-delete-tasks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteBranchesParams,
    body: ApiModel.deleteBranchesBody,
    response: {
      200: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Delete branches',
      description: 'Asynchronously delete a number of branches.',
      operationId: 'deleteBranches',
    },
  })
  .get('/api/v2/code-refs/repositories/:repo/branches', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBranchesParams,
    response: {
      200: 'BranchCollectionRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'List branches',
      description: 'Get a list of branches.',
      operationId: 'getBranches',
    },
  })
  .get('/api/v2/code-refs/repositories/:repo/branches/:branch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBranchParams,
    query: ApiModel.getBranchQuery,
    response: {
      200: 'BranchRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Get branch',
      description: 'Get a specific branch in a repository.',
      operationId: 'getBranch',
    },
  })
  .put('/api/v2/code-refs/repositories/:repo/branches/:branch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putBranchParams,
    body: 'PutBranch',
    response: {
      200: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Upsert branch',
      description:
        "Create a new branch if it doesn't exist, or update the branch if it already exists.",
      operationId: 'putBranch',
    },
  })
  .post(
    '/api/v2/code-refs/repositories/:repo/branches/:branch/extinction-events',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postExtinctionParams,
      body: 'ExtinctionListPost',
      response: {
        200: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Code references'],
        summary: 'Create extinction',
        description: 'Create a new extinction.',
        operationId: 'postExtinction',
      },
    },
  )
  .get('/api/v2/code-refs/statistics', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'StatisticsRoot',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Get links to code reference repositories for each project',
      description: 'Get links for all projects that have code references.',
      operationId: 'getRootStatistic',
    },
  })
  .get('/api/v2/code-refs/statistics/:projectKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStatisticsParams,
    query: ApiModel.getStatisticsQuery,
    response: {
      200: 'StatisticCollectionRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Code references'],
      summary: 'Get code references statistics for flags',
      description:
        'Get statistics about all the code references across repositories for all flags in your project that have code references in the default branch, for example, `main`. Optionally, you can include the `flagKey` query parameter to limit your request to statistics about code references for a single flag. This endpoint returns the number of references to your flag keys in your repositories, as well as a link to each repository.',
      operationId: 'getStatistics',
    },
  })
  .get('/api/v2/destinations', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Destinations',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Data Export destinations'],
      summary: 'List destinations',
      description:
        'Get a list of Data Export destinations configured across all projects and environments.',
      operationId: 'getDestinations',
    },
  })
  .post('/api/v2/destinations/generate-warehouse-destination-key-pair', () => { throw new Error('Not implemented') }, {
    response: {
      201: 'GenerateWarehouseDestinationKeyPairPostRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Data Export destinations'],
      summary: 'Generate Snowflake destination key pair',
      description:
        'Generate key pair to allow Data Export to authenticate into a Snowflake warehouse destination',
      operationId: 'postGenerateWarehouseDestinationKeyPair',
    },
  })
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-trust-policy',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postGenerateTrustPolicyParams,
      response: {
        201: 'GenerateTrustPolicyPostRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Data Export destinations'],
        summary: 'Generate trust policy',
        description:
          'Trust policy to allow Data Export to assume the role and perform operations on AWS resources',
        operationId: 'postGenerateTrustPolicy',
      },
    },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-warehouse-destination-key-pair',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postGenerateProjectEnvWarehouseDestinationKeyPairParams,
      response: {
        201: 'GenerateWarehouseDestinationKeyPairPostRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Data Export destinations'],
        summary: 'Generate Snowflake destination key pair',
        description:
          'Generate key pair to allow Data Export to authenticate into a Snowflake warehouse destination',
        operationId: 'postGenerateProjectEnvWarehouseDestinationKeyPair',
      },
    },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/complete-setup',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postCompleteWarehouseDestinationSetupParams,
      body: 'CompleteSetupPostBody',
      response: {
        201: 'Destination',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Data Export destinations'],
        summary: 'Complete warehouse destination setup',
        description:
          'Complete the setup of a warehouse destination by providing the Snowflake host address and the public keys from the /setup response. The custom names are read from the stored configuration.',
        operationId: 'postCompleteWarehouseDestinationSetup',
      },
    },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/setup',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postGenerateWarehouseDestinationSetupScriptParams,
      body: 'WarehouseSetupScriptPostBody',
      response: {
        201: 'WarehouseDestinationSetupScriptRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Data Export destinations'],
        summary: 'Generate warehouse destination setup script',
        description:
          'Generate the SQL setup script required to prepare a warehouse for LaunchDarkly Data Export. For Snowflake, this also generates a key pair. Custom Snowflake object names may be provided. If omitted, defaults are used.',
        operationId: 'postGenerateWarehouseDestinationSetupScript',
      },
    },
  )
  .post('/api/v2/destinations/:projectKey/:environmentKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postDestinationParams,
    body: 'DestinationPost',
    response: {
      201: 'Destination',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Data Export destinations'],
      summary: 'Create Data Export destination',
      description:
        "\nCreate a new Data Export destination.\n\nIn the `config` request body parameter, the fields required depend on the type of Data Export destination.\n\n<details>\n<summary>Click to expand <code>config</code> parameter details</summary>\n\n#### Azure Event Hubs\n\nTo create a Data Export destination with a `kind` of `azure-event-hubs`, the `config` object requires the following fields:\n\n* `namespace`: The Event Hub Namespace name\n* `name`: The Event Hub name\n* `policyName`: The shared access signature policy name. You can find your policy name in the settings of your Azure Event Hubs Namespace.\n* `policyKey`: The shared access signature key. You can find your policy key in the settings of your Azure Event Hubs Namespace.\n\n#### Google Cloud Pub/Sub\n\nTo create a Data Export destination with a `kind` of `google-pubsub`, the `config` object requires the following fields:\n\n* `project`: The Google PubSub project ID for the project to publish to\n* `topic`: The Google PubSub topic ID for the topic to publish to\n\n#### Amazon Kinesis\n\nTo create a Data Export destination with a `kind` of `kinesis`, the `config` object requires the following fields:\n\n* `region`: The Kinesis stream's AWS region key\n* `roleArn`: The Amazon Resource Name (ARN) of the AWS role that will be writing to Kinesis\n* `streamName`: The name of the Kinesis stream that LaunchDarkly is sending events to. This is not the ARN of the stream.\n\n#### mParticle\n\nTo create a Data Export destination with a `kind` of `mparticle`, the `config` object requires the following fields:\n\n* `apiKey`: The mParticle API key\n* `secret`: The mParticle API secret\n* `userIdentity`: The type of identifier you use to identify your end users in mParticle\n* `anonymousUserIdentity`: The type of identifier you use to identify your anonymous end users in mParticle\n\n#### Segment\n\nTo create a Data Export destination with a `kind` of `segment`, the `config` object requires the following fields:\n\n* `writeKey`: The Segment write key. This is used to authenticate calls from LaunchDarkly to Segment.\n\n#### Snowflake\n\nTo create a Data Export destination with a `kind` of `snowflake-v2`, the `config` object requires the following fields:\n\n* `publicKey`: The `publicKey` is returned as part of the [Generate Snowflake destination key pair](https://launchdarkly.com/docs/api/data-export-destinations/post-generate-warehouse-destination-key-pair) response. It is the `public_key` field.\n* `snowflakeHostAddress`: Your Snowflake account URL.\n\n</details>\n",
      operationId: 'postDestination',
    },
  })
  .get('/api/v2/destinations/:projectKey/:environmentKey/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDestinationParams,
    response: {
      200: 'Destination',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Data Export destinations'],
      summary: 'Get destination',
      description:
        'Get a single Data Export destination by ID. The destination must belong to the environment in the URL. Otherwise, the response is 404.',
      operationId: 'getDestination',
    },
  })
  .delete('/api/v2/destinations/:projectKey/:environmentKey/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteDestinationParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Data Export destinations'],
      summary: 'Delete Data Export destination',
      description:
        'Delete a Data Export destination by ID. The destination must belong to the environment in the URL. Otherwise, the response is 404.',
      operationId: 'deleteDestination',
    },
  })
  .patch('/api/v2/destinations/:projectKey/:environmentKey/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchDestinationParams,
    body: 'JSONPatch',
    response: {
      200: 'Destination',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Data Export destinations'],
      summary: 'Update Data Export destination',
      description:
        'Update a Data Export destination. The destination must belong to the environment in the URL. Otherwise, the response is 404. Updating a destination uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      operationId: 'patchDestination',
    },
  })
  .get('/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFlagLinksParams,
    response: {
      200: 'FlagLinkCollectionRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Flag links (beta)'],
      summary: 'List flag links',
      description: 'Get a list of all flag links.',
      operationId: 'getFlagLinks',
    },
  })
  .post('/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createFlagLinkParams,
    body: 'FlagLinkPost',
    response: {
      201: 'FlagLinkRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Flag links (beta)'],
      summary: 'Create flag link',
      description:
        'Create a new flag link. Flag links let you reference external resources and associate them with your flags.',
      operationId: 'createFlagLink',
    },
  })
  .delete('/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFlagLinkParams,
    response: {
      204: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Flag links (beta)'],
      summary: 'Delete flag link',
      description: 'Delete a flag link by ID or key.',
      operationId: 'deleteFlagLink',
    },
  })
  .patch(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateFlagLinkParams,
      body: 'JSONPatch',
      response: {
        200: 'FlagLinkRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag links (beta)'],
        summary: 'Update flag link',
        description:
          'Update a flag link. Updating a flag link uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
        operationId: 'updateFlagLink',
      },
    },
  )
  .get('/api/v2/flag-status/:projectKey/:featureFlagKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeatureFlagStatusAcrossEnvironmentsParams,
    query: ApiModel.getFeatureFlagStatusAcrossEnvironmentsQuery,
    response: {
      200: 'FeatureFlagStatusAcrossEnvironments',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'Get flag status across environments',
      description: 'Get the status for a particular feature flag across environments.',
      operationId: 'getFeatureFlagStatusAcrossEnvironments',
    },
  })
  .get('/api/v2/flag-statuses/:projectKey/:environmentKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeatureFlagStatusesParams,
    response: {
      200: 'FeatureFlagStatuses',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'List feature flag statuses',
      description:
        "Get a list of statuses for all feature flags. The status includes the last time the feature flag was requested, as well as a state, which is one of the following:\n\n- `new`: You created the flag fewer than seven days ago and it has never been requested.\n- `active`: LaunchDarkly is receiving requests for this flag, but there are either multiple variations configured, or it is toggled off, or there have been changes to configuration in the past seven days.\n- `inactive`: You created the feature flag more than seven days ago, and hasn't been requested within the past seven days.\n- `launched`: LaunchDarkly is receiving requests for this flag, it is toggled on, there is only one variation configured, and there have been no changes to configuration in the past seven days.\n\nTo learn more, read [Flag statuses](https://launchdarkly.com/docs/home/observability/flag-status).\n",
      operationId: 'getFeatureFlagStatuses',
    },
  })
  .get('/api/v2/flag-statuses/:projectKey/:environmentKey/:featureFlagKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeatureFlagStatusParams,
    response: {
      200: 'FlagStatusRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'Get feature flag status',
      description: 'Get the status for a particular feature flag.',
      operationId: 'getFeatureFlagStatus',
    },
  })
  .get('/api/v2/flags/:projectKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeatureFlagsParams,
    query: ApiModel.getFeatureFlagsQuery,
    response: {
      200: 'FeatureFlags',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'List feature flags',
      description:
        'Get a list of all feature flags in the given project. You can include information specific to different environments by adding `env` query parameter. For example, setting `env=production` adds configuration details about your production environment to the response. You can also filter feature flags by tag with the `tag` query parameter.\n\n> #### Recommended use\n>\n> This endpoint can return a large amount of information. We recommend using some or all of these query parameters to decrease response time and overall payload size: `limit`, `env`, `query`, and `filter=creationDate`.\n\n### Filtering flags\n\nYou can filter on certain fields using the `filter` query parameter. For example, setting `filter=query:dark-mode,tags:beta+test` matches flags with the string `dark-mode` in their key or name, ignoring case, which also have the tags `beta` and `test`.\n\nThe `filter` query parameter supports the following arguments:\n\n| Filter argument       | Description | Example              |\n|-----------------------|-------------|----------------------|\n| `applicationEvaluated`  | A string. It filters the list to flags that are evaluated in the application with the given key. | `filter=applicationEvaluated:com.launchdarkly.cafe` |\n| `archived`              | (deprecated) A boolean value. It filters the list to archived flags. | Use `filter=state:archived` instead |\n| `contextKindsEvaluated` | A `+`-separated list of context kind keys. It filters the list to flags which have been evaluated in the past 30 days for all of the context kinds in the list. | `filter=contextKindsEvaluated:user+application` |\n| `codeReferences.max`    | An integer value. Use `0` to return flags that do not have code references. | `filter=codeReferences.max:0` |\n| `codeReferences.min`    | An integer value. Use `1` to return flags that do have code references. | `filter=codeReferences.min:1` |\n| `creationDate`          | An object with an optional `before` field whose value is Unix time in milliseconds. It filters the list to flags created before the date. | `filter=creationDate:{"before":1690527600000}` |\n| `evaluated`             | An object that contains a key of `after` and a value in Unix time in milliseconds. It filters the list to all flags that have been evaluated since the time you specify, in the environment provided. This filter requires the `filterEnv` filter. | `filter=evaluated:{"after":1690527600000},filterEnv:production` |\n| `filterEnv`             | A valid environment key. You must use this field for filters that are environment-specific. If there are multiple environment-specific filters, you only need to include this field once. | `filter=evaluated:{"after": 1590768455282},filterEnv:production` |\n| `guardedRollout` | A string, one of `any`, `monitoring`, `regressed`, `rolledBack`, `completed`, `archived`. It filters the list to flags that are part of guarded rollouts. | `filter=guardedRollout:monitoring` |\n| `hasExperiment`         | A boolean value. It filters the list to flags that are used in an experiment. | `filter=hasExperiment:true` |\n| `maintainerId`          | A valid member ID. It filters the list to flags that are maintained by this member. | `filter=maintainerId:12ab3c45de678910abc12345` |\n| `maintainerTeamKey`     | A string. It filters the list to flags that are maintained by the team with this key. | `filter=maintainerTeamKey:example-team-key` |\n| `query`                 | A string. It filters the list to flags that include the specified string in their key or name. It is not case sensitive. | `filter=query:example` |\n| `releasePipeline`       | A release pipeline key. It filters the list to flags that are either currently active in the release pipeline or have completed the release pipeline. | `filter=releasePipeline:default-release-pipeline` |\n| `state`                 | A string, either `live`, `deprecated`, or `archived`. It filters the list to flags in this state. | `filter=state:archived` |\n| `sdkAvailability`       | A string, one of `client`, `mobile`, `anyClient`, `server`. Using `client` filters the list to flags whose client-side SDK availability is set to use the client-side ID. Using `mobile` filters to flags set to use the mobile key. Using `anyClient` filters to flags set to use either the client-side ID or the mobile key. Using `server` filters to flags set to use neither, that is, to flags only available in server-side SDKs.  | `filter=sdkAvailability:client` |\n| `tags`                  | A `+`-separated list of tags. It filters the list to flags that have all of the tags in the list. | `filter=tags:beta+test` |\n| `type`                  | A string, either `temporary` or `permanent`. It filters the list to flags with the specified type. | `filter=type:permanent` |\n\nThe documented values for the `filter` query are prior to URL encoding. For example, the `+` in `filter=tags:beta+test` must be encoded to `%2B`.\n\nBy default, this endpoint returns all flags. You can page through the list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the returned `_links` field. These links will not be present if the pages they refer to don\'t exist. For example, the `first` and `prev` links will be missing from the response on the first page.\n\n### Sorting flags\n\nYou can sort flags based on the following fields:\n\n- `creationDate` sorts by the creation date of the flag.\n- `key` sorts by the key of the flag.\n- `maintainerId` sorts by the flag maintainer.\n- `name` sorts by flag name.\n- `tags` sorts by tags.\n- `targetingModifiedDate` sorts by the date that the flag\'s targeting rules were last modified in a given environment. It must be used with `env` parameter and it can not be combined with any other sort. If multiple `env` values are provided, it will perform sort using the first one. For example, `sort=-targetingModifiedDate&env=production&env=staging` returns results sorted by `targetingModifiedDate` for the `production` environment.\n- `type` sorts by flag type\n\nAll fields are sorted in ascending order by default. To sort in descending order, prefix the field with a dash ( - ). For example, `sort=-name` sorts the response by flag name in descending order.\n\n### Expanding response\n\nLaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:\n\n- `codeReferences` includes code references for the feature flag\n- `evaluation` includes evaluation information within returned environments, including which context kinds the flag has been evaluated for in the past 30 days\n- `migrationSettings` includes migration settings information within the flag and within returned environments. These settings are only included for migration flags, that is, where `purpose` is `migration`.\n\nFor example, `expand=evaluation` includes the `evaluation` field in the response.\n\n### Migration flags\nFor migration flags, the cohort information is included in the `rules` property of a flag\'s response, and default cohort information is included in the `fallthrough` property of a flag\'s response.\nTo learn more, read [Migration Flags](https://launchdarkly.com/docs/home/flags/migration).\n',
      operationId: 'getFeatureFlags',
    },
  })
  .post('/api/v2/flags/:projectKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postFeatureFlagParams,
    query: ApiModel.postFeatureFlagQuery,
    body: 'FeatureFlagBody',
    response: {
      201: 'FeatureFlag',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'Create a feature flag',
      description:
        'Create a feature flag with the given name, key, and variations.\n\n<details>\n<summary>Click to expand instructions for <strong>creating a migration flag</strong></summary>\n\n### Creating a migration flag\n\nWhen you create a migration flag, the variations are pre-determined based on the number of stages in the migration.\n\nTo create a migration flag, omit the `variations` and `defaults` information. Instead, provide a `purpose` of `migration`, and `migrationSettings`. If you create a migration flag with six stages, `contextKind` is required. Otherwise, it should be omitted.\n\nHere\'s an example:\n\n```json\n{\n  "key": "flag-key-123",\n  "purpose": "migration",\n  "migrationSettings": {\n    "stageCount": 6,\n    "contextKind": "account"\n  }\n}\n```\n\nTo learn more, read [Migration Flags](https://launchdarkly.com/docs/home/flags/migration).\n\n</details>\n',
      operationId: 'postFeatureFlag',
    },
  })
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/:featureFlagKey/dependent-flags',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getDependentFlagsByEnvParams,
      response: {
        200: 'DependentFlagsByEnvironment',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Feature flags (beta)'],
        summary: 'List dependent feature flags by environment',
        description:
          '> ### Flag prerequisites is an Enterprise feature\n>\n> Flag prerequisites is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).\n\nList dependent flags across all environments for the flag specified in the path parameters. A dependent flag is a flag that uses another flag as a prerequisite. To learn more, read [Flag prerequisites](https://launchdarkly.com/docs/home/flags/prereqs).\n',
        operationId: 'getDependentFlagsByEnv',
      },
    },
  )
  .get('/api/v2/flags/:projectKey/:environmentKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeatureFlagParams,
    query: ApiModel.getFeatureFlagQuery,
    response: {
      200: 'FeatureFlag',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'Get feature flag',
      description:
        'Get a single feature flag by key. By default, this returns the configurations for all environments. You can filter environments with the `env` query parameter. For example, setting `env=production` restricts the returned configurations to just the `production` environment.\n\n> #### Recommended use\n>\n> This endpoint can return a large amount of information. Specifying one or multiple environments with the `env` parameter can decrease response time and overall payload size. We recommend using this parameter to return only the environments relevant to your query.\n\n### Expanding response\n\nLaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:\n\n- `evaluation` includes evaluation information within returned environments, including which context kinds the flag has been evaluated for in the past 30 days \n- `migrationSettings` includes migration settings information within the flag and within returned environments. These settings are only included for migration flags, that is, where `purpose` is `migration`.\n\nFor example, `expand=evaluation` includes the `evaluation` field in the response.\n',
      operationId: 'getFeatureFlag',
    },
  })
  .delete('/api/v2/flags/:projectKey/:environmentKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFeatureFlagParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'Delete feature flag',
      description:
        'Delete a feature flag in all environments. Use with caution: only delete feature flags your application no longer uses.',
      operationId: 'deleteFeatureFlag',
    },
  })
  .patch('/api/v2/flags/:projectKey/:environmentKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchFeatureFlagParams,
    query: ApiModel.patchFeatureFlagQuery,
    body: 'PatchWithComment',
    response: {
      200: 'FeatureFlag',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'Update feature flag',
      description:
        'Perform a partial update to a feature flag. The request body must be a valid semantic patch, JSON patch, or JSON merge patch. To learn more the different formats, read [Updates](https://launchdarkly.com/docs/api#updates).\n\n### Using semantic patches on a feature flag\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nThe body of a semantic patch request for updating feature flags takes the following properties:\n\n* `comment` (string): (Optional) A description of the update.\n* `environmentKey` (string): (Required for some instructions only) The key of the LaunchDarkly environment.\n* `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object. The body of a single semantic patch can contain many different instructions.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating feature flags.\n\n<details>\n<summary>Click to expand instructions for <strong>turning flags on and off</strong></summary>\n\nThese instructions require the `environmentKey` parameter.\n\n#### turnFlagOff\n\nSets the flag\'s targeting state to **Off**.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "turnFlagOff" } ]\n}\n```\n\n#### turnFlagOn\n\nSets the flag\'s targeting state to **On**.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "turnFlagOn" } ]\n}\n```\n\n</details><br />\n\n<details>\n<summary>Click to expand instructions for <strong>working with targeting and variations</strong></summary>\n\nThese instructions require the `environmentKey` parameter.\n\nSeveral of the instructions for working with targeting and variations require flag rule IDs, variation IDs, or clause IDs as parameters. Each of these are returned as part of the [Get feature flag](https://launchdarkly.com/docs/api/feature-flags/get-feature-flag) response. The flag rule ID is the `_id` field of each element in the `rules` array within each environment listed in the `environments` object. The variation ID is the `_id` field in each element of the `variations` array. The clause ID is the `_id` field of each element of the `clauses` array within the `rules` array within each environment listed in the `environments` object.\n\n#### addClauses\n\nAdds the given clauses to the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addClauses",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"clauses": [{\n\t\t\t"contextKind": "user",\n\t\t\t"attribute": "country",\n\t\t\t"op": "in",\n\t\t\t"negate": false,\n\t\t\t"values": ["USA", "Canada"]\n\t\t}]\n\t}]\n}\n```\n\n#### addPrerequisite\n\nAdds the flag indicated by `key` with variation `variationId` as a prerequisite to the flag in the path parameter.\n\n##### Parameters\n\n- `key`: Flag key of the prerequisite flag.\n- `variationId`: ID of a variation of the prerequisite flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addPrerequisite",\n\t\t"key": "example-prereq-flag-key",\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### addRule\n\nAdds a new targeting rule to the flag. The rule may contain `clauses` and serve the variation that `variationId` indicates, or serve a percentage rollout that `rolloutWeights`, `rolloutBucketBy`, and `rolloutContextKind` indicate.\n\nIf you set `beforeRuleId`, this adds the new rule before the indicated rule. Otherwise, adds the new rule to the end of the list.\n\n##### Parameters\n\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n- `beforeRuleId`: (Optional) ID of a flag rule.\n- Either\n  - `variationId`: ID of a variation of the flag.\n\n  or\n\n  - `rolloutWeights`: (Optional) Map of `variationId` to weight, in thousandths of a percent (0-100000).\n  - `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n  - `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example that uses a `variationId`:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [{\n    "kind": "addRule",\n    "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n    "clauses": [{\n      "contextKind": "organization",\n      "attribute": "located_in",\n      "op": "in",\n      "negate": false,\n      "values": ["Sweden", "Norway"]\n    }]\n  }]\n}\n```\n\nHere\'s an example that uses a percentage rollout:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [{\n    "kind": "addRule",\n    "clauses": [{\n      "contextKind": "organization",\n      "attribute": "located_in",\n      "op": "in",\n      "negate": false,\n      "values": ["Sweden", "Norway"]\n    }],\n    "rolloutContextKind": "organization",\n    "rolloutWeights": {\n      "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation\n      "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation\n    }\n  }]\n}\n```\n\n#### addTargets\n\nAdds context keys to the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Returns an error if this causes the flag to target the same context key in multiple variations.\n\n##### Parameters\n\n- `values`: List of context keys.\n- `contextKind`: (Optional) Context kind to target, defaults to `user`\n- `variationId`: ID of a variation on the flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addTargets",\n\t\t"values": ["context-key-123abc", "context-key-456def"],\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### addUserTargets\n\nAdds user keys to the individual user targets for the variation that `variationId` specifies. Returns an error if this causes the flag to target the same user key in multiple variations. If you are working with contexts, use `addTargets` instead of this instruction.\n\n##### Parameters\n\n- `values`: List of user keys.\n- `variationId`: ID of a variation on the flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addUserTargets",\n\t\t"values": ["user-key-123abc", "user-key-456def"],\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### addValuesToClause\n\nAdds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addValuesToClause",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n\t\t"values": ["beta_testers"]\n\t}]\n}\n```\n\n#### addVariation\n\nAdds a variation to the flag.\n\n##### Parameters\n\n- `value`: The variation value.\n- `name`: (Optional) The variation name.\n- `description`: (Optional) A description for the variation.\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [ { "kind": "addVariation", "value": 20, "name": "New variation" } ]\n}\n```\n\n#### clearTargets\n\nRemoves all individual targets from the variation that `variationId` specifies. This includes both user and non-user targets.\n\n##### Parameters\n\n- `variationId`: ID of a variation on the flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "clearTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### clearUserTargets\n\nRemoves all individual user targets from the variation that `variationId` specifies. If you are working with contexts, use `clearTargets` instead of this instruction.\n\n##### Parameters\n\n- `variationId`: ID of a variation on the flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "clearUserTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### removeClauses\n\nRemoves the clauses specified by `clauseIds` from the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauseIds`: Array of IDs of clauses in the rule.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "removeClauses",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"]\n\t}]\n}\n```\n\n#### removePrerequisite\n\nRemoves the prerequisite flag indicated by `key`. Does nothing if this prerequisite does not exist.\n\n##### Parameters\n\n- `key`: Flag key of an existing prerequisite flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "removePrerequisite", "key": "prereq-flag-key-123abc" } ]\n}\n```\n\n#### removeRule\n\nRemoves the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "removeRule", "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29" } ]\n}\n```\n\n#### removeTargets\n\nRemoves context keys from the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Does nothing if the flag does not target the context keys.\n\n##### Parameters\n\n- `values`: List of context keys.\n- `contextKind`: (Optional) Context kind to target, defaults to `user`\n- `variationId`: ID of a flag variation.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "removeTargets",\n\t\t"values": ["context-key-123abc", "context-key-456def"],\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### removeUserTargets\n\nRemoves user keys from the individual user targets for the variation that `variationId` specifies. Does nothing if the flag does not target the user keys. If you are working with contexts, use `removeTargets` instead of this instruction.\n\n##### Parameters\n\n- `values`: List of user keys.\n- `variationId`: ID of a flag variation.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "removeUserTargets",\n\t\t"values": ["user-key-123abc", "user-key-456def"],\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### removeValuesFromClause\n\nRemoves `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "removeValuesFromClause",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n\t\t"values": ["beta_testers"]\n\t}]\n}\n```\n\n#### removeVariation\n\nRemoves a variation from the flag.\n\n##### Parameters\n\n- `variationId`: ID of a variation of the flag to remove.\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [ { "kind": "removeVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### reorderRules\n\nRearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules on the flag.\n\n##### Parameters\n\n- `ruleIds`: Array of IDs of all rules in the flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "reorderRules",\n\t\t"ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"]\n\t}]\n}\n```\n\n#### replacePrerequisites\n\nRemoves all existing prerequisites and replaces them with the list you provide.\n\n##### Parameters\n\n- `prerequisites`: A list of prerequisites. Each item in the list must include a flag `key` and `variationId`.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [\n    {\n      "kind": "replacePrerequisites",\n      "prerequisites": [\n        {\n          "key": "prereq-flag-key-123abc",\n          "variationId": "10a58772-3121-400f-846b-b8a04e8944ed"\n        },\n        {\n          "key": "another-prereq-flag-key-456def",\n          "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43"\n        }\n      ]\n    }\n  ]\n}\n```\n\n#### replaceRules\n\nRemoves all targeting rules for the flag and replaces them with the list you provide.\n\n##### Parameters\n\n- `rules`: A list of rules.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [\n    {\n      "kind": "replaceRules",\n      "rules": [\n        {\n          "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n          "description": "My new rule",\n          "clauses": [\n            {\n              "contextKind": "user",\n              "attribute": "segmentMatch",\n              "op": "segmentMatch",\n              "values": ["test"]\n            }\n          ],\n          "trackEvents": true\n        }\n      ]\n    }\n  ]\n}\n```\n\n#### replaceTargets\n\nRemoves all existing targeting and replaces it with the list of targets you provide.\n\n##### Parameters\n\n- `targets`: A list of context targeting. Each item in the list includes an optional `contextKind` that defaults to `user`, a required `variationId`, and a required list of `values`.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [\n    {\n      "kind": "replaceTargets",\n      "targets": [\n        {\n          "contextKind": "user",\n          "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n          "values": ["user-key-123abc"]\n        },\n        {\n          "contextKind": "device",\n          "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",\n          "values": ["device-key-456def"]\n        }\n      ]\n    }    \n  ]\n}\n```\n\n#### replaceUserTargets\n\nRemoves all existing user targeting and replaces it with the list of targets you provide. In the list of targets, you must include a target for each of the flag\'s variations. If you are working with contexts, use `replaceTargets` instead of this instruction.\n\n##### Parameters\n\n- `targets`: A list of user targeting. Each item in the list must include a `variationId` and a list of `values`.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [\n    {\n      "kind": "replaceUserTargets",\n      "targets": [\n        {\n          "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n          "values": ["user-key-123abc", "user-key-456def"]\n        },\n        {\n          "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",\n          "values": ["user-key-789ghi"]\n        }\n      ]\n    }\n  ]\n}\n```\n\n#### updateClause\n\nReplaces the clause indicated by `ruleId` and `clauseId` with `clause`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauseId`: ID of a clause in that rule.\n- `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [{\n    "kind": "updateClause",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",\n    "clause": {\n      "contextKind": "user",\n      "attribute": "country",\n      "op": "in",\n      "negate": false,\n      "values": ["Mexico", "Canada"]\n    }\n  }]\n}\n```\n\n#### updateDefaultVariation\n\nUpdates the default on or off variation of the flag.\n\n##### Parameters\n\n- `onVariationValue`: (Optional) The value of the variation of the new on variation.\n- `offVariationValue`: (Optional) The value of the variation of the new off variation\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [ { "kind": "updateDefaultVariation", "OnVariationValue": true, "OffVariationValue": false } ]\n}\n```\n\n#### updateFallthroughVariationOrRollout\n\nUpdates the default or "fallthrough" rule for the flag, which the flag serves when a context matches none of the targeting rules. The rule can serve either the variation that `variationId` indicates, or a percentage rollout that `rolloutWeights` and `rolloutBucketBy` indicate.\n\n##### Parameters\n\n- `variationId`: ID of a variation of the flag.\n\nor\n\n- `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example that uses a `variationId`:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateFallthroughVariationOrRollout",\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\nHere\'s an example that uses a percentage rollout:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateFallthroughVariationOrRollout",\n\t\t"rolloutContextKind": "user",\n\t\t"rolloutWeights": {\n\t\t\t"2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation\n\t\t\t"e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation\n\t\t}\n\t}]\n}\n```\n\n#### updateOffVariation\n\nUpdates the default off variation to `variationId`. The flag serves the default off variation when the flag\'s targeting is **Off**.\n\n##### Parameters\n\n- `variationId`: ID of a variation of the flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "updateOffVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### updatePrerequisite\n\nChanges the prerequisite flag that `key` indicates to use the variation that `variationId` indicates. Returns an error if this prerequisite does not exist.\n\n##### Parameters\n\n- `key`: Flag key of an existing prerequisite flag.\n- `variationId`: ID of a variation of the prerequisite flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updatePrerequisite",\n\t\t"key": "example-prereq-flag-key",\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### updateRuleDescription\n\nUpdates the description of the feature flag rule.\n\n##### Parameters\n\n- `description`: The new human-readable description for this rule.\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateRuleDescription",\n\t\t"description": "New rule description",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n\t}]\n}\n```\n\n#### updateRuleTrackEvents\n\nUpdates whether the SDK sends a detailed event for every evaluation of this rule, instead of only summary counts. Required for Data Export, but doesn\'t enable Data Export on its own.\n\n##### Parameters\n\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the flag.\n- `trackEvents`: Whether or not detailed events are sent for this rule.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateRuleTrackEvents",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"trackEvents": true\n\t}]\n}\n```\n\n#### updateRuleVariationOrRollout\n\nUpdates what `ruleId` serves when its clauses evaluate to true. The rule can serve either the variation that `variationId` indicates, or a percent rollout that `rolloutWeights` and `rolloutBucketBy` indicate.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `variationId`: ID of a variation of the flag.\n\n  or\n\n- `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateRuleVariationOrRollout",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### updateTrackEvents\n\nUpdates whether the SDK sends detailed evaluation events for this flag, for all rules. Required for Data Export, but doesn\'t enable Data Export on its own.\n\n##### Parameters\n\n- `trackEvents`: Whether or not detailed events are sent for this flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "updateTrackEvents", "trackEvents": true } ]\n}\n```\n\n#### updateTrackEventsFallthrough\n\nUpdates whether the SDK sends detailed evaluation events for the flag\'s default rule. Required for Data Export, but doesn\'t enable Data Export on its own.\n\n##### Parameters\n\n- `trackEvents`: Whether or not detailed events are sent for the default rule.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "updateTrackEventsFallthrough", "trackEvents": true } ]\n}\n```\n\n#### updateVariation\n\nUpdates a variation of the flag.\n\n##### Parameters\n\n- `variationId`: The ID of the variation to update.\n- `name`: (Optional) The updated variation name.\n- `value`: (Optional) The updated variation value.\n- `description`: (Optional) The updated variation description.\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [ { "kind": "updateVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00", "value": 20 } ]\n}\n```\n\n</details><br />\n\n<details>\n<summary>Click to expand instructions for <strong>updating flag settings</strong></summary>\n\nThese instructions do not require the `environmentKey` parameter. They make changes that apply to the flag across all environments.\n\n#### addCustomProperties\n\nAdds a new custom property to the feature flag. Custom properties are used to associate feature flags with LaunchDarkly integrations. For example, if you create an integration with an issue tracking service, you may want to associate a flag with a list of issues related to a feature\'s development.\n\n##### Parameters\n\n - `key`: The custom property key.\n - `name`: The custom property name.\n - `values`: A list of the associated values for the custom property.\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [{\n\t\t"kind": "addCustomProperties",\n\t\t"key": "example-custom-property",\n\t\t"name": "Example custom property",\n\t\t"values": ["value1", "value2"]\n\t}]\n}\n```\n\n#### addTags\n\nAdds tags to the feature flag.\n\n##### Parameters\n\n- `values`: A list of tags to add.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "addTags", "values": ["tag1", "tag2"] } ]\n}\n```\n\n#### makeFlagPermanent\n\nMarks the feature flag as permanent. LaunchDarkly does not prompt you to remove permanent flags, even if one variation is rolled out to all your customers.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "makeFlagPermanent" } ]\n}\n```\n\n#### makeFlagTemporary\n\nMarks the feature flag as temporary.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "makeFlagTemporary" } ]\n}\n```\n\n#### removeCustomProperties\n\nRemoves the associated values from a custom property. If all the associated values are removed, this instruction also removes the custom property.\n\n##### Parameters\n\n - `key`: The custom property key.\n - `values`: A list of the associated values to remove from the custom property.\n\n```json\n{\n\t"instructions": [{\n\t\t"kind": "replaceCustomProperties",\n\t\t"key": "example-custom-property",\n\t\t"values": ["value1", "value2"]\n\t}]\n}\n```\n\n#### removeMaintainer\n\nRemoves the flag\'s maintainer. To set a new maintainer, use the `updateMaintainerMember` or `updateMaintainerTeam` instructions.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "removeMaintainer" } ]\n}\n```\n\n#### removeTags\n\nRemoves tags from the feature flag.\n\n##### Parameters\n\n- `values`: A list of tags to remove.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "removeTags", "values": ["tag1", "tag2"] } ]\n}\n```\n\n#### replaceCustomProperties\n\nReplaces the existing associated values for a custom property with the new values.\n\n##### Parameters\n\n - `key`: The custom property key.\n - `name`: The custom property name.\n - `values`: A list of the new associated values for the custom property.\n\nHere\'s an example:\n\n```json\n{\n "instructions": [{\n   "kind": "replaceCustomProperties",\n   "key": "example-custom-property",\n   "name": "Example custom property",\n   "values": ["value1", "value2"]\n }]\n}\n```\n\n#### turnOffClientSideAvailability\n\nTurns off client-side SDK availability for the flag. This is equivalent to unchecking the **SDKs using Mobile key** and/or **SDKs using Client-side ID** boxes for the flag. If you\'re using a client-side or mobile SDK, you must expose your feature flags in order for the client-side or mobile SDKs to evaluate them.\n\n##### Parameters\n\n- `value`: Use "usingMobileKey" to turn off availability for mobile SDKs. Use "usingEnvironmentId" to turn on availability for client-side SDKs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "turnOffClientSideAvailability", "value": "usingMobileKey" } ]\n}\n```\n\n#### turnOnClientSideAvailability\n\nTurns on client-side SDK availability for the flag. This is equivalent to checking the **SDKs using Mobile key** and/or **SDKs using Client-side ID** boxes for the flag. If you\'re using a client-side or mobile SDK, you must expose your feature flags in order for the client-side or mobile SDKs to evaluate them.\n\n##### Parameters\n\n- `value`: Use "usingMobileKey" to turn on availability for mobile SDKs. Use "usingEnvironmentId" to turn on availability for client-side SDKs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "turnOnClientSideAvailability", "value": "usingMobileKey" } ]\n}\n```\n\n#### updateDescription\n\nUpdates the feature flag description.\n\n##### Parameters\n\n- `value`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "updateDescription", "value": "Updated flag description" } ]\n}\n```\n#### updateMaintainerMember\n\nUpdates the maintainer of the flag to an existing member and removes the existing maintainer.\n\n##### Parameters\n\n- `value`: The ID of the member.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "updateMaintainerMember", "value": "61e9b714fd47591727db558a" } ]\n}\n```\n\n#### updateMaintainerTeam\n\nUpdates the maintainer of the flag to an existing team and removes the existing maintainer.\n\n##### Parameters\n\n- `value`: The key of the team.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "updateMaintainerTeam", "value": "example-team-key" } ]\n}\n```\n\n#### updateName\n\nUpdates the feature flag name.\n\n##### Parameters\n\n- `value`: The new name.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "updateName", "value": "Updated flag name" } ]\n}\n```\n\n</details><br />\n\n<details>\n<summary>Click to expand instructions for <strong>updating the flag lifecycle</strong></summary>\n\nThese instructions do not require the `environmentKey` parameter. They make changes that apply to the flag across all environments.\n\n#### archiveFlag\n\nArchives the feature flag. This retires it from LaunchDarkly without deleting it. You cannot archive a flag that is a prerequisite of other flags.\n\n```json\n{\n  "instructions": [ { "kind": "archiveFlag" } ]\n}\n```\n\n#### deleteFlag\n\nDeletes the feature flag and its rules. You cannot restore a deleted flag. If this flag is requested again, the flag value defined in code will be returned for all contexts.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "deleteFlag" } ]\n}\n```\n\n#### deprecateFlag\n\nDeprecates the feature flag. This hides it from the live flags list without archiving or deleting it. You cannot deprecate an archived flag. If the flag is archived, this instruction fails with a `409` status code and makes no changes. To deprecate an archived flag, restore it with `restoreFlag` first.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "deprecateFlag" } ]\n}\n```\n\n#### restoreDeprecatedFlag\n\nRestores the feature flag if it was previously deprecated. If the flag is archived, this instruction fails with a `409` status code and makes no changes. To restore an archived flag, use `restoreFlag`.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "restoreDeprecatedFlag" } ]\n}\n```\n\n#### restoreFlag\n\nRestores the feature flag if it was previously archived.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "restoreFlag" } ]\n}\n```\n\n</details>\n\n### Using JSON patches on a feature flag\n\nIf you do not include the semantic patch header described above, you can use a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes.\n\nIn the JSON patch representation, use a JSON pointer in the `path` element to describe what field to change. Use the [Get feature flag](https://launchdarkly.com/docs/api/feature-flags/get-feature-flag) endpoint to find the field you want to update.\n\nThere are a few special cases to keep in mind when determining the value of the `path` element:\n\n  * To add an individual target to a specific variation if the flag variation already has individual targets, the path for the JSON patch operation is:\n\n  ```json\n  [\n    {\n      "op": "add",\n      "path": "/environments/devint/targets/0/values/-",\n      "value": "TestClient10"\n    }\n  ]\n  ```\n\n  * To add an individual target to a specific variation if the flag variation does not already have individual targets, the path for the JSON patch operation is:\n\n  ```json\n  [\n    {\n      "op": "add",\n      "path": "/environments/devint/targets/-",\n      "value": { "variation": 0, "values": ["TestClient10"] }\n    }\n  ]\n  ```\n\n  * To add a flag to a release pipeline, the path for the JSON patch operation is:\n\n  ```json\n  [\n    {\n      "op": "add",\n      "path": "/releasePipelineKey",\n      "value": "example-release-pipeline-key"\n    }\n  ]\n  ```\n\n### Required approvals\nIf a request attempts to alter a flag configuration in an environment where approvals are required for the flag, the request will fail with a 405. Changes to the flag configuration in that environment will require creating an [approval request](https://launchdarkly.com/docs/api/approvals).\n\n### Conflicts\nIf a flag configuration change made through this endpoint would cause a pending scheduled change or approval request to fail, this endpoint will return a 400. You can ignore this check by adding an `ignoreConflicts` query parameter set to `true`.\n\n### Migration flags\nFor migration flags, the cohort information is included in the `rules` property of a flag\'s response. You can update cohorts by updating `rules`. Default cohort information is included in the `fallthrough` property of a flag\'s response. You can update the default cohort by updating `fallthrough`.\nWhen you update the rollout for a cohort or the default cohort through the API, provide a rollout instead of a single `variationId`.\nTo learn more, read [Migration flags](https://launchdarkly.com/docs/home/flags/migration).\n',
      operationId: 'patchFeatureFlag',
    },
  })
  .post('/api/v2/flags/:projectKey/:environmentKey/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.copyFeatureFlagParams,
    body: 'FlagCopyConfigPost',
    response: {
      201: 'FeatureFlag',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      405: 'MethodNotAllowedErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags'],
      summary: 'Copy feature flag',
      description:
        "\n> ### Copying flag settings is an Enterprise feature\n>\n> Copying flag settings is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).\n\nCopy flag settings from a source environment to a target environment.\n\nBy default, this operation copies the entire flag configuration. You can use the `includedActions` or `excludedActions` to specify that only part of the flag configuration is copied.\n\nIf you provide the optional `currentVersion` of a flag, this operation tests to ensure that the current flag version in the environment matches the version you've specified. The operation rejects attempts to copy flag settings if the environment's current version  of the flag does not match the version you've specified. You can use this to enforce optimistic locking on copy attempts.\n",
      operationId: 'copyFeatureFlag',
    },
  })
  .get('/api/v2/flags/:projectKey/:environmentKey/dependent-flags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDependentFlagsParams,
    response: {
      200: 'MultiEnvironmentDependentFlags',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Feature flags (beta)'],
      summary: 'List dependent feature flags',
      description:
        '> ### Flag prerequisites is an Enterprise feature\n>\n> Flag prerequisites is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).\n\nList dependent flags across all environments for the flag specified in the path parameters. A dependent flag is a flag that uses another flag as a prerequisite. To learn more, read [Flag prerequisites](https://launchdarkly.com/docs/home/flags/prereqs).\n',
      operationId: 'getDependentFlags',
    },
  })
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/expiring-targets/:environmentKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getExpiringContextTargetsParams,
      response: {
        200: 'ExpiringTargetGetResponse',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Feature flags'],
        summary: 'Get expiring context targets for feature flag',
        description:
          'Get a list of context targets on a feature flag that are scheduled for removal.',
        operationId: 'getExpiringContextTargets',
      },
    },
  )
  .patch(
    '/api/v2/flags/:projectKey/:environmentKey/expiring-targets/:environmentKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchExpiringTargetsParams,
      body: 'PatchFlagsRequest',
      response: {
        200: 'ExpiringTargetPatchResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Feature flags'],
        summary: 'Update expiring context targets on feature flag',
        description:
          'Schedule a context for removal from individual targeting on a feature flag. The flag must already individually target the context.\n\nYou can add, update, or remove a scheduled removal date. You can only schedule a context for removal on a single variation per flag.\n\nUpdating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring targets</strong></summary>\n\n#### addExpiringTarget\n\nAdds a date and time that LaunchDarkly will remove the context from the flag\'s individual targeting.\n\n##### Parameters\n\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the context from individual targeting for this flag\n* `variationId`: ID of a variation on the flag\n* `contextKey`: The context key for the context to remove from individual targeting\n* `contextKind`: The kind of context represented by the `contextKey`\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addExpiringTarget",\n    "value": 1754006460000,\n    "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user"\n  }]\n}\n```\n\n#### updateExpiringTarget\n\nUpdates the date and time that LaunchDarkly will remove the context from the flag\'s individual targeting\n\n##### Parameters\n\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the context from individual targeting for this flag\n* `variationId`: ID of a variation on the flag\n* `contextKey`: The context key for the context to remove from individual targeting\n* `contextKind`: The kind of context represented by the `contextKey`\n* `version`: (Optional) The version of the expiring target to update. If included, update will fail if version doesn\'t match current version of the expiring target.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateExpiringTarget",\n    "value": 1754006460000,\n    "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user"\n  }]\n}\n```\n\n#### removeExpiringTarget\n\nRemoves the scheduled removal of the context from the flag\'s individual targeting. The context will remain part of the flag\'s individual targeting until you explicitly remove it, or until you schedule another removal.\n\n##### Parameters\n\n* `variationId`: ID of a variation on the flag\n* `contextKey`: The context key for the context to remove from individual targeting\n* `contextKind`: The kind of context represented by the `contextKey`\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeExpiringTarget",\n    "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user"\n  }]\n}\n```\n\n</details>\n',
        operationId: 'patchExpiringTargets',
      },
    },
  )
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/expiring-user-targets/:environmentKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getExpiringUserTargetsParams,
      response: {
        200: 'ExpiringUserTargetGetResponse',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Feature flags'],
        summary: 'Get expiring user targets for feature flag',
        description:
          '\n> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring context targets for feature flag](https://launchdarkly.com/docs/api/feature-flags/get-expiring-context-targets) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nGet a list of user targets on a feature flag that are scheduled for removal.\n',
        operationId: 'getExpiringUserTargets',
      },
    },
  )
  .patch(
    '/api/v2/flags/:projectKey/:environmentKey/expiring-user-targets/:environmentKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchExpiringUserTargetsParams,
      body: 'PatchFlagsRequest',
      response: {
        200: 'ExpiringUserTargetPatchResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Feature flags'],
        summary: 'Update expiring user targets on feature flag',
        description:
          "> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Update expiring context targets on feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-expiring-targets) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nSchedule a target for removal from individual targeting on a feature flag. The flag must already serve a variation to specific targets based on their key.\n\nYou can add, update, or remove a scheduled removal date. You can only schedule a target for removal on a single variation per flag.\n\nUpdating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring user targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>\n\n#### addExpireUserTargetDate\n\nAdds a date and time that LaunchDarkly will remove the user from the flag's individual targeting.\n\n##### Parameters\n\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag\n* `variationId`: ID of a variation on the flag\n* `userKey`: The user key for the user to remove from individual targeting\n\n#### updateExpireUserTargetDate\n\nUpdates the date and time that LaunchDarkly will remove the user from the flag's individual targeting.\n\n##### Parameters\n\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag\n* `variationId`: ID of a variation on the flag\n* `userKey`: The user key for the user to remove from individual targeting\n* `version`: (Optional) The version of the expiring user target to update. If included, update will fail if version doesn't match current version of the expiring user target.\n\n#### removeExpireUserTargetDate\n\nRemoves the scheduled removal of the user from the flag's individual targeting. The user will remain part of the flag's individual targeting until you explicitly remove them, or until you schedule another removal.\n\n##### Parameters\n\n* `variationId`: ID of a variation on the flag\n* `userKey`: The user key for the user to remove from individual targeting\n\n</details>\n",
        operationId: 'patchExpiringUserTargets',
      },
    },
  )
  .get('/api/v2/flags/:projectKey/:environmentKey/triggers/:environmentKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTriggerWorkflowsParams,
    response: {
      200: 'TriggerWorkflowCollectionRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Flag triggers'],
      summary: 'List flag triggers',
      description: 'Get a list of all flag triggers.',
      operationId: 'getTriggerWorkflows',
    },
  })
  .post(
    '/api/v2/flags/:projectKey/:environmentKey/triggers/:environmentKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createTriggerWorkflowParams,
      body: 'TriggerPost',
      response: {
        201: 'TriggerWorkflowRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        405: 'MethodNotAllowedErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag triggers'],
        summary: 'Create flag trigger',
        description: 'Create a new flag trigger.',
        operationId: 'createTriggerWorkflow',
      },
    },
  )
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/triggers/:environmentKey/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getTriggerWorkflowByIdParams,
      response: {
        200: 'TriggerWorkflowRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag triggers'],
        summary: 'Get flag trigger by ID',
        description: 'Get a flag trigger by ID.',
        operationId: 'getTriggerWorkflowById',
      },
    },
  )
  .delete(
    '/api/v2/flags/:projectKey/:environmentKey/triggers/:environmentKey/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteTriggerWorkflowParams,
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag triggers'],
        summary: 'Delete flag trigger',
        description: 'Delete a flag trigger by ID.',
        operationId: 'deleteTriggerWorkflow',
      },
    },
  )
  .patch(
    '/api/v2/flags/:projectKey/:environmentKey/triggers/:environmentKey/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchTriggerWorkflowParams,
      body: 'FlagTriggerInput',
      response: {
        200: 'TriggerWorkflowRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        405: 'MethodNotAllowedErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag triggers'],
        summary: 'Update flag trigger',
        description:
          'Update a flag trigger. Updating a flag trigger uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating flag triggers.\n\n<details>\n<summary>Click to expand instructions for <strong>updating flag triggers</strong></summary>\n\n#### replaceTriggerActionInstructions\n\nRemoves the existing trigger action and replaces it with the new instructions.\n\n##### Parameters\n\n- `value`: An array of the new `kind`s of actions to perform when triggering. Supported flag actions are `turnFlagOn` and `turnFlagOff`.\n\nHere\'s an example that replaces the existing action with new instructions to turn flag targeting off:\n\n```json\n{\n  "instructions": [\n    {\n      "kind": "replaceTriggerActionInstructions",\n      "value": [ {"kind": "turnFlagOff"} ]\n    }\n  ]\n}\n```\n\n#### cycleTriggerUrl\n\nGenerates a new URL for this trigger. You must update any clients using the trigger to use this new URL.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "cycleTriggerUrl" }]\n}\n```\n\n#### disableTrigger\n\nDisables the trigger. This saves the trigger configuration, but the trigger stops running. To re-enable, use `enableTrigger`.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "disableTrigger" }]\n}\n```\n\n#### enableTrigger\n\nEnables the trigger. If you previously disabled the trigger, it begins running again.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "enableTrigger" }]\n}\n```\n\n</details>\n',
        operationId: 'patchTriggerWorkflow',
      },
    },
  )
  .get('/api/v2/flags/:projectKey/:environmentKey/release', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReleaseByFlagKeyParams,
    response: { 200: 'PipelineRelease', 404: 'NotFoundErrorRep' },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Get release for flag',
      description: 'Get currently active release for a flag',
      operationId: 'getReleaseByFlagKey',
    },
  })
  .delete('/api/v2/flags/:projectKey/:environmentKey/release', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteReleaseByFlagKeyParams,
    response: { 204: t.Void(), 403: 'ForbiddenErrorRep', 404: 'NotFoundErrorRep' },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Delete a release for flag',
      description: 'Deletes a release from a flag',
      operationId: 'deleteReleaseByFlagKey',
    },
  })
  .patch('/api/v2/flags/:projectKey/:environmentKey/release', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchReleaseByFlagKeyParams,
    body: 'JSONPatch',
    response: {
      200: 'PipelineRelease',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Patch release for flag',
      description:
        'This endpoint is only available for releases that are part of a legacy release pipeline. Releases for new release pipelines should use the [Update phase status for release](https://launchdarkly.com/docs/api/release-pipelines-deprecated/update-phase-status) endpoint.\n\nUpdate currently active release for a flag. Updating releases requires the [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) format. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).\n\nYou can only use this endpoint to mark a release phase complete or incomplete. To indicate which phase to update, use the array index in the `path`. For example, to mark the first phase of a release as complete, use the following request body:\n\n```\n  [\n    {\n      "op": "replace",\n      "path": "/phase/0/complete",\n      "value": true\n    }\n  ]\n```\n',
      operationId: 'patchReleaseByFlagKey',
    },
  })
  .get('/api/v2/integration-capabilities/big-segment-store', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'BigSegmentStoreIntegrationCollection',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Persistent store integrations (beta)'],
      summary: 'List all big segment store integrations',
      description: 'List all big segment store integrations.',
      operationId: 'getBigSegmentStoreIntegrations',
    },
  })
  .post(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createBigSegmentStoreIntegrationParams,
      body: 'IntegrationDeliveryConfigurationPost',
      response: {
        201: 'BigSegmentStoreIntegration',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Persistent store integrations (beta)'],
        summary: 'Create big segment store integration',
        description:
          '\nCreate a persistent store integration.\n\nIf you are using server-side SDKs, segments synced from external tools and larger list-based segments require a persistent store within your infrastructure. LaunchDarkly keeps the persistent store up to date and consults it during flag evaluation.\n\nYou can use either Redis or DynamoDB as your persistent store. When you create a persistent store integration, the fields in the `config` object in the request vary depending on which persistent store you use.\n\nIf you are using Redis to create your persistent store integration, you will need to know:\n\n* Your Redis host\n* Your Redis port\n* Your Redis username\n* Your Redis password\n* Whether or not LaunchDarkly should connect using TLS\n\nIf you are using DynamoDB to create your persistent store integration, you will need to know:\n\n* Your DynamoDB table name. The table must have the following schema:\n  * Partition key: `namespace` (string)\n  * Sort key: `key` (string)\n* Your DynamoDB Amazon Web Services (AWS) region.\n* Your AWS role Amazon Resource Name (ARN). This is the role that LaunchDarkly will assume to manage your DynamoDB table.\n* The External ID you specified when creating your Amazon Resource Name (ARN).\n\nTo learn more, read [Segment configuration](https://launchdarkly.com/docs/home/flags/segment-config).\n',
        operationId: 'createBigSegmentStoreIntegration',
      },
    },
  )
  .get(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getBigSegmentStoreIntegrationParams,
      response: {
        200: 'BigSegmentStoreIntegration',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Persistent store integrations (beta)'],
        summary: 'Get big segment store integration by ID',
        description: 'Get a big segment store integration by ID.',
        operationId: 'getBigSegmentStoreIntegration',
      },
    },
  )
  .delete(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteBigSegmentStoreIntegrationParams,
      response: {
        204: t.Void(),
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Persistent store integrations (beta)'],
        summary: 'Delete big segment store integration',
        description:
          'Delete a persistent store integration. Each integration uses either Redis or DynamoDB.',
        operationId: 'deleteBigSegmentStoreIntegration',
      },
    },
  )
  .patch(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchBigSegmentStoreIntegrationParams,
      body: 'JSONPatch',
      response: {
        200: 'BigSegmentStoreIntegration',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Persistent store integrations (beta)'],
        summary: 'Update big segment store integration',
        description:
          'Update a big segment store integration. Updating a big segment store requires a [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
        operationId: 'patchBigSegmentStoreIntegration',
      },
    },
  )
  .get('/api/v2/integration-capabilities/featureStore', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'IntegrationDeliveryConfigurationCollection',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integration delivery configurations (beta)'],
      summary: 'List all delivery configurations',
      description: 'List all delivery configurations.',
      operationId: 'getIntegrationDeliveryConfigurations',
    },
  })
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getIntegrationDeliveryConfigurationByEnvironmentParams,
      response: {
        200: 'IntegrationDeliveryConfigurationCollection',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Integration delivery configurations (beta)'],
        summary: 'Get delivery configurations by environment',
        description: 'Get delivery configurations by environment.',
        operationId: 'getIntegrationDeliveryConfigurationByEnvironment',
      },
    },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createIntegrationDeliveryConfigurationParams,
      body: 'IntegrationDeliveryConfigurationPost',
      response: {
        201: 'IntegrationDeliveryConfiguration',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Integration delivery configurations (beta)'],
        summary: 'Create delivery configuration',
        description: 'Create a delivery configuration.',
        operationId: 'createIntegrationDeliveryConfiguration',
      },
    },
  )
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getIntegrationDeliveryConfigurationByIdParams,
      response: {
        200: 'IntegrationDeliveryConfiguration',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Integration delivery configurations (beta)'],
        summary: 'Get delivery configuration by ID',
        description: 'Get delivery configuration by ID.',
        operationId: 'getIntegrationDeliveryConfigurationById',
      },
    },
  )
  .delete(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteIntegrationDeliveryConfigurationParams,
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Integration delivery configurations (beta)'],
        summary: 'Delete delivery configuration',
        description: 'Delete a delivery configuration.',
        operationId: 'deleteIntegrationDeliveryConfiguration',
      },
    },
  )
  .patch(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchIntegrationDeliveryConfigurationParams,
      body: 'JSONPatch',
      response: {
        200: 'IntegrationDeliveryConfiguration',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        422: 'PatchFailedErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Integration delivery configurations (beta)'],
        summary: 'Update delivery configuration',
        description:
          'Update an integration delivery configuration. Updating an integration delivery configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
        operationId: 'patchIntegrationDeliveryConfiguration',
      },
    },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id/validate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.validateIntegrationDeliveryConfigurationParams,
      response: {
        200: 'IntegrationDeliveryConfigurationResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Integration delivery configurations (beta)'],
        summary: 'Validate delivery configuration',
        description:
          "Validate the saved delivery configuration, using the `validationRequest` in the integration's `manifest.json` file.",
        operationId: 'validateIntegrationDeliveryConfiguration',
      },
    },
  )
  .get('/api/v2/integration-capabilities/flag-import', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'FlagImportIntegrationCollection',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Flag import configurations (beta)'],
      summary: 'List all flag import configurations',
      description: 'List all flag import configurations.',
      operationId: 'getFlagImportConfigurations',
    },
  })
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createFlagImportConfigurationParams,
      body: 'FlagImportConfigurationPost',
      response: {
        200: 'FlagImportIntegration',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag import configurations (beta)'],
        summary: 'Create a flag import configuration',
        description:
          'Create a new flag import configuration. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`. The `config` object in the request body schema is described by the global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration. It varies slightly based on the `integrationKey`.',
        operationId: 'createFlagImportConfiguration',
      },
    },
  )
  .get(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFlagImportConfigurationParams,
      response: {
        200: 'FlagImportIntegration',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag import configurations (beta)'],
        summary: 'Get a single flag import configuration',
        description:
          'Get a single flag import configuration by ID. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.',
        operationId: 'getFlagImportConfiguration',
      },
    },
  )
  .delete(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteFlagImportConfigurationParams,
      response: {
        204: t.Void(),
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag import configurations (beta)'],
        summary: 'Delete a flag import configuration',
        description:
          'Delete a flag import configuration by ID. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.',
        operationId: 'deleteFlagImportConfiguration',
      },
    },
  )
  .patch(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchFlagImportConfigurationParams,
      body: 'JSONPatch',
      response: {
        200: 'FlagImportIntegration',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag import configurations (beta)'],
        summary: 'Update a flag import configuration',
        description:
          'Updating a flag import configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the import configuration fields that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array.<br/><br/>You can update the `config`, `tags`, and `name` of the flag import configuration.',
        operationId: 'patchFlagImportConfiguration',
      },
    },
  )
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId/trigger',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.triggerFlagImportJobParams,
      response: {
        201: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Flag import configurations (beta)'],
        summary: 'Trigger a single flag import run',
        description:
          'Trigger a single flag import run for an existing flag import configuration. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.',
        operationId: 'triggerFlagImportJob',
      },
    },
  )
  .get('/api/v2/integration-configurations/keys/:integrationKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAllIntegrationConfigurationsParams,
    query: ApiModel.getAllIntegrationConfigurationsQuery,
    response: {
      200: 'IntegrationConfigurationCollectionRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integrations (beta)'],
      summary: 'Get all configurations for the integration',
      description:
        'Get all integration configurations with the specified integration key. This endpoint does not include persistent store integrations or flag import configurations. To manage those, use the [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configuration](https://launchdarkly.com/docs/api/flag-import-configurations-beta) endpoints.',
      operationId: 'getAllIntegrationConfigurations',
    },
  })
  .post('/api/v2/integration-configurations/keys/:integrationKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createIntegrationConfigurationParams,
    body: 'IntegrationConfigurationPost',
    response: {
      201: 'IntegrationConfigurationsRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integrations (beta)'],
      summary: 'Create integration configuration',
      description:
        'Create a new integration configuration. This endpoint does not include persistent store integrations or flag import configurations. To manage those, use the [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configuration](https://launchdarkly.com/docs/api/flag-import-configurations-beta) endpoints.',
      operationId: 'createIntegrationConfiguration',
    },
  })
  .get('/api/v2/integration-configurations/:integrationConfigurationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getIntegrationConfigurationParams,
    response: {
      200: 'IntegrationConfigurationsRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integrations (beta)'],
      summary: 'Get an integration configuration',
      description:
        'Get integration configuration with the specified ID. This endpoint does not include persistent store integrations or flag import configurations. To manage those, use the [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configuration](https://launchdarkly.com/docs/api/flag-import-configurations-beta) endpoints.',
      operationId: 'getIntegrationConfiguration',
    },
  })
  .delete('/api/v2/integration-configurations/:integrationConfigurationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteIntegrationConfigurationParams,
    response: {
      204: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integrations (beta)'],
      summary: 'Delete integration configuration',
      description:
        'Delete an integration configuration by ID. This endpoint does not include persistent store integrations or flag import configurations. To manage those, use the [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configuration](https://launchdarkly.com/docs/api/flag-import-configurations-beta) endpoints.',
      operationId: 'deleteIntegrationConfiguration',
    },
  })
  .patch(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateIntegrationConfigurationParams,
      body: 'JSONPatch',
      response: {
        200: 'IntegrationConfigurationsRep',
        400: 'InvalidRequestErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Integrations (beta)'],
        summary: 'Update integration configuration',
        description:
          'Update an integration configuration. Updating an integration configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
        operationId: 'updateIntegrationConfiguration',
      },
    },
  )
  .get('/api/v2/integrations/:integrationKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSubscriptionsParams,
    response: {
      200: 'Integrations',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integration audit log subscriptions'],
      summary: 'Get audit log subscriptions by integration',
      description: 'Get all audit log subscriptions associated with a given integration.',
      operationId: 'getSubscriptions',
    },
  })
  .post('/api/v2/integrations/:integrationKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createSubscriptionParams,
    body: 'SubscriptionPost',
    response: {
      201: 'Integration',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integration audit log subscriptions'],
      summary: 'Create audit log subscription',
      description:
        'Create an audit log subscription.<br /><br />For each subscription, you must specify the set of resources you wish to subscribe to audit log notifications for. You can describe these resources using a custom role policy. To learn more, read [Custom role concepts](https://launchdarkly.com/docs/home/account/role-concepts).',
      operationId: 'createSubscription',
    },
  })
  .get('/api/v2/integrations/:integrationKey/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSubscriptionByIDParams,
    response: {
      200: 'Integration',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integration audit log subscriptions'],
      summary: 'Get audit log subscription by ID',
      description: 'Get an audit log subscription by ID.',
      operationId: 'getSubscriptionByID',
    },
  })
  .delete('/api/v2/integrations/:integrationKey/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSubscriptionParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integration audit log subscriptions'],
      summary: 'Delete audit log subscription',
      description: 'Delete an audit log subscription.',
      operationId: 'deleteSubscription',
    },
  })
  .patch('/api/v2/integrations/:integrationKey/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSubscriptionParams,
    body: 'JSONPatch',
    response: {
      200: 'Integration',
      400: 'InvalidRequestErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Integration audit log subscriptions'],
      summary: 'Update audit log subscription',
      description:
        'Update an audit log subscription configuration. Updating an audit log subscription uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      operationId: 'updateSubscription',
    },
  })
  .get('/api/v2/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMembersQuery,
    response: {
      200: 'Members',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account members'],
      summary: 'List account members',
      description:
        'Return a list of account members.\n\nBy default, this returns the first 20 members. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the returned `_links` field. These links are not present if the pages they refer to don\'t exist. For example, the `first` and `prev` links will be missing from the response on the first page.\n\n### Filtering members\n\nLaunchDarkly supports the following fields for filters:\n\n- `query` is a string that matches against the members\' emails and names. It is not case sensitive.\n- `role` is a `|` separated list of roles and custom roles. It filters the list to members who have any of the roles in the list. For the purposes of this filtering, `Owner` counts as `Admin`.\n- `id` is a `|` separated list of member IDs. It filters the list to members who match any of the IDs in the list.\n- `email` is a `|` separated list of member emails. It filters the list to members who match any of the emails in the list.\n- `team` is a string that matches against the key of the teams the members belong to. It is not case sensitive.\n- `noteam` is a boolean that filters the list of members who are not on a team if true and members on a team if false.\n- `lastSeen` is a JSON object in one of the following formats:\n  - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.\n  - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.\n  - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds.\n- `accessCheck` is a string that represents a specific action on a specific resource and is in the format `<ActionSpecifier>:<ResourceSpecifier>`. It filters the list to members who have the ability to perform that action on that resource. Note: `accessCheck` is only supported in API version `20220603` and earlier. To learn more, read [Versioning](https://launchdarkly.com/docs/api#versioning).\n  - For example, the filter `accessCheck:createApprovalRequest:proj/default:env/test:flag/alternate-page` matches members with the ability to create an approval request for the `alternate-page` flag in the `test` environment of the `default` project.\n  - Wildcard and tag filters are not supported when filtering for access.\n\nFor example, the filter `query:abc,role:admin|customrole` matches members with the string `abc` in their email or name, ignoring case, who also are either an `Owner` or `Admin` or have the custom role `customrole`.\n\n### Sorting members\n\nLaunchDarkly supports two fields for sorting: `displayName` and `lastSeen`:\n\n- `displayName` sorts by first + last name, using the member\'s email if no name is set.\n- `lastSeen` sorts by the `_lastSeen` property. LaunchDarkly considers members that have never been seen or have no data the oldest.\n\n### Expanding the members response\nLaunchDarkly supports two fields for expanding the "List members" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `customRoles` includes a list of the roles that you have assigned to the member.\n* `roleAttributes` includes a list of the role attributes that you have assigned to the member.\n\nFor example, `expand=roleAttributes` includes `roleAttributes` field in the response.\n',
      operationId: 'getMembers',
    },
  })
  .post('/api/v2/members', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewMemberFormListPost',
    response: {
      201: 'Members',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account members'],
      summary: 'Invite new members',
      description:
        'Invite one or more new members to join an account. Each member is sent an invitation. Members with Admin or Owner roles may create new members, as well as anyone with a `createMember` permission for "member/\\*". If a member cannot be invited, the entire request is rejected and no members are invited from that request.\n\nEach member _must_ have an `email` field and either a `role` or a `customRoles` field. If any of the fields are not populated correctly, the request is rejected with the reason specified in the "message" field of the response.\n\nValid base role names that you can provide for the `role` field include `reader`, `writer`, `admin`, `owner/admin`, and `no_access`. To learn more about base roles, read [Organization roles](https://launchdarkly.com/docs/home/account/roles/organization-roles).\n\nIf you are using the `customRoles` field instead, you can provide the key for any role that you have created, or for any preset [organization role](https://launchdarkly.com/docs/home/account/roles/organization-roles) or [project role](https://launchdarkly.com/docs/home/account/roles/project-roles) provided by LaunchDarkly. Some preset roles additionally require that you specify `roleAttributes`. To learn more, read [Using role scope](https://launchdarkly.com/docs/home/account/roles/role-scope).\n\nRequests to create account members will not work if SCIM is enabled for the account.\n\nYou can assign new members to teams with the `teamKeys` field. Teams are available only on Enterprise plans. If your plan does not include teams, a request that includes a non-empty `teamKeys` field returns an HTTP response code of 403 (Forbidden). Omit `teamKeys` to invite members without assigning them to a team.\n\n_No more than 50 members may be created per request._\n\nA request may also fail because of conflicts with existing members. These conflicts are reported using the additional `code` and `invalid_emails` response fields with the following possible values for `code`:\n\n- **email_already_exists_in_account**: A member with this email address already exists in this account.\n- **email_taken_in_different_account**: A member with this email address exists in another account.\n- **duplicate_email**s: This request contains two or more members with the same email address.\n\nA request that fails for one of the above reasons returns an HTTP response code of 400 (Bad Request).\n',
      operationId: 'postMembers',
    },
  })
  .patch('/api/v2/members', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MembersPatchInput',
    response: {
      200: 'BulkEditMembersRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account members'],
      summary: 'Modify account members',
      description:
        '> ### Full use of this API resource is an Enterprise feature\n>\n> The ability to perform a partial update to multiple members is available to customers on an Enterprise plan. If you are on another plan, you can update members individually. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).\n\nPerform a partial update to multiple members. Updating members uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating members.\n\n<details>\n<summary>Click to expand instructions for <strong>updating members</strong></summary>\n\n#### replaceMembersRoles\n\nReplaces the roles of the specified members. This also removes all custom roles assigned to the specified members.\n\n##### Parameters\n\n- `value`: The new role. Must be a valid [base role](https://launchdarkly.com/docs/home/getting-started/vocabulary#base-role). To learn more, read [Roles](https://launchdarkly.com/docs/home/account/roles).\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceMembersRoles",\n    "value": "reader",\n    "memberIDs": [\n      "1234a56b7c89d012345e678f",\n      "507f1f77bcf86cd799439011"\n    ]\n  }]\n}\n```\n\n#### replaceAllMembersRoles\n\nReplaces the roles of all members. This also removes all custom roles assigned to the specified members.\n\nMembers that match any of the filters are **excluded** from the update.\n\n##### Parameters\n\n- `value`: The new role. Must be a valid [base role](https://launchdarkly.com/docs/home/getting-started/vocabulary#base-role). To learn more, read [Roles](https://launchdarkly.com/docs/home/account/roles).\n- `filterLastSeen`: (Optional) A JSON object with one of the following formats:\n  - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.\n  - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.\n  - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds.\n- `filterQuery`: (Optional) A string that matches against the members\' emails and names. It is not case sensitive.\n- `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`.\n- `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive.\n- `ignoredMemberIDs`: (Optional) A list of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceAllMembersRoles",\n    "value": "reader",\n    "filterLastSeen": { "never": true }\n  }]\n}\n```\n\n#### replaceMembersCustomRoles\n\nReplaces the custom roles of the specified members.\n\n##### Parameters\n\n- `values`: List of new custom roles. Must be a valid custom role key or ID.\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceMembersCustomRoles",\n    "values": [ "example-custom-role" ],\n    "memberIDs": [\n      "1234a56b7c89d012345e678f",\n      "507f1f77bcf86cd799439011"\n    ]\n  }]\n}\n```\n\n#### replaceAllMembersCustomRoles\n\nReplaces the custom roles of all members. Members that match any of the filters are **excluded** from the update.\n\n##### Parameters\n\n- `values`: List of new roles. Must be a valid custom role key or ID.\n- `filterLastSeen`: (Optional) A JSON object with one of the following formats:\n  - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.\n  - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.\n  - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds.\n- `filterQuery`: (Optional) A string that matches against the members\' emails and names. It is not case sensitive.\n- `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`.\n- `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive.\n- `ignoredMemberIDs`: (Optional) A list of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceAllMembersCustomRoles",\n    "values": [ "example-custom-role" ],\n    "filterLastSeen": { "never": true }\n  }]\n}\n```\n\n#### replaceMembersRoleAttributes\n\nReplaces the role attributes of the specified members.\n\n##### Parameters\n\n- `value`: Map of role attribute keys to lists of values.\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceMembersRoleAttributes",\n    "value": {\n      "myRoleProjectKey": ["mobile", "web"],\n      "myRoleEnvironmentKey": ["production"]\n    },\n    "memberIDs": [\n      "1234a56b7c89d012345e678f",\n      "507f1f77bcf86cd799439011"\n    ]\n  }]\n}\n```\n\n</details>\n',
      operationId: 'patchMembers',
    },
  })
  .get('/api/v2/members/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMemberParams,
    query: ApiModel.getMemberQuery,
    response: {
      200: 'Member',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account members'],
      summary: 'Get account member',
      description:
        'Get a single account member by member ID.\n\n`me` is a reserved value for the `id` parameter that returns the caller\'s member information.\n\n### Expanding the member response\nLaunchDarkly supports the following fields for expanding the "Get member" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `customRoles` includes details on each custom role assigned to the member, including the role key, name, and ID.\n* `roleAttributes` includes a list of the role attributes that you have assigned to the member.\n\nFor example, `expand=customRoles,roleAttributes` includes both the `customRolesInfo` and `roleAttributes` fields in the response.\n',
      operationId: 'getMember',
    },
  })
  .delete('/api/v2/members/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMemberParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account members'],
      summary: 'Delete account member',
      description:
        'Delete a single account member by ID. Requests to delete account members will not work if SCIM is enabled for the account.',
      operationId: 'deleteMember',
    },
  })
  .patch('/api/v2/members/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchMemberParams,
    body: 'JSONPatch',
    response: {
      200: 'Member',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account members'],
      summary: 'Modify an account member',
      description:
        '\nUpdate a single account member. Updating a member uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).\n\nTo update fields in the account member object that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array. For example, to add a new custom role to a member, use the following request body:\n\n```\n  [\n    {\n      "op": "add",\n      "path": "/customRoles/0",\n      "value": "some-role-id"\n    }\n  ]\n```\n\nYou can update only an account member\'s role or custom role using a JSON patch. Members can update their own names and email addresses though the LaunchDarkly UI.\n\nWhen SAML SSO or SCIM is enabled for the account, account members are managed in the Identity Provider (IdP). Requests to update account members will succeed, but the IdP will override the update shortly afterwards.\n',
      operationId: 'patchMember',
    },
  })
  .post('/api/v2/members/:id/teams', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postMemberTeamsParams,
    body: 'MemberTeamsPostInput',
    response: {
      201: 'Member',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account members'],
      summary: 'Add a member to teams',
      description: 'Add one member to one or more teams.',
      operationId: 'postMemberTeams',
    },
  })
  .get('/api/v2/metrics/:projectKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMetricsParams,
    query: ApiModel.getMetricsQuery,
    response: { 200: 'MetricCollectionRep', 401: 'UnauthorizedErrorRep', 404: 'NotFoundErrorRep' },
    detail: {
      tags: ['Metrics'],
      summary: 'List metrics',
      description:
        'Get a list of all metrics for the specified project.\n\n### Filtering metrics\n\nThe `filter` parameter supports the following operators: `contains`, `equals`, `anyOf`.\n\n#### Supported fields and operators\n\nYou can only filter certain fields in metrics when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.\n\nWhen you search for metrics, the `filter` parameter supports the following fields and operators:\n\n|<div style="width:120px">Field</div> |Description |Supported operators |\n|---|---|---|\n| `dataSourceKeys` | The data source that provides events for this metric (for example, "launchdarkly-hosted"). | `anyOf`, `notEquals` |\n| `eventKeys` | The metric event key. | `anyOf` |\n| `eventKind` | The metric event kind. One of `custom`, `pageview`, `click`. | `equals` |\n| `hasConnections` | Whether the metric has connections to experiments or guarded rollouts. One of `true`, `false`. | `equals` |\n| `isNumeric` | Whether the metric is numeric. One of `true`, `false`. | `equals` |\n| `maintainerIds` | A comma-separated list of metric maintainer IDs. | `anyOf` |\n| `maintainerTeamKey` | The metric maintainer team key. | `equals` |\n| `metricUsedIn` | Filter by where the metric is used. One of `experiments`, `guarded_rollouts`, `any`, `none`. | `equals` |\n| `query` | A "fuzzy" search across metric key and name. Supply a string or list of strings to the operator. | `equals` |\n| `tags` | The metric tags. | `contains` |\n| `unitAggregationType` | The metric\'s unit aggregation type. One of `sum`, `average`. | `equals` |\n| `versionIds` | The metric version number. | `anyOf` |\n| `view` | The view used to restrict access to the metric. | `equals` |\n\nFor example, the filter `?filter=tags contains ["tag1", "tag2", "tag3"]` matches metrics that have all three tags.\n\nThe documented values for `filter` query parameters are prior to URL encoding. For example, the `[` in `?filter=tags contains ["tag1", "tag2", "tag3"]` must be encoded to `%5B`.\n\n### Expanding the metric list response\n\nLaunchDarkly supports expanding the "List metrics" response. By default, the expandable field is **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add the following supported field:\n\n- `experimentCount` includes the number of experiments from the specific project that use the metric\n\nFor example, `expand=experimentCount` includes the `experimentCount` field for each metric in the response.\n',
      operationId: 'getMetrics',
    },
  })
  .post('/api/v2/metrics/:projectKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postMetricParams,
    body: 'MetricPost',
    response: {
      201: 'MetricRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Create metric',
      description:
        'Create a new metric in the specified project. The expected `POST` body differs depending on the specified `kind` property.',
      operationId: 'postMetric',
    },
  })
  .get('/api/v2/metrics/:projectKey/:metricKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMetricParams,
    query: ApiModel.getMetricQuery,
    response: {
      200: 'MetricRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get metric',
      description:
        'Get information for a single metric from the specific project.\n\n### Expanding the metric response\nLaunchDarkly supports four fields for expanding the "Get metric" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n- `experiments` includes all experiments from the specific project that use the metric\n- `experimentCount` includes the number of experiments from the specific project that use the metric\n- `metricGroups` includes all metric groups from the specific project that use the metric\n- `metricGroupCount` includes the number of metric groups from the specific project that use the metric\n\nFor example, `expand=experiments` includes the `experiments` field in the response.\n',
      operationId: 'getMetric',
    },
  })
  .delete('/api/v2/metrics/:projectKey/:metricKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMetricParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Delete metric',
      description: 'Delete a metric by key.',
      operationId: 'deleteMetric',
    },
  })
  .patch('/api/v2/metrics/:projectKey/:metricKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchMetricParams,
    body: 'JSONPatch',
    response: {
      200: 'MetricRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Update metric',
      description:
        'Patch a metric by key. Updating a metric uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      operationId: 'patchMetric',
    },
  })
  .get('/api/v2/oauth/clients', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ClientCollection',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
    },
    detail: {
      tags: ['OAuth2 Clients'],
      summary: 'Get clients',
      description: 'Get all OAuth 2.0 clients registered by your account.',
      operationId: 'getOAuthClients',
    },
  })
  .post('/api/v2/oauth/clients', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OauthClientPost',
    response: {
      201: 'Client',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
    },
    detail: {
      tags: ['OAuth2 Clients'],
      summary: 'Create a LaunchDarkly OAuth 2.0 client',
      description:
        'Create (register) a LaunchDarkly OAuth2 client. OAuth2 clients allow you to build custom integrations using LaunchDarkly as your identity provider.',
      operationId: 'createOAuth2Client',
    },
  })
  .get('/api/v2/oauth/clients/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOAuthClientByIdParams,
    response: {
      200: 'Client',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
    },
    detail: {
      tags: ['OAuth2 Clients'],
      summary: 'Get client by ID',
      description: 'Get a registered OAuth 2.0 client by unique client ID.',
      operationId: 'getOAuthClientById',
    },
  })
  .delete('/api/v2/oauth/clients/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOAuthClientParams,
    response: {
      204: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
    },
    detail: {
      tags: ['OAuth2 Clients'],
      summary: 'Delete OAuth 2.0 client',
      description: 'Delete an existing OAuth 2.0 client by unique client ID.',
      operationId: 'deleteOAuthClient',
    },
  })
  .patch('/api/v2/oauth/clients/:clientId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchOAuthClientParams,
    body: 'JSONPatch',
    response: {
      200: 'Client',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
    },
    detail: {
      tags: ['OAuth2 Clients'],
      summary: 'Patch client by ID',
      description:
        'Patch an existing OAuth 2.0 client by client ID. Updating an OAuth2 client uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates). Only `name`, `description`, and `redirectUri` may be patched.',
      operationId: 'patchOAuthClient',
    },
  })
  .get('/api/v2/openapi.json', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 429: 'RateLimitedErrorRep' },
    detail: {
      tags: ['Other'],
      summary: 'Gets the OpenAPI spec in json',
      description:
        "Get the latest version of the OpenAPI specification for the LaunchDarkly API in JSON format. In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.",
      operationId: 'getOpenapiSpec',
    },
  })
  .get('/api/v2/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProjectsQuery,
    response: {
      200: 'Projects',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Projects'],
      summary: 'List projects',
      description:
        'Return a list of projects.\n\nBy default, this returns the first 20 projects. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don\'t exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.\n\n### Filtering projects\n\nLaunchDarkly supports three fields for filters:\n- `query` is a string that matches against the projects\' names and keys. It is not case sensitive.\n- `tags` is a `+`-separated list of project tags. It filters the list of projects that have all of the tags in the list.\n- `keys` is a `|` separated list of project keys. It filters the list to projects that have any of the keys in the list.\n\nFor example, the filter `filter=query:abc,tags:tag-1+tag-2` matches projects with the string `abc` in their name or key and also are tagged with `tag-1` and `tag-2`. The filter is not case-sensitive.\n\nThe documented values for `filter` query parameters are prior to URL encoding. For example, the `+` in `filter=tags:tag-1+tag-2` must be encoded to `%2B`.\n\n### Sorting projects\n\nLaunchDarkly supports two fields for sorting:\n- `name` sorts by project name.\n- `createdOn` sorts by the creation date of the project.\n\nFor example, `sort=name` sorts the response by project name in ascending order.\n\n### Expanding the projects response\n\nLaunchDarkly supports one field for expanding the "List projects" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with the `environments` field.\n\n* `environments` includes a paginated list of the project environments.\n\nFor example, `expand=environments` includes the `environments` field for each project in the response.\n',
      operationId: 'getProjects',
    },
  })
  .post('/api/v2/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectPost',
    response: {
      201: 'ProjectRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create project',
      description:
        'Create a new project with the given key and name. Project keys must be unique within an account.',
      operationId: 'postProject',
    },
  })
  .get('/api/v2/projects/:projectKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectParams,
    query: ApiModel.getProjectQuery,
    response: {
      200: 'Project',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get project',
      description:
        'Get a single project by key.\n\n### Expanding the project response\n\nLaunchDarkly supports one field for expanding the "Get project" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n* `environments` includes a paginated list of the project environments.\n\nFor example, `expand=environments` includes the `environments` field for the project in the response.\n',
      operationId: 'getProject',
    },
  })
  .delete('/api/v2/projects/:projectKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteProjectParams,
    response: {
      204: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Delete project',
      description:
        'Delete a project by key. Use this endpoint with caution. Deleting a project will delete all associated environments and feature flags. You cannot delete the last project in an account.',
      operationId: 'deleteProject',
    },
  })
  .patch('/api/v2/projects/:projectKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchProjectParams,
    body: 'JSONPatch',
    response: {
      200: 'ProjectRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update project',
      description:
        'Update a project. Updating a project uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the project fields that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array. For example, `"path": "/tags/0"` adds a tag.<br/><br/>Note that `tags` are always deduplicated and returned in alphabetical order, regardless of the array index used in the patch path.',
      operationId: 'patchProject',
    },
  })
  .get('/api/v2/projects/:projectKey/context-kinds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getContextKindsByProjectKeyParams,
    query: ApiModel.getContextKindsByProjectKeyQuery,
    response: {
      200: 'ContextKindsCollectionRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
    },
    detail: {
      tags: ['Contexts'],
      summary: 'Get context kinds',
      description: 'Get all context kinds for a given project.',
      operationId: 'getContextKindsByProjectKey',
    },
  })
  .put('/api/v2/projects/:projectKey/context-kinds/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putContextKindParams,
    body: 'UpsertContextKindPayload',
    response: {
      200: 'UpsertResponseRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
    },
    detail: {
      tags: ['Contexts'],
      summary: 'Create or update context kind',
      description:
        'Create or update a context kind by key. Only the included fields will be updated.',
      operationId: 'putContextKind',
    },
  })
  .get('/api/v2/projects/:projectKey/environments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEnvironmentsByProjectParams,
    query: ApiModel.getEnvironmentsByProjectQuery,
    response: {
      200: 'Environments',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Environments'],
      summary: 'List environments',
      description:
        "Return a list of environments for the specified project.\n\nBy default, this returns the first 20 environments. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don't exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.\n\n### Filtering environments\n\nLaunchDarkly supports the following fields for filters:\n- `query` is a string that matches against the environments' names and keys. It is not case sensitive.\n- `tags` is a `+`-separated list of environment tags. It filters the list of environments that have all of the tags in the list.\n- `critical` is a boolean filter. `critical:true` returns only environments marked as critical, and `critical:false` returns only non-critical environments.\n\nFor example, the filter `filter=query:abc,tags:tag-1+tag-2` matches environments with the string `abc` in their name or key and also are tagged with `tag-1` and `tag-2`. The filter is not case-sensitive.\n\nThe documented values for `filter` query parameters are prior to URL encoding. For example, the `+` in `filter=tags:tag-1+tag-2` must be encoded to `%2B`.\n\n### Sorting environments\n\nLaunchDarkly supports the following fields for sorting:\n\n- `createdOn` sorts by the creation date of the environment.\n- `critical` sorts by whether the environments are marked as critical.\n- `name` sorts by environment name.\n\nFor example, `sort=name` sorts the response by environment name in ascending order.\n",
      operationId: 'getEnvironmentsByProject',
    },
  })
  .post('/api/v2/projects/:projectKey/environments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postEnvironmentParams,
    body: 'EnvironmentPost',
    response: {
      201: 'Environment',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Environments'],
      summary: 'Create environment',
      description:
        '> ### Approval settings\n>\n> You cannot configure approval settings when you create a new environment. Use [Update environment](https://launchdarkly.com/docs/api/environments/patch-environment) to update approval settings.\n>\n> The `approvalSettings` and `resourceApprovalSettings` keys are only returned when the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.\n\nCreate a new environment in a specified project with a given name, key, swatch color, and default TTL.\n',
      operationId: 'postEnvironment',
    },
  })
  .get('/api/v2/projects/:projectKey/environments/:environmentKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEnvironmentParams,
    response: {
      200: 'Environment',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Environments'],
      summary: 'Get environment',
      description:
        '> ### Approval settings\n>\n> The `approvalSettings` and `resourceApprovalSettings` keys are only returned when the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.\n\nGet an environment given a project and key.\n',
      operationId: 'getEnvironment',
    },
  })
  .delete('/api/v2/projects/:projectKey/environments/:environmentKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEnvironmentParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Environments'],
      summary: 'Delete environment',
      description: 'Delete a environment by key.',
      operationId: 'deleteEnvironment',
    },
  })
  .patch('/api/v2/projects/:projectKey/environments/:environmentKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchEnvironmentParams,
    body: 'JSONPatch',
    response: {
      200: 'Environment',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Environments'],
      summary: 'Update environment',
      description:
        '\nUpdate an environment. Updating an environment uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).\n\nTo update fields in the environment object that are arrays, set the `path` to the name of the field and then append `/<array index>`. Using `/0` appends to the beginning of the array.\n\n### Approval settings\n\nThis request only returns the `approvalSettings` and `resourceApprovalSettings` if the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.\n\nOnly the `canReviewOwnRequest`, `canApplyDeclinedChanges`, `minNumApprovals`, `required` and `requiredApprovalTagsfields` are editable.\n\nIf you try to patch the environment by setting both `required` and `requiredApprovalTags`, the request fails and an error appears. You can specify either required approvals for all flags in an environment or those with specific tags, but not both.\n',
      operationId: 'patchEnvironment',
    },
  })
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/apiKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.resetEnvironmentSDKKeyParams,
      query: ApiModel.resetEnvironmentSDKKeyQuery,
      response: {
        200: 'Environment',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Environments'],
        summary: 'Reset environment SDK key',
        description: "Reset an environment's SDK key with an optional expiry time for the old key.",
        operationId: 'resetEnvironmentSDKKey',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getContextAttributeNamesParams,
      query: ApiModel.getContextAttributeNamesQuery,
      response: {
        200: 'ContextAttributeNamesCollection',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Contexts'],
        summary: 'Get context attribute names',
        description: 'Get context attribute names.',
        operationId: 'getContextAttributeNames',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes/:attributeName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getContextAttributeValuesParams,
      query: ApiModel.getContextAttributeValuesQuery,
      response: {
        200: 'ContextAttributeValuesCollection',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Contexts'],
        summary: 'Get context attribute values',
        description: 'Get context attribute values.',
        operationId: 'getContextAttributeValues',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/search',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.searchContextsParams,
      query: ApiModel.searchContextsQuery,
      body: 'ContextSearch',
      response: {
        200: 'Contexts',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Contexts'],
        summary: 'Search for contexts',
        description:
          '\nSearch for contexts.\n\nYou can use either the query parameters or the request body parameters. If both are provided, there is an error.\n\nResults are sorted by context kind and key. Each context appears once, with its most recently reported attributes. Results include contexts that LaunchDarkly has received within the last 30 days.\n\nTo learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/api/contexts#filtering-contexts). To learn more about contexts, read [Contexts](https://launchdarkly.com/docs/home/flags/contexts).\n',
        operationId: 'searchContexts',
      },
    },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey/flags/:featureFlagKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.putContextFlagSettingParams,
      body: 'ValuePut',
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Context settings'],
        summary: 'Update flag settings for context',
        description:
          '\nEnable or disable a feature flag for a context based on its context kind and key.\n\nIn the request body, the `setting` should be the variation value to set for the context. It must match the flag\'s variation type. For example, for a boolean flag you can use `"setting": true` or `"setting": false` in the request body. For a string flag, you can use `"setting": "existing_variation_value_to_use"`.\n\nOmitting the `setting` attribute from the request body, or including a `setting` of `null`, erases the current setting for a context.\n\nIf you previously patched the flag, and the patch included the context\'s data, LaunchDarkly continues to use that data. If LaunchDarkly has never encountered the combination of the context\'s key and kind before, it calculates the flag values based on the context kind and key.\n',
        operationId: 'putContextFlagSetting',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getContextsParams,
      query: ApiModel.getContextsQuery,
      response: {
        200: 'Contexts',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Contexts'],
        summary: 'Get contexts',
        description:
          'Get contexts based on kind and key. Returns one item for each application from which LaunchDarkly has received the context, with the `applicationId` field populated.',
        operationId: 'getContexts',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteContextParams,
      response: {
        202: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Contexts (beta)'],
        summary: 'Delete context',
        description:
          "Delete a context by kind and key. Deletion is asynchronous: a `202` means the delete was accepted, and the context's data is removed from every table shortly after.",
        operationId: 'deleteContext',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getExperimentsParams,
      query: ApiModel.getExperimentsQuery,
      response: {
        200: 'ExperimentCollectionRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        405: 'MethodNotAllowedErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Experiments'],
        summary: 'Get experiments',
        description:
          'Get details about all experiments in an environment.\n\n### Filtering experiments\n\nLaunchDarkly supports the `filter` query param for filtering, with the following fields:\n\n- `flagKey` filters for only experiments that use the flag with the given key.\n- `metricKey` filters for only experiments that use the metric with the given key.\n- `status` filters for only experiments with an iteration with the given status. An iteration can have the status `not_started`, `running` or `stopped`.\n\nFor example, `filter=flagKey:my-flag,status:running,metricKey:page-load-ms` filters for experiments for the given flag key and the given metric key which have a currently running iteration.\n\n### Expanding the experiments response\n\nLaunchDarkly supports five fields for expanding the "Get experiments" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n- `previousIterations` includes all iterations prior to the current iteration. By default only the current iteration is included in the response.\n- `draftIteration` includes the iteration which has not been started yet, if any.\n- `secondaryMetrics` includes secondary metrics. By default only the primary metric is included in the response.\n- `treatments` includes all treatment and parameter details. By default treatment data is not included in the response.\n- `analysisConfig` includes the analysis configuration for the experiment, such as the Bayesian threshold or significance threshold.\n\nFor example, `expand=draftIteration,treatments` includes the `draftIteration` and `treatments` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response.\n',
        operationId: 'getExperiments',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createExperimentParams,
      body: 'ExperimentPost',
      response: {
        201: 'Experiment',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Experiments'],
        summary: 'Create experiment',
        description:
          "Create an experiment.\n\nTo run this experiment, you'll need to [create an iteration](https://launchdarkly.com/docs/api/experiments/create-iteration) and then [update the experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) with the `startIteration` instruction.\n\n### Experiment types\n\nUse the `type` field to specify the experiment type: `experiment` (default), `mab` (multi-armed bandit), or `holdout`.\n\nFor multi-armed bandit experiments, set `reallocationFrequencyMillis` on the iteration to control how often traffic is reallocated across variations.\n\n### Results analysis\n\nUse the `methodology` field to specify the results analysis approach: `frequentist` (default) or `bayesian`. Multi-armed bandit experiments support only `bayesian`, which is their default.\n\nUse the `dataSource` field to specify the source of metric data: `launchdarkly` (default), `snowflake`, or `databricks`.\n\nUse the `analysisConfig` field to customize analysis settings such as the Bayesian threshold, significance threshold, or multiple comparison correction method.\n\nTo learn more, read [Creating experiments](https://launchdarkly.com/docs/home/experimentation/create).\n",
        operationId: 'createExperiment',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getExperimentParams,
      query: ApiModel.getExperimentQuery,
      response: {
        200: 'Experiment',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        405: 'MethodNotAllowedErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Experiments'],
        summary: 'Get experiment',
        description:
          'Get details about an experiment.\n\n### Expanding the experiment response\n\nLaunchDarkly supports five fields for expanding the "Get experiment" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n- `previousIterations` includes all iterations prior to the current iteration. By default only the current iteration is included in the response.\n- `draftIteration` includes the iteration which has not been started yet, if any.\n- `secondaryMetrics` includes secondary metrics. By default only the primary metric is included in the response.\n- `treatments` includes all treatment and parameter details. By default treatment data is not included in the response.\n- `analysisConfig` includes the analysis configuration for the experiment, such as the Bayesian threshold or significance threshold.\n\nFor example, `expand=draftIteration,treatments` includes the `draftIteration` and `treatments` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response.\n',
        operationId: 'getExperiment',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchExperimentParams,
      body: 'ExperimentPatchInput',
      response: {
        200: 'Experiment',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        422: 'PatchFailedErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Experiments'],
        summary: 'Patch experiment',
        description:
          'Update an experiment. Updating an experiment uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating experiments.\n\n#### updateName\n\n> **Deprecated**: `updateName` will be removed in a future version. Use `updateExperimentFields` instead.\n\nUpdates the experiment name.\n\n##### Parameters\n\n- `value`: The new name.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateName",\n    "value": "Example updated experiment name"\n  }]\n}\n```\n\n#### updateDescription\n\n> **Deprecated**: `updateDescription` will be removed in a future version. Use `updateExperimentFields` instead.\n\nUpdates the experiment description.\n\n##### Parameters\n\n- `value`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateDescription",\n    "value": "Example updated description"\n  }]\n}\n```\n\n#### updateExperimentFields\n\nUpdates one or more fields on an experiment or its current iteration. Each field update specifies an operation (`add`, `update`, or `remove`) and an optional value.\n\nWhich fields are mutable depends on the current iteration status. To discover which fields and operations are allowed, expand `mutableFieldsByStatus` on the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response.\n\n##### Parameters\n\n- `value`: An object mapping field names to field updates. Each field update has the following properties:\n  - `operation`: The operation to perform. One of `add`, `update`, or `remove`.\n  - `value`: The new value for the field. Required for `add` and `update` operations.\n\nTo find which fields are supported and which operations are allowed for each iteration status, expand `mutableFieldsByStatus` on the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateExperimentFields",\n    "value": {\n      "name": {\n        "operation": "update",\n        "value": "Updated experiment name"\n      },\n      "tags": {\n        "operation": "add",\n        "value": ["tag1", "tag2"]\n      }\n    }\n  }]\n}\n```\n\n##### Custom assignment source fields\n\nIf your experiment reads its assignment data from your data warehouse, two additional fields control the assignment source it uses.\n\nUse `assignmentDataSource` to attach an assignment source to an iteration, change which source it points at, or detach it. Its value is an object with the following properties:\n\n- `key`: (Required) The key of the assignment data source.\n- `experimentId`: The experiment identifier in the assignment data source. You can omit this while the experiment is a draft, but you must set it before you start the experiment.\n- `startTime`: (Optional) The start of the assignment data window, in Unix milliseconds.\n- `endTime`: (Optional) The end of the assignment data window, in Unix milliseconds. This must be later than `startTime`.\n\nTo detach the assignment source, send `null` as the value. You can only change this field while the iteration is still a draft.\n\nUse `assignmentDataSourceWindow` to change only the dates on an assignment source that is already attached. Its value is an object with the same `startTime` and `endTime` properties. The iteration must already have an assignment source. This is how you adjust the dates after an iteration has run, because the source itself is fixed at that point.\n\nMulti-armed bandits use flags for assignment, so they support neither field.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateExperimentFields",\n    "value": {\n      "assignmentDataSource": {\n        "operation": "update",\n        "value": {\n          "key": "my-assignment-data-source",\n          "experimentId": "experiment-123",\n          "startTime": 1690000000000,\n          "endTime": 1690600000000\n        }\n      }\n    }\n  }]\n}\n```\n\n#### saveAndStartNewIteration\n\nStops the current running iteration, creates a new iteration from it, optionally applies field updates, and starts the new iteration. This is a convenience instruction that combines stopping, updating, and starting in a single operation.\n\n##### Parameters\n\n- `changeJustification`: (Optional) The reason for stopping and starting a new iteration.\n- `value`: (Optional) An object mapping field names to field updates, using the same format as `updateExperimentFields`. These updates are applied to the new iteration before it is started.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "saveAndStartNewIteration",\n    "changeJustification": "Adjusting hypothesis based on early results",\n    "value": {\n      "hypothesis": {\n        "operation": "update",\n        "value": "Updated hypothesis text"\n      }\n    }\n  }]\n}\n```\n\n#### startIteration\n\nStarts a new iteration for this experiment. You must [create a new iteration](https://launchdarkly.com/docs/api/experiments/create-iteration) before calling this instruction.\n\nAn iteration may not be started until it meets the following criteria:\n\n* Its associated flag is toggled on and is not archived\n* Its `randomizationUnit` is set\n* At least one of its `treatments` has a non-zero `allocationPercent`\n\n##### Parameters\n\n- `changeJustification`: The reason for starting a new iteration. Required when you call `startIteration` on an already running experiment, otherwise optional.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "startIteration",\n    "changeJustification": "It\'s time to start a new iteration"\n  }]\n}\n```\n\n#### stopIteration\n\nStops the current iteration for this experiment.\n\n##### Parameters\n\n- `winningTreatmentId`: The ID of the winning treatment. Treatment IDs are returned as part of the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response. They are the `_id` of each element in the `treatments` array.\n- `winningReason`: The reason for the winner\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "stopIteration",\n    "winningTreatmentId": "3a548ec2-72ac-4e59-8518-5c24f5609ccf",\n    "winningReason": "Example reason to stop the iteration"\n  }]\n}\n```\n\n#### archiveExperiment\n\nArchives this experiment. Archived experiments are hidden by default in the LaunchDarkly user interface. You cannot start new iterations for archived experiments.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "archiveExperiment" }]\n}\n```\n\n#### restoreExperiment\n\nRestores an archived experiment. After restoring an experiment, you can start new iterations for it again.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "restoreExperiment" }]\n}\n```\n',
        operationId: 'patchExperiment',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey/iterations',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createIterationParams,
      body: 'IterationInput',
      response: {
        200: 'IterationRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Experiments'],
        summary: 'Create iteration',
        description:
          '> **Deprecated**: This endpoint will be removed in a future version. Use the `updateExperimentFields` and `saveAndStartNewIteration` instructions on [Update experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) instead.\n\nCreate an experiment iteration.\n\nExperiment iterations let you record experiments in individual blocks of time. Initially, iterations are created with a status of `not_started` and appear in the `draftIteration` field of an experiment. To start or stop an iteration, [update the experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) with the `startIteration` or `stopIteration` instruction.\n\nTo learn more, read [Start experiment iterations](https://launchdarkly.com/docs/home/experimentation/create#start-an-experiment-iteration).\n',
        operationId: 'createIteration',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/flags/evaluate',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.evaluateContextInstanceParams,
      query: ApiModel.evaluateContextInstanceQuery,
      body: 'ContextInstance',
      response: {
        200: 'ContextInstanceEvaluations',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Contexts'],
        summary: 'Evaluate flags for context instance',
        description:
          'Evaluate flags for a context instance, for example, to determine the expected flag variation. **Do not use this API instead of an SDK.** The LaunchDarkly SDKs are specialized for the tasks of evaluating feature flags in your application at scale and generating analytics events based on those evaluations. This API is not designed for that use case. Any evaluations you perform with this API will not be reflected in features such as flag statuses and flag insights. Context instances evaluated by this API will not appear in the Contexts list. To learn more, read [Comparing LaunchDarkly SDKs and REST API](https://launchdarkly.com/docs/guides/api/comparing-sdk-rest-api).\n\n### Filtering\n\nLaunchDarkly supports the `filter` query param for filtering, with the following fields:\n\n- `query` filters for a string that matches against the flags\' keys and names. It is not case sensitive. For example: `filter=query equals dark-mode`.\n- `tags` filters the list to flags that have all of the tags in the list. For example: `filter=tags contains ["beta","q1"]`.\n\nYou can also apply multiple filters at once. For example, setting `filter=query equals dark-mode, tags contains ["beta","q1"]` matches flags which match the key or name `dark-mode` and are tagged `beta` and `q1`.\n',
        operationId: 'evaluateContextInstance',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/environments/:environmentKey/followers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFollowersByProjEnvParams,
    response: {
      200: 'FlagFollowersByProjEnvGetRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
    },
    detail: {
      tags: ['Follow flags'],
      summary: 'Get followers of all flags in a given project and environment',
      description: 'Get followers of all flags in a given environment and project',
      operationId: 'getFollowersByProjEnv',
    },
  })
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getAllHoldoutsParams,
      query: ApiModel.getAllHoldoutsQuery,
      response: {
        200: 'HoldoutsCollectionRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: { tags: ['Holdouts'], summary: 'Get all holdouts', operationId: 'getAllHoldouts' },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postHoldoutParams,
      body: 'HoldoutPostRequest',
      response: { 201: 'HoldoutRep', 400: 'InvalidRequestErrorRep' },
      detail: {
        tags: ['Holdouts'],
        summary: 'Create holdout',
        description: 'Create a new holdout in the specified project.',
        operationId: 'postHoldout',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/id/:holdoutId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getHoldoutByIdParams,
      response: {
        200: 'HoldoutRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: { tags: ['Holdouts'], summary: 'Get Holdout by Id', operationId: 'getHoldoutById' },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getHoldoutParams,
      query: ApiModel.getHoldoutQuery,
      response: {
        200: 'HoldoutDetailRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Holdouts'],
        summary: 'Get holdout',
        description:
          'Get details about a holdout.\n\n### Expanding the holdout response\n\nLaunchDarkly supports the following fields for expanding the "Get holdout" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n- `draftIteration` includes the iteration which has not been started yet, if any, for this holdout.\n- `previousIterations` includes all iterations prior to the current iteration, for this holdout. By default only the current iteration is included in the response.\n- `rel-draftIteration` includes the iteration which has not been started yet, if any, for the experiments related to this holdout.\n- `rel-metrics` includes metrics for experiments related to this holdout.\n- `rel-previousIterations` includes all iterations prior to the current iteration, for the experiments related to this holdout.\n- `rel-secondaryMetrics` includes secondary metrics for experiments related to this holdout.\n- `rel-treatments` includes all treatment and parameter details for experiments related to this holdout.\n- `secondaryMetrics` includes secondary metrics for this holdout. By default only the primary metric is included in the response.\n- `treatments` includes all treatment and parameter details for this holdout. By default treatment data is not included in the response.\n\nFor example, `expand=draftIteration,rel-draftIteration` includes the `draftIteration` and `rel-draftIteration` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response.\n',
        operationId: 'getHoldout',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchHoldoutParams,
      body: 'HoldoutPatchInput',
      response: {
        200: 'HoldoutRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Holdouts'],
        summary: 'Patch holdout',
        description:
          'Updates an existing holdout, and returns the updated holdout. Updating holdouts uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating holdouts.\n\n<details>\n<summary>Click to expand instructions for <strong>updating holdouts</strong></summary>\n\n#### endHoldout\n\nEnds a holdout.\n\n##### Parameters\n\nNone.\n\nHere\'s an example:\n\n```json\n{\n  "comment": "Optional comment describing why the holdout is ending",\n  "instructions": [{\n    "kind": "endHoldout"\n  }]\n}\n```\n\n#### removeExperiment\n\nRemoves an experiment from a holdout.\n\n##### Parameters\n\n- `value`: The key of the experiment to remove\n\nHere\'s an example:\n\n```json\n{\n  "comment": "Optional comment describing the change",\n  "instructions": [{\n    "kind": "removeExperiment",\n    "value": "experiment-key"\n  }]\n}\n```\n\n#### updateDescription\n\nUpdates the description of the holdout.\n\n##### Parameters\n\n- `value`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "comment": "Optional comment describing the update",\n  "instructions": [{\n    "kind": "updateDescription",\n    "value": "Updated holdout description"\n  }]\n}\n```\n\n#### updateName\n\nUpdates the name of the holdout.\n\n##### Parameters\n\n- `value`: The new name.\n\nHere\'s an example:\n\n```json\n{\n  "comment": "Optional comment describing the update",\n  "instructions": [{\n    "kind": "updateName",\n    "value": "Updated holdout name"\n  }]\n}\n```\n\n</details>\n',
        operationId: 'patchHoldout',
      },
    },
  )
  .post('/api/v2/projects/:projectKey/environments/:environmentKey/mobileKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetEnvironmentMobileKeyParams,
    response: {
      200: 'Environment',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Environments'],
      summary: 'Reset environment mobile SDK key',
      description:
        "Reset an environment's mobile key. The optional expiry for the old key is deprecated for this endpoint, so the old key will always expire immediately.",
      operationId: 'resetEnvironmentMobileKey',
    },
  })
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/segments/evaluate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getContextInstanceSegmentsMembershipByEnvParams,
      body: 'ContextInstance',
      response: {
        200: 'ContextInstanceSegmentMemberships',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'List segment memberships for context instance',
        description:
          'For a given context instance with attributes, get membership details for all segments. In the request body, pass in the context instance.',
        operationId: 'getContextInstanceSegmentsMembershipByEnv',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/experimentation-settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getExperimentationSettingsParams,
    response: {
      200: 'RandomizationSettingsRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Experiments'],
      summary: 'Get experimentation settings',
      description: 'Get current experimentation settings for the given project',
      operationId: 'getExperimentationSettings',
    },
  })
  .put('/api/v2/projects/:projectKey/experimentation-settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putExperimentationSettingsParams,
    body: 'RandomizationSettingsPut',
    response: {
      200: 'RandomizationSettingsRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Experiments'],
      summary: 'Update experimentation settings',
      description: 'Update experimentation settings for the given project',
      operationId: 'putExperimentationSettings',
    },
  })
  .get('/api/v2/projects/:projectKey/experiments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getExperimentsAnyEnvParams,
    query: ApiModel.getExperimentsAnyEnvQuery,
    response: {
      200: 'ExperimentCollectionRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Experiments'],
      summary: 'Get experiments any environment',
      description: 'Get a list of experiments from across all environments in the project',
      operationId: 'getExperimentsAnyEnv',
    },
  })
  .get('/api/v2/projects/:projectKey/flag-defaults', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFlagDefaultsByProjectParams,
    response: {
      200: 'FlagDefaultsRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get flag defaults for project',
      description: 'Get the flag defaults for a specific project.',
      operationId: 'getFlagDefaultsByProject',
    },
  })
  .put('/api/v2/projects/:projectKey/flag-defaults', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putFlagDefaultsByProjectParams,
    body: 'UpsertFlagDefaultsPayload',
    response: {
      200: 'UpsertPayloadRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create or update flag defaults for project',
      description: 'Create or update flag defaults for a project.',
      operationId: 'putFlagDefaultsByProject',
    },
  })
  .patch('/api/v2/projects/:projectKey/flag-defaults', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchFlagDefaultsByProjectParams,
    body: 'JSONPatch',
    response: {
      200: 'UpsertPayloadRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update flag default for project',
      description:
        'Update a flag default. Updating a flag default uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      operationId: 'patchFlagDefaultsByProject',
    },
  })
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApprovalsForFlagParams,
      response: {
        200: 'FlagConfigApprovalRequestsResponse',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Approvals'],
        summary: 'List approval requests for a flag',
        description: 'Get all approval requests for a feature flag.',
        operationId: 'getApprovalsForFlag',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApprovalRequestForFlagParams,
      body: 'CreateFlagConfigApprovalRequestRequest',
      response: {
        201: 'FlagConfigApprovalRequestResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Approvals'],
        summary: 'Create approval request for a flag',
        description: 'Create an approval request for a feature flag.',
        operationId: 'postApprovalRequestForFlag',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests-flag-copy',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postFlagCopyConfigApprovalRequestParams,
      body: 'CreateCopyFlagConfigApprovalRequestRequest',
      response: {
        201: 'FlagConfigApprovalRequestResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Approvals'],
        summary: 'Create approval request to copy flag configurations across environments',
        description:
          "Create an approval request to copy a feature flag's configuration across environments.",
        operationId: 'postFlagCopyConfigApprovalRequest',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApprovalForFlagParams,
      response: {
        200: 'FlagConfigApprovalRequestResponse',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Approvals'],
        summary: 'Get approval request for a flag',
        description: 'Get a single approval request for a feature flag.',
        operationId: 'getApprovalForFlag',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteApprovalRequestForFlagParams,
      response: {
        204: t.Void(),
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Approvals'],
        summary: 'Delete approval request for a flag',
        description: 'Delete an approval request for a feature flag.',
        operationId: 'deleteApprovalRequestForFlag',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchFlagConfigApprovalRequestParams,
      response: {
        200: 'FlagConfigApprovalRequestResponse',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Approvals (beta)'],
        summary: 'Update flag approval request',
        description:
          'Perform a partial update to an approval request. Updating an approval request uses the semantic patch format. This endpoint requires a feature flag key, and can only be used for updating approval requests for flags.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating an approval request.\n\n#### addReviewers\n\nAdds the specified members and teams to the existing list of reviewers. You must include at least one of `notifyMemberIds` and `notifyTeamKeys`.\n\n##### Parameters\n\n- `notifyMemberIds`: (Optional) List of member IDs.\n- `notifyTeamKeys`: (Optional) List of team keys.\n\n#### updateDescription\n\nUpdates the description (title) of the approval request.\n\n##### Parameters\n\n- `value`: (Required) The new description for the approval request. Must be non-empty and no more than 5000 characters.\n',
        operationId: 'patchFlagConfigApprovalRequest',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/apply',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApprovalRequestApplyForFlagParams,
      body: 'PostApprovalRequestApplyRequest',
      response: {
        200: 'FlagConfigApprovalRequestResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Approvals'],
        summary: 'Apply approval request for a flag',
        description:
          'Apply an approval request that has been approved. This endpoint requires a feature flag key, and can only be used for applying approval requests on flags.',
        operationId: 'postApprovalRequestApplyForFlag',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/reviews',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApprovalRequestReviewForFlagParams,
      body: 'PostApprovalRequestReviewRequest',
      response: {
        200: 'FlagConfigApprovalRequestResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Approvals'],
        summary: 'Review approval request for a flag',
        description: 'Review an approval request by approving or denying changes.',
        operationId: 'postApprovalRequestReviewForFlag',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFlagFollowersParams,
      response: {
        200: 'FlagFollowersGetRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
      },
      detail: {
        tags: ['Follow flags'],
        summary: 'Get followers of a flag in a project and environment',
        description: 'Get a list of members following a flag in a project and environment',
        operationId: 'getFlagFollowers',
      },
    },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.putFlagFollowerParams,
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
      },
      detail: {
        tags: ['Follow flags'],
        summary: 'Add a member as a follower of a flag in a project and environment',
        description: 'Add a member as a follower to a flag in a project and environment',
        operationId: 'putFlagFollower',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteFlagFollowerParams,
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
      },
      detail: {
        tags: ['Follow flags'],
        summary: 'Remove a member as a follower of a flag in a project and environment',
        description: 'Remove a member as a follower to a flag in a project and environment',
        operationId: 'deleteFlagFollower',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFlagConfigScheduledChangesParams,
      response: {
        200: 'FeatureFlagScheduledChanges',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
      },
      detail: {
        tags: ['Scheduled changes'],
        summary: 'List scheduled changes',
        description: 'Get a list of scheduled changes that will be applied to the feature flag.',
        operationId: 'getFlagConfigScheduledChanges',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postFlagConfigScheduledChangesParams,
      query: ApiModel.postFlagConfigScheduledChangesQuery,
      body: 'PostFlagScheduledChangesInput',
      response: {
        201: 'FeatureFlagScheduledChange',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        405: 'MethodNotAllowedErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Scheduled changes'],
        summary: 'Create scheduled changes workflow',
        description:
          'Create scheduled changes for a feature flag. The changes you schedule may include any semantic patch instructions available when [updating a feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag#using-semantic-patches-on-a-feature-flag). If the `ignoreConflicts` query parameter is false and there are conflicts between these instructions and existing scheduled changes, the request will fail. If the parameter is true and there are conflicts, the request will succeed.',
        operationId: 'postFlagConfigScheduledChanges',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFeatureFlagScheduledChangeParams,
      response: {
        200: 'FeatureFlagScheduledChange',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Scheduled changes'],
        summary: 'Get a scheduled change',
        description: 'Get a scheduled change that will be applied to the feature flag by ID.',
        operationId: 'getFeatureFlagScheduledChange',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteFlagConfigScheduledChangesParams,
      response: {
        204: t.Void(),
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        405: 'MethodNotAllowedErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Scheduled changes'],
        summary: 'Delete scheduled changes workflow',
        description: 'Delete a scheduled changes workflow.',
        operationId: 'deleteFlagConfigScheduledChanges',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchFlagConfigScheduledChangeParams,
      query: ApiModel.patchFlagConfigScheduledChangeQuery,
      body: 'FlagScheduledChangesInput',
      response: {
        200: 'FeatureFlagScheduledChange',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        405: 'MethodNotAllowedErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Scheduled changes'],
        summary: 'Update scheduled changes workflow',
        description:
          '\nUpdate a scheduled change, overriding existing instructions with the new ones. Updating a scheduled change uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating scheduled changes.\n\n<details>\n<summary>Click to expand instructions for <strong>updating scheduled changes</strong></summary>\n\n#### deleteScheduledChange\n\nRemoves the scheduled change.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "deleteScheduledChange" }]\n}\n```\n\n#### replaceScheduledChangesInstructions\n\nRemoves the existing scheduled changes and replaces them with the new instructions.\n\n##### Parameters\n\n- `value`: An array of the new actions to perform when the execution date for these scheduled changes arrives. Supported scheduled actions are `turnFlagOn` and `turnFlagOff`.\n\nHere\'s an example that replaces the scheduled changes with new instructions to turn flag targeting off:\n\n```json\n{\n  "instructions": [\n    {\n      "kind": "replaceScheduledChangesInstructions",\n      "value": [ {"kind": "turnFlagOff"} ]\n    }\n  ]\n}\n```\n\n#### updateScheduledChangesExecutionDate\n\nUpdates the execution date for the scheduled changes.\n\n##### Parameters\n\n- `value`: the new execution date, in Unix milliseconds.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [\n    {\n      "kind": "updateScheduledChangesExecutionDate",\n      "value": 1754092860000\n    }\n  ]\n}\n```\n\n</details>\n',
        operationId: 'patchFlagConfigScheduledChange',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getWorkflowsParams,
      query: ApiModel.getWorkflowsQuery,
      response: {
        200: 'CustomWorkflowsListingOutput',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Workflows'],
        summary: 'Get workflows',
        description: 'Display workflows associated with a feature flag.',
        operationId: 'getWorkflows',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postWorkflowParams,
      query: ApiModel.postWorkflowQuery,
      body: 'CustomWorkflowInput',
      response: {
        201: 'CustomWorkflowOutput',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Workflows'],
        summary: 'Create workflow',
        description:
          '> ### Workflows are in maintenance mode\n>\n> The workflows feature is in maintenance mode, and is planned for future deprecation at a date not yet specified. We will work with existing customers using workflows to migrate to a replacement solution when deprecation occurs.\n\nCreate a workflow for a feature flag. You can create a workflow directly, or you can apply a template to create a new workflow.\n\n### Creating a workflow\n\nYou can use the create workflow endpoint to create a workflow directly by adding a `stages` array to the request body.\n\nFor each stage, define the `name`, `conditions` when the stage should be executed, and `action` that describes the stage. For approval stages, only standard LaunchDarkly approvals are permitted. Workflows of `kind` `integration-approval` cannot be used for custom workflows. \n\n<details>\n<summary>Click to expand example</summary>\n\n_Example request body_\n```json\n{\n  "name": "Progressive rollout starting in two days",\n  "description": "Turn flag targeting on and increase feature rollout in 10% increments each day",\n  "stages": [\n    {\n      "name": "10% rollout on day 1",\n      "conditions": [\n        {\n          "kind": "schedule",\n          "scheduleKind": "relative", // or "absolute"\n              //  If "scheduleKind" is "absolute", set "executionDate";\n              // "waitDuration" and "waitDurationUnit" will be ignored\n          "waitDuration": 2,\n          "waitDurationUnit": "calendarDay"\n        },\n        {\n          "kind": "ld-approval",\n          "notifyMemberIds": [ "507f1f77bcf86cd799439011" ],\n          "notifyTeamKeys": [ "team-key-123abc" ]\n        }\n      ],\n      "action": {\n        "instructions": [\n          {\n            "kind": "turnFlagOn"\n          },\n          {\n            "kind": "updateFallthroughVariationOrRollout",\n            "rolloutWeights": {\n              "452f5fb5-7320-4ba3-81a1-8f4324f79d49": 90000,\n              "fc15f6a4-05d3-4aa4-a997-446be461345d": 10000\n            }\n          }\n        ]\n      }\n    }\n  ]\n}\n```\n</details>\n\n### Creating a workflow by applying a workflow template\n\nYou can also create a workflow by applying a workflow template. If you pass a valid workflow template key as the `templateKey` query parameter with the request, the API will attempt to create a new workflow with the stages defined in the workflow template with the corresponding key.\n\n#### Applicability of stages\nTemplates are created in the context of a particular flag in a particular environment in a particular project. However, because workflows created from a template can be applied to any project, environment, and flag, some steps of the workflow may need to be updated in order to be applicable for the target resource.\n\nYou can pass a `dryRun` query parameter to tell the API to return a report of which steps of the workflow template are applicable in the target project/environment/flag, and which will need to be updated. When the `dryRun` query parameter is present the response body includes a `meta` property that holds a list of parameters that could potentially be inapplicable for the target resource. Each of these parameters will include a `valid` field. You will need to update any invalid parameters in order to create the new workflow. You can do this using the `parameters` property, which overrides the workflow template parameters.\n\n#### Overriding template parameters\nYou can use the `parameters` property in the request body to tell the API to override the specified workflow template parameters with new values that are specific to your target project/environment/flag.\n\n<details>\n<summary>Click to expand example</summary>\n\n_Example request body_\n```json\n{\n\t"name": "workflow created from my-template",\n\t"description": "description of my workflow",\n\t"parameters": [\n\t\t{\n\t\t\t"_id": "62cf2bc4cadbeb7697943f3b",\n\t\t\t"path": "/clauses/0/values",\n\t\t\t"default": {\n\t\t\t\t"value": ["updated-segment"]\n\t\t\t}\n\t\t},\n\t\t{\n\t\t\t"_id": "62cf2bc4cadbeb7697943f3d",\n\t\t\t"path": "/variationId",\n\t\t\t"default": {\n\t\t\t\t"value": "abcd1234-abcd-1234-abcd-1234abcd12"\n\t\t\t}\n\t\t}\n\t]\n}\n```\n</details>\n\nIf there are any steps in the template that are not applicable to the target resource, the workflow will not be created, and the `meta` property will be included in the response body detailing which parameters need to be updated.\n',
        operationId: 'postWorkflow',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getCustomWorkflowParams,
      response: {
        200: 'CustomWorkflowOutput',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Workflows'],
        summary: 'Get custom workflow',
        description: 'Get a specific workflow by ID.',
        operationId: 'getCustomWorkflow',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteWorkflowParams,
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Workflows'],
        summary: 'Delete workflow',
        description: 'Delete a workflow from a feature flag.',
        operationId: 'deleteWorkflow',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/migration-safety-issues',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postMigrationSafetyIssuesParams,
      body: 'FlagSempatch',
      response: {
        200: ApiModel.postMigrationSafetyIssuesResponse200,
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
        503: 'StatusServiceUnavailable',
      },
      detail: {
        tags: ['Feature flags'],
        summary: 'Get migration safety issues',
        description:
          'Returns the migration safety issues that are associated with the POSTed flag patch. The patch must use the semantic patch format for updating feature flags.',
        operationId: 'postMigrationSafetyIssues',
      },
    },
  )
  .put('/api/v2/projects/:projectKey/flags/:featureFlagKey/release', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createReleaseForFlagParams,
    body: 'CreatePipelineReleaseInput',
    response: {
      200: 'PipelineRelease',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Create a new release for flag',
      description: 'Creates a release by adding a flag to a release pipeline',
      operationId: 'createReleaseForFlag',
    },
  })
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/release/phases/:phaseId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updatePhaseStatusParams,
      body: 'UpdatePhaseStatusInput',
      response: {
        200: 'PipelineRelease',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Release pipelines (deprecated)'],
        summary: 'Update phase status for release',
        description: 'Updates the execution status of a phase of a release',
        operationId: 'updatePhaseStatus',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/layers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLayersParams,
    query: ApiModel.getLayersQuery,
    response: {
      200: 'LayerCollectionRep',
      400: 'InvalidRequestErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Layers'],
      summary: 'Get layers',
      description: 'Get a collection of all layers for a project',
      operationId: 'getLayers',
    },
  })
  .post('/api/v2/projects/:projectKey/layers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createLayerParams,
    body: 'LayerPost',
    response: {
      201: 'LayerRep',
      400: 'InvalidRequestErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Layers'],
      summary: 'Create layer',
      description:
        'Create a layer. Experiments running in the same layer are granted mutually-exclusive traffic.\n',
      operationId: 'createLayer',
    },
  })
  .patch('/api/v2/projects/:projectKey/layers/:layerKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLayerParams,
    body: 'LayerPatchInput',
    response: {
      200: 'LayerRep',
      400: 'InvalidRequestErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Layers'],
      summary: 'Update layer',
      description:
        'Update a layer by adding, changing, or removing traffic reservations for experiments, or by changing layer name or description.\nUpdating a layer uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating layers.\n\n<details>\n<summary>Click to expand instructions for <strong>updating layers</strong></summary>\n\n#### updateName\n\nUpdates the layer name.\n\n##### Parameters\n\n- `name`: The new layer name.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n      "kind": "updateName",\n      "name": "New name"\n  }]\n}\n```\n\n#### updateDescription\n\nUpdates the layer description.\n\n##### Parameters\n\n- `description`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n      "kind": "updateDescription",\n      "description": "New description"\n  }]\n}\n```\n\n#### updateExperimentReservation\n\nAdds or updates a traffic reservation for an experiment in a layer.\n\n##### Parameters\n\n- `experimentKey`: The key of the experiment whose reservation you are adding to or updating in the layer.\n- `reservationPercent`: The amount of traffic in the layer to reserve. Must be an integer. Zero is allowed until iteration start.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "production",\n  "instructions": [{\n      "kind": "updateExperimentReservation",\n      "experimentKey": "exp-key",\n      "reservationPercent": 10\n  }]\n}\n```\n\n#### removeExperiment\n\nRemoves a traffic reservation for an experiment from a layer.\n\n##### Parameters\n\n- `experimentKey`: The key of the experiment whose reservation you want to remove from the layer.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "production",\n  "instructions": [{\n      "kind": "removeExperiment",\n      "experimentKey": "exp-key"\n  }]\n}\n```\n\n</details>\n',
      operationId: 'updateLayer',
    },
  })
  .get('/api/v2/projects/:projectKey/metric-groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMetricGroupsParams,
    query: ApiModel.getMetricGroupsQuery,
    response: {
      200: 'MetricGroupCollectionRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics (beta)'],
      summary: 'List metric groups',
      description:
        "Get a list of all metric groups for the specified project.\n\n### Expanding the metric groups response\n\nThis endpoint does not support response expansion.\n\nAlthough the API accepts an `expand` query parameter for compatibility reasons, it does not currently modify the response. The parameter is reserved for future use.\n\n### Filtering metric groups\n\nThe `filter` parameter supports the following operators: `contains`, `equals`, `anyOf`.\n\n#### Supported fields and operators\n\nYou can only filter certain fields in metrics when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.\n\nWhen you search for metrics, the `filter` parameter supports the following fields and operators:\n\n|<div style=\"width:120px\">Field</div> |Description |Supported operators |\n|---|---|---|\n| `experimentStatus` | The experiment's status. One of `not_started`, `running`, `stopped`, `started`. | `equals` |\n| `hasConnections` | Whether the metric group has connections to experiments or guarded rollouts. One of `true`, `false`. | `equals` |\n| `kind` | The metric group kind. One of `funnel`, `standard`. | `equals` |\n| `maintainerIds` | The metric maintainer IDs. | `anyOf` |\n| `maintainerTeamKey` | The metric maintainer team key. | `equals` |\n| `query` | A \"fuzzy\" search across metric group key and name. Supply a string or list of strings to the operator. | `equals` |\n\n### Sorting metric groups\n\nLaunchDarkly supports the following fields for sorting:\n\n- `name` sorts by metric group name.\n- `createdAt` sorts by the creation date of the metric group.\n- `connectionCount` sorts by the number of connections to experiments the metric group has.\n\nBy default, the sort is in ascending order. Use `-` to sort in descending order. For example, `?sort=name` sorts the response by metric group name in ascending order, and `?sort=-name` sorts in descending order.\n\n#### Sample query\n\n`filter=experimentStatus equals 'not_started' and query equals 'metric name'`\n",
      operationId: 'getMetricGroups',
    },
  })
  .post('/api/v2/projects/:projectKey/metric-groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createMetricGroupParams,
    body: 'MetricGroupPost',
    response: {
      201: 'MetricGroupRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics (beta)'],
      summary: 'Create metric group',
      description: 'Create a new metric group in the specified project',
      operationId: 'createMetricGroup',
    },
  })
  .get('/api/v2/projects/:projectKey/metric-groups/:metricGroupKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMetricGroupParams,
    query: ApiModel.getMetricGroupQuery,
    response: {
      200: 'MetricGroupRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics (beta)'],
      summary: 'Get metric group',
      description:
        'Get information for a single metric group from the specific project.\n\n### Expanding the metric group response\nLaunchDarkly supports two fields for expanding the "Get metric group" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with either or both of the following fields:\n\n- `experiments` includes all experiments from the specific project that use the metric group\n- `experimentCount` includes the number of experiments from the specific project that use the metric group\n\nFor example, `expand=experiments` includes the `experiments` field in the response.\n',
      operationId: 'getMetricGroup',
    },
  })
  .delete('/api/v2/projects/:projectKey/metric-groups/:metricGroupKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMetricGroupParams,
    response: {
      204: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics (beta)'],
      summary: 'Delete metric group',
      description: 'Delete a metric group by key.',
      operationId: 'deleteMetricGroup',
    },
  })
  .patch('/api/v2/projects/:projectKey/metric-groups/:metricGroupKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchMetricGroupParams,
    body: 'JSONPatch',
    response: {
      200: 'MetricGroupRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Metrics (beta)'],
      summary: 'Patch metric group',
      description:
        'Patch a metric group by key. Updating a metric group uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes.',
      operationId: 'patchMetricGroup',
    },
  })
  .get('/api/v2/projects/:projectKey/release-pipelines', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAllReleasePipelinesParams,
    query: ApiModel.getAllReleasePipelinesQuery,
    response: { 200: 'ReleasePipelineCollection', 404: 'NotFoundErrorRep' },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Get all release pipelines',
      description:
        'Get all release pipelines for a project.\n\n### Filtering release pipelines\n\nLaunchDarkly supports the following fields for filters:\n\n- `query` is a string that matches against the release pipeline `key`, `name`, and `description`. It is not case sensitive. For example: `?filter=query:examplePipeline`.\n\n- `env` is a string that matches an environment key. For example: `?filter=env:production`.\n',
      operationId: 'getAllReleasePipelines',
    },
  })
  .post('/api/v2/projects/:projectKey/release-pipelines', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postReleasePipelineParams,
    body: 'CreateReleasePipelineInput',
    response: {
      201: 'ReleasePipeline',
      400: 'InvalidRequestErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
    },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Create a release pipeline',
      description:
        'Creates a new release pipeline.\n\nThe first release pipeline you create is automatically set as the default release pipeline for your project. To change the default release pipeline, use the [Update project](https://launchdarkly.com/docs/api/projects/patch-project) API to set the `defaultReleasePipelineKey`.\n\nYou can create up to 20 release pipelines per project.\n',
      operationId: 'postReleasePipeline',
    },
  })
  .get('/api/v2/projects/:projectKey/release-pipelines/:pipelineKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReleasePipelineByKeyParams,
    response: { 200: 'ReleasePipeline', 404: 'NotFoundErrorRep' },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Get release pipeline by key',
      description: 'Get a release pipeline by key',
      operationId: 'getReleasePipelineByKey',
    },
  })
  .put('/api/v2/projects/:projectKey/release-pipelines/:pipelineKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putReleasePipelineParams,
    body: 'UpdateReleasePipelineInput',
    response: {
      200: 'ReleasePipeline',
      400: 'InvalidRequestErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
    },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Update a release pipeline',
      description: 'Updates a release pipeline.',
      operationId: 'putReleasePipeline',
    },
  })
  .delete('/api/v2/projects/:projectKey/release-pipelines/:pipelineKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteReleasePipelineParams,
    response: { 204: t.Void(), 403: 'ForbiddenErrorRep', 404: 'NotFoundErrorRep' },
    detail: {
      tags: ['Release pipelines (deprecated)'],
      summary: 'Delete release pipeline',
      description:
        'Deletes a release pipeline.\n\nYou cannot delete the default release pipeline.\n\nIf you want to delete a release pipeline that is currently the default, create a second release pipeline and set it as the default. Then delete the first release pipeline. To change the default release pipeline, use the [Update project](https://launchdarkly.com/docs/api/projects/patch-project) API to set the `defaultReleasePipelineKey`.\n',
      operationId: 'deleteReleasePipeline',
    },
  })
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey/releases',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getAllReleaseProgressionsForReleasePipelineParams,
      query: ApiModel.getAllReleaseProgressionsForReleasePipelineQuery,
      response: { 200: 'PipelineReleaseProgressionCollection', 404: 'NotFoundErrorRep' },
      detail: {
        tags: ['Release pipelines (deprecated)'],
        summary: 'Get release progressions for release pipeline',
        description:
          'Get details on the progression of all releases, across all flags, for a release pipeline',
        operationId: 'getAllReleaseProgressionsForReleasePipeline',
      },
    },
  )
  .get('/api/v2/public-ip-list', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IpList', 429: 'RateLimitedErrorRep' },
    detail: {
      tags: ['Other'],
      summary: 'Gets the public IP list',
      description:
        "Get a list of IP ranges the LaunchDarkly service uses. You can use this list to allow LaunchDarkly through your firewall. We post upcoming changes to this list in advance on our [status page](https://status.launchdarkly.com/). <br /><br />In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.",
      operationId: 'getIps',
    },
  })
  .get('/api/v2/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCustomRolesQuery,
    response: {
      200: 'CustomRoles',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Custom roles'],
      summary: 'List custom roles',
      description:
        'Get a complete list of custom roles. This includes project and organization roles that you create, or that are provided as presets by LaunchDarkly. It does not include base roles.',
      operationId: 'getCustomRoles',
    },
  })
  .post('/api/v2/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomRolePost',
    response: {
      201: 'CustomRole',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Custom roles'],
      summary: 'Create custom role',
      description: 'Create a new custom role',
      operationId: 'postCustomRole',
    },
  })
  .get('/api/v2/roles/:customRoleKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCustomRoleParams,
    response: {
      200: 'CustomRole',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Custom roles'],
      summary: 'Get custom role',
      description: 'Get a single custom role by key or ID',
      operationId: 'getCustomRole',
    },
  })
  .delete('/api/v2/roles/:customRoleKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCustomRoleParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Custom roles'],
      summary: 'Delete custom role',
      description: 'Delete a custom role by key',
      operationId: 'deleteCustomRole',
    },
  })
  .patch('/api/v2/roles/:customRoleKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCustomRoleParams,
    body: 'PatchWithComment',
    response: {
      200: 'CustomRole',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Custom roles'],
      summary: 'Update custom role',
      description:
        'Update a single custom role. Updating a custom role uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the `policy` array, set the `path` to `/policy` and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array.',
      operationId: 'patchCustomRole',
    },
  })
  .get('/api/v2/segments/:projectKey/:environmentKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSegmentsParams,
    query: ApiModel.getSegmentsQuery,
    response: { 200: 'UserSegments', 401: 'UnauthorizedErrorRep', 404: 'NotFoundErrorRep' },
    detail: {
      tags: ['Segments'],
      summary: 'List segments',
      description:
        'Get a list of all segments in the given project.\n\nSegments can be rule-based, list-based, or synced. Big segments include larger list-based segments and synced segments. Some fields in the response only apply to big segments.\n\n### Filtering segments\n\nThe `filter` parameter supports the following operators: `equals`, `anyOf`, and `exists`.\n\nYou can also combine filters in the following ways:\n\n- Use a comma (`,`) as an AND operator\n- Use a vertical bar (`|`) as an OR operator\n- Use parentheses (`()`) to group filters\n\n#### Supported fields and operators\n\nYou can only filter certain fields in segments when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.\n\nWhen you search for segments, the `filter` parameter supports the following fields and operators:\n\n|<div style="width:120px">Field</div> |Description |Supported operators |\n|---|---|---|\n| `excludedKeys` | The segment keys of segments to exclude from the results. | `anyOf` |\n| `external` | Whether the segment is a synced segment. | `exists` |\n| `includedKeys` | The segment keys of segments to include in the results. | `anyOf` |\n| `query` | A "fuzzy" search across segment key, name, and description. Supply a string or list of strings to the operator. | `equals` |\n| `tags` | The segment tags. | `anyOf` |\n| `unbounded` | Whether the segment is a standard segment (`false`) or a big segment (`true`). Standard segments include rule-based segments and smaller list-based segments. Big segments include larger list-based segments and synced segments. | `equals` |\n\nHere are a few examples:\n\n* The filter `?filter=tags anyOf ["enterprise", "beta"],query equals "toggle"` matches segments with "toggle" in their key, name, or description that also have "enterprise" or "beta" as a tag.\n* The filter `?filter=excludedKeys anyOf ["segmentKey1", "segmentKey2"]` excludes the segments with those keys from the results.\n* The filter `?filter=unbounded equals true` matches larger list-based segments and synced segments.\n\nThe documented values for `filter` query parameters are prior to URL encoding. For example, the `[` in `?filter=tags anyOf ["enterprise", "beta"]` must be encoded to `%5B`.\n',
      operationId: 'getSegments',
    },
  })
  .post('/api/v2/segments/:projectKey/:environmentKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postSegmentParams,
    body: 'SegmentBody',
    response: {
      201: 'UserSegment',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Segments'],
      summary: 'Create segment',
      description:
        'Create a new segment. The new segment has no individual targets or rules.\n\nThe request body only accepts the fields documented below. If you include targeting fields such as `included`, `excluded`, `includedContexts`, `excludedContexts`, or `rules`, LaunchDarkly ignores them and does not return an error. These fields are empty in the response.\n\nTo add individual targets or rules after you create the segment, use [Update segment](https://launchdarkly.com/docs/api/segments/patch-segment) with a semantic patch. For example, use the `addIncludedTargets` or `addExcludedTargets` instruction to add individual targets, and the `addRule` instruction to add a rule. For big segments, use the `addBigSegmentIncludedTargets` or `addBigSegmentExcludedTargets` instruction.\n',
      operationId: 'postSegment',
    },
  })
  .get('/api/v2/segments/:projectKey/:environmentKey/:segmentKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSegmentParams,
    response: {
      200: 'UserSegment',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Segments'],
      summary: 'Get segment',
      description:
        'Get a single segment by key.<br/><br/>Segments can be rule-based, list-based, or synced. Big segments include larger list-based segments and synced segments. Some fields in the response only apply to big segments.',
      operationId: 'getSegment',
    },
  })
  .delete('/api/v2/segments/:projectKey/:environmentKey/:segmentKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSegmentParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Segments'],
      summary: 'Delete segment',
      description: 'Delete a segment.',
      operationId: 'deleteSegment',
    },
  })
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchSegmentParams,
      query: ApiModel.patchSegmentQuery,
      body: 'PatchWithComment',
      response: {
        200: 'UserSegment',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Patch segment',
        description:
          'Update a segment. The request body must be a valid semantic patch, JSON patch, or JSON merge patch. To learn more the different formats, read [Updates](https://launchdarkly.com/docs/api#updates).\n\n### Using semantic patches on a segment\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nThe body of a semantic patch request for updating segments requires an `environmentKey` in addition to `instructions` and an optional `comment`. The body of the request takes the following properties:\n\n* `comment` (string): (Optional) A description of the update.\n* `environmentKey` (string): (Required) The key of the LaunchDarkly environment.\n* `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating segments.\n\n<details>\n<summary>Click to expand instructions for <strong>updating segment details and settings</strong></summary>\n\n#### addTags\n\nAdds tags to the segment.\n\n##### Parameters\n\n- `values`: A list of tags to add.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addTags",\n    "values": ["tag1", "tag2"]\n  }]\n}\n```\n\n#### removeTags\n\nRemoves tags from the segment.\n\n##### Parameters\n\n- `values`: A list of tags to remove.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeTags",\n    "values": ["tag1", "tag2"]\n  }]\n}\n```\n\n#### updateName\n\nUpdates the name of the segment.\n\n##### Parameters\n\n- `value`: Name of the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateName",\n    "value": "Updated segment name"\n  }]\n}\n```\n\n</details>\n\n<details>\n<summary>Click to expand instructions for <strong>updating segment individual targets</strong></summary>\n\n#### addExcludedTargets\n\nAdds context keys to the individual context targets excluded from the segment for the specified `contextKind`. Returns an error if this causes the same context key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `contextKind`: The context kind the targets should be added to.\n- `values`: List of keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addExcludedTargets",\n    "contextKind": "org",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### addExcludedUsers\n\nAdds user keys to the individual user targets excluded from the segment. Returns an error if this causes the same user key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500. If you are working with contexts, use `addExcludedTargets` instead of this instruction.\n\n##### Parameters\n\n- `values`: List of user keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addExcludedUsers",\n    "values": [ "user-key-123abc", "user-key-456def" ]\n  }]\n}\n```\n\n#### addIncludedTargets\n\nAdds context keys to the individual context targets included in the segment for the specified `contextKind`. Returns an error if this causes the same context key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `contextKind`: The context kind the targets should be added to.\n- `values`: List of keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addIncludedTargets",\n    "contextKind": "org",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### addIncludedUsers\n\nAdds user keys to the individual user targets included in the segment. Returns an error if this causes the same user key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500. If you are working with contexts, use `addIncludedTargets` instead of this instruction.\n\n##### Parameters\n\n- `values`: List of user keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addIncludedUsers",\n    "values": [ "user-key-123abc", "user-key-456def" ]\n  }]\n}\n```\n\n#### removeExcludedTargets\n\nRemoves context keys from the individual context targets excluded from the segment for the specified `contextKind`. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `contextKind`: The context kind the targets should be removed from.\n- `values`: List of keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeExcludedTargets",\n    "contextKind": "org",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### removeExcludedUsers\n\nRemoves user keys from the individual user targets excluded from the segment. If you are working with contexts, use `removeExcludedTargets` instead of this instruction. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `values`: List of user keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeExcludedUsers",\n    "values": [ "user-key-123abc", "user-key-456def" ]\n  }]\n}\n```\n\n#### removeIncludedTargets\n\nRemoves context keys from the individual context targets included in the segment for the specified `contextKind`. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `contextKind`: The context kind the targets should be removed from.\n- `values`: List of keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeIncludedTargets",\n    "contextKind": "org",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### removeIncludedUsers\n\nRemoves user keys from the individual user targets included in the segment. If you are working with contexts, use `removeIncludedTargets` instead of this instruction. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `values`: List of user keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeIncludedUsers",\n    "values": [ "user-key-123abc", "user-key-456def" ]\n  }]\n}\n```\n\n</details>\n\n<details>\n<summary>Click to expand instructions for <strong>updating segment targeting rules</strong></summary>\n\n#### addClauses\n\nAdds the given clauses to the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n- `ruleId`: ID of a rule in the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addClauses",\n    "clauses": [\n      {\n        "attribute": "email",\n        "negate": false,\n        "op": "contains",\n        "values": ["value1"]\n      }\n    ],\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  }]\n}\n```\n\n#### addRule\n\nAdds a new targeting rule to the segment. The rule may contain `clauses`.\n\n##### Parameters\n\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n- `description`: A description of the rule.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addRule",\n    "clauses": [\n      {\n        "attribute": "email",\n        "op": "contains",\n        "negate": false,\n        "values": ["@launchdarkly.com"]\n      }\n    ],\n    "description": "Targeting rule for LaunchDarkly employees",\n  }]\n}\n```\n\n#### addValuesToClause\n\nAdds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addValuesToClause",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n    "values": ["beta_testers"]\n  }]\n}\n```\n\n#### removeClauses\n\nRemoves the clauses specified by `clauseIds` from the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n- `clauseIds`: Array of IDs of clauses in the rule.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeClauses",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"]\n  }]\n}\n```\n\n#### removeRule\n\nRemoves the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeRule",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n  }]\n}\n```\n\n#### removeValuesFromClause\n\nRemoves `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeValuesFromClause",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n    "values": ["beta_testers"]\n  }]\n}\n```\n\n#### reorderRules\n\nRearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules in the segment.\n\n##### Parameters\n\n- `ruleIds`: Array of IDs of all targeting rules in the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "reorderRules",\n    "ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"]\n  }]\n}\n```\n\n#### updateClause\n\nReplaces the clause indicated by `ruleId` and `clauseId` with `clause`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n- `clauseId`: ID of a clause in that rule.\n- `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateClause",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",\n    "clause": {\n      "contextKind": "user",\n      "attribute": "country",\n      "op": "in",\n      "negate": false,\n      "values": ["Mexico", "Canada"]\n    }\n  }]\n}\n```\n\n#### updateRuleDescription\n\nUpdates the description of the segment targeting rule.\n\n##### Parameters\n\n- `description`: The new human-readable description for this rule.\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateRuleDescription",\n    "description": "New rule description",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n  }]\n}\n```\n\n#### updateRuleRolloutAndContextKind\n\nFor a rule that includes a percentage of targets, updates the percentage and the context kind of the targets to include.\n\n##### Parameters\n\n- `ruleId`: The ID of a targeting rule in the segment that includes a percentage of targets.\n- `weight`: The weight, in thousandths of a percent (0-100000).\n- `contextKind`: The context kind.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "reorderRules",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "weight": "20000",\n    "contextKind": "device"\n  }]\n}\n```\n\n</details>\n\n<details>\n<summary>Click to expand instructions for <strong>working with Big Segments</strong></summary>\n\nA "big segment" is a segment that is either a synced segment, or a list-based segment with more than 15,000 entries that includes only one targeted context kind. LaunchDarkly uses different implementations for different types of segments so that all of your segments have good performance.\n\nThe following semantic patch instructions apply only to these [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments).\n\n#### addBigSegmentExcludedTargets\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Adds context keys to the context targets excluded from the segment. Returns an error if this causes the same context key to be both included and excluded.\n\n##### Parameters\n\n- `values`: List of context keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addBigSegmentExcludedTargets",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### addBigSegmentIncludedTargets\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Adds context keys to the context targets included in the segment. Returns an error if this causes the same context key to be both included and excluded.\n\n##### Parameters\n\n- `values`: List of context keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addBigSegmentIncludedTargets",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### processBigSegmentImport\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Processes a segment import.\n\n##### Parameters\n\n- `importId`: The ID of the import. The import ID is returned in the `Location` header as part of the [Create big segment import](https://launchdarkly.com/docs/api/segments/create-big-segment-import) request.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "processBigSegmentImport",\n    "importId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n  }]\n}\n```\n\n\n#### removeBigSegmentExcludedTargets\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Removes context keys from the context targets excluded from the segment.\n\n##### Parameters\n\n- `values`: List of context keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeBigSegmentExcludedTargets",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### removeBigSegmentIncludedTargets\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Removes context keys from the context targets included in the segment.\n\n##### Parameters\n\n- `values`: List of context keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeBigSegmentIncludedTargets",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n</details>\n\n### Using JSON patches on a segment\n\nIf you do not include the header described above, you can use a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes.\n\nFor example, to update the description for a segment with a JSON patch, use the following request body:\n\n```json\n{\n  "patch": [\n    {\n      "op": "replace",\n      "path": "/description",\n      "value": "new description"\n    }\n  ]\n}\n```\n\nTo update fields in the segment that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add the new entry to the beginning of the array. Use `/-` to add the new entry to the end of the array.\n\nFor example, to add a rule to a segment, use the following request body:\n\n```json\n{\n  "patch":[\n    {\n      "op": "add",\n      "path": "/rules/0",\n      "value": {\n        "clauses": [{ "contextKind": "user", "attribute": "email", "op": "endsWith", "values": [".edu"], "negate": false }]\n      }\n    }\n  ]\n}\n```\n\nTo add or remove targets from segments, we recommend using semantic patch. Semantic patch for segments includes specific instructions for adding and removing both included and excluded targets.\n',
        operationId: 'patchSegment',
      },
    },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateBigSegmentContextTargetsParams,
      body: 'SegmentUserState',
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Update context targets on a big segment',
        description:
          'Update context targets included or excluded in a big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.',
        operationId: 'updateBigSegmentContextTargets',
      },
    },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts/:contextKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSegmentMembershipForContextParams,
      response: {
        200: 'BigSegmentTarget',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Get big segment membership for context',
        description:
          'Get the membership status (included/excluded) for a given context in this big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.',
        operationId: 'getSegmentMembershipForContext',
      },
    },
  )
  .post('/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createBigSegmentExportParams,
    response: {
      200: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Segments'],
      summary: 'Create big segment export',
      description:
        'Starts a new export process for a big segment. This is an export for a synced segment or a list-based segment that can include more than 15,000 entries.',
      operationId: 'createBigSegmentExport',
    },
  })
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports/:exportID',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getBigSegmentExportParams,
      response: {
        200: 'Export',
        400: 'InvalidRequestErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Get big segment export',
        description:
          'Returns information about a big segment export process. This is an export for a synced segment or a list-based segment that can include more than 15,000 entries.',
        operationId: 'getBigSegmentExport',
      },
    },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createBigSegmentImportParams,
      body: ApiModel.createBigSegmentImportBody,
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Create big segment import',
        description:
          'Start a new import process for a big segment. This is an import for a list-based segment that can include more than 15,000 entries.',
        operationId: 'createBigSegmentImport',
      },
    },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports/:importID',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getBigSegmentImportParams,
      response: {
        200: 'Import',
        400: 'InvalidRequestErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Get big segment import',
        description:
          'Returns information about a big segment import process. This is the import of a list-based segment that can include more than 15,000 entries.',
        operationId: 'getBigSegmentImport',
      },
    },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateBigSegmentTargetsParams,
      body: 'SegmentUserState',
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Update user context targets on a big segment',
        description:
          'Update user context targets included or excluded in a big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.',
        operationId: 'updateBigSegmentTargets',
      },
    },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users/:userKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSegmentMembershipForUserParams,
      response: {
        200: 'BigSegmentTarget',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Get big segment membership for user',
        description:
          '> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring targets for segment](https://launchdarkly.com/docs/api/segments/get-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nGet the membership status (included/excluded) for a given user in this big segment. This operation does not support standard segments.\n',
        operationId: 'getSegmentMembershipForUser',
      },
    },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/expiring-targets/:environmentKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getExpiringTargetsForSegmentParams,
      response: {
        200: 'ExpiringTargetGetResponse',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Get expiring targets for segment',
        description: "Get a list of a segment's context targets that are scheduled for removal.",
        operationId: 'getExpiringTargetsForSegment',
      },
    },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/expiring-targets/:environmentKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchExpiringTargetsForSegmentParams,
      body: 'PatchSegmentExpiringTargetInputRep',
      response: {
        200: 'ExpiringTargetPatchResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Update expiring targets for segment',
        description:
          '\nUpdate expiring context targets for a segment. Updating a context target expiration uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nIf the request is well-formed but any of its instructions failed to process, this operation returns status code `200`. In this case, the response `errors` array will be non-empty.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring context targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring context targets</strong></summary>\n\n#### addExpiringTarget\n\nSchedules a date and time when LaunchDarkly will remove a context from segment targeting. The segment must already have the context as an individual target.\n\n##### Parameters\n\n- `targetType`: The type of individual target for this context. Must be either `included` or `excluded`.\n- `contextKey`: The context key.\n- `contextKind`: The kind of context being targeted.\n- `value`: The date when the context should expire from the segment targeting, in Unix milliseconds.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addExpiringTarget",\n    "targetType": "included",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user",\n    "value": 1754092860000\n  }]\n}\n```\n\n#### updateExpiringTarget\n\nUpdates the date and time when LaunchDarkly will remove a context from segment targeting.\n\n##### Parameters\n\n- `targetType`: The type of individual target for this context. Must be either `included` or `excluded`.\n- `contextKey`: The context key.\n- `contextKind`: The kind of context being targeted.\n- `value`: The new date when the context should expire from the segment targeting, in Unix milliseconds.\n- `version`: (Optional) The version of the expiring target to update. If included, update will fail if version doesn\'t match current version of the expiring target.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateExpiringTarget",\n    "targetType": "included",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user",\n    "value": 1754179260000\n  }]\n}\n```\n\n#### removeExpiringTarget\n\nRemoves the scheduled expiration for the context in the segment.\n\n##### Parameters\n\n- `targetType`: The type of individual target for this context. Must be either `included` or `excluded`.\n- `contextKey`: The context key.\n- `contextKind`: The kind of context being targeted.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeExpiringTarget",\n    "targetType": "included",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user",\n  }]\n}\n```\n\n</details>\n',
        operationId: 'patchExpiringTargetsForSegment',
      },
    },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/expiring-user-targets/:environmentKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getExpiringUserTargetsForSegmentParams,
      response: {
        200: 'ExpiringUserTargetGetResponse',
        401: 'UnauthorizedErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Get expiring user targets for segment',
        description:
          "> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring targets for segment](https://launchdarkly.com/docs/api/segments/get-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nGet a list of a segment's user targets that are scheduled for removal.\n",
        operationId: 'getExpiringUserTargetsForSegment',
      },
    },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/expiring-user-targets/:environmentKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchExpiringUserTargetsForSegmentParams,
      body: 'PatchSegmentRequest',
      response: {
        200: 'ExpiringUserTargetPatchResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        409: 'StatusConflictErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Update expiring user targets for segment',
        description:
          "\n> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Update expiring targets for segment](https://launchdarkly.com/docs/api/segments/patch-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nUpdate expiring user targets for a segment. Updating a user target expiration uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nIf the request is well-formed but any of its instructions failed to process, this operation returns status code `200`. In this case, the response `errors` array will be non-empty.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring user targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>\n\n#### addExpireUserTargetDate\n\nSchedules a date and time when LaunchDarkly will remove a user from segment targeting.\n\n##### Parameters\n\n- `targetType`: A segment's target type, must be either `included` or `excluded`.\n- `userKey`: The user key.\n- `value`: The date when the user should expire from the segment targeting, in Unix milliseconds.\n\n#### updateExpireUserTargetDate\n\nUpdates the date and time when LaunchDarkly will remove a user from segment targeting.\n\n##### Parameters\n\n- `targetType`: A segment's target type, must be either `included` or `excluded`.\n- `userKey`: The user key.\n- `value`: The new date when the user should expire from the segment targeting, in Unix milliseconds.\n- `version`: The segment version.\n\n#### removeExpireUserTargetDate\n\nRemoves the scheduled expiration for the user in the segment.\n\n##### Parameters\n\n- `targetType`: A segment's target type, must be either `included` or `excluded`.\n- `userKey`: The user key.\n\n</details>\n",
        operationId: 'patchExpiringUserTargetsForSegment',
      },
    },
  )
  .get('/api/v2/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTeamsQuery,
    response: {
      200: 'Teams',
      401: 'UnauthorizedErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams'],
      summary: 'List teams',
      description:
        'Return a list of teams.\n\nBy default, this returns the first 20 teams. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don\'t exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.\n\n### Filtering teams\n\nLaunchDarkly supports the following fields for filters:\n\n- `query` is a string that matches against the teams\' names and keys. It is not case-sensitive.\n  - A request with `query:abc` returns teams with the string `abc` in their name or key.\n- `nomembers` is a boolean that filters the list of teams who have 0 members\n  - A request with `nomembers:true` returns teams that have 0 members\n  - A request with `nomembers:false` returns teams that have 1 or more members\n\n### Sorting teams\n\nLaunchDarkly supports the following fields for sorting:\n\n- `name` sorts by team name. It is not case-sensitive.\n- `memberCount` sorts by the number of members on the team.\n\nBy default, the sort is in ascending order. Use `-` to sort in descending order. For example, `?sort=name` sorts the response by team name in ascending order, and `?sort=-memberCount` sorts by member count from largest to smallest. Combine fields with a comma to break ties, for example `?sort=-memberCount,name`.\n\n### Expanding the teams response\nLaunchDarkly supports expanding several fields in the "List teams" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `members` includes the total count of members that belong to the team.\n* `roles` includes a paginated list of the custom roles that you have assigned to the team.\n* `roleAttributes` includes a list of the role attributes that you have assigned to the team.\n* `projects` includes a paginated list of the projects that the team has any write access to.\n* `maintainers` includes a paginated list of the maintainers that you have assigned to the team.\n\nFor example, `expand=members,maintainers` includes the `members` and `maintainers` fields in the response.\n',
      operationId: 'getTeams',
    },
  })
  .post('/api/v2/teams', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postTeamQuery,
    body: 'TeamPostInput',
    response: {
      201: 'Team',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Create team',
      description:
        'Create a team. To learn more, read [Creating a team](https://launchdarkly.com/docs/home/account/create-teams).\n\n### Expanding the teams response\nLaunchDarkly supports four fields for expanding the "Create team" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `members` includes the total count of members that belong to the team.\n* `roles` includes a paginated list of the custom roles that you have assigned to the team.\n* `projects` includes a paginated list of the projects that the team has any write access to.\n* `maintainers` includes a paginated list of the maintainers that you have assigned to the team.\n\nFor example, `expand=members,roles` includes the `members` and `roles` fields in the response.\n',
      operationId: 'postTeam',
    },
  })
  .patch('/api/v2/teams', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TeamsPatchInput',
    response: {
      200: 'BulkEditTeamsRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams (beta)'],
      summary: 'Update teams',
      description:
        'Perform a partial update to multiple teams. Updating teams uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating teams.\n\n<details>\n<summary>Click to expand instructions for <strong>updating teams</strong></summary>\n\n#### addMembersToTeams\n\nAdd the members to teams.\n\n##### Parameters\n\n- `memberIDs`: List of member IDs to add.\n- `teamKeys`: List of teams to update.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addMembersToTeams",\n    "memberIDs": [\n      "1234a56b7c89d012345e678f"\n    ],\n    "teamKeys": [\n      "example-team-1",\n      "example-team-2"\n    ]\n  }]\n}\n```\n\n#### addAllMembersToTeams\n\nAdd all members to the team. Members that match any of the filters are **excluded** from the update.\n\n##### Parameters\n\n- `teamKeys`: List of teams to update.\n- `filterLastSeen`: (Optional) A JSON object with one of the following formats:\n  - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.\n  - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.\n  - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds.\n- `filterQuery`: (Optional) A string that matches against the members\' emails and names. It is not case sensitive.\n- `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`.\n- `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive.\n- `ignoredMemberIDs`: (Optional) A list of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addAllMembersToTeams",\n    "teamKeys": [\n      "example-team-1",\n      "example-team-2"\n    ],\n    "filterLastSeen": { "never": true }\n  }]\n}\n```\n\n</details>\n',
      operationId: 'patchTeams',
    },
  })
  .get('/api/v2/teams/:teamKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTeamParams,
    query: ApiModel.getTeamQuery,
    response: {
      200: 'Team',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get team',
      description:
        'Fetch a team by key.\n\n### Expanding the teams response\nLaunchDarkly supports several fields for expanding the "Get team" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `members` includes the total count of members that belong to the team.\n* `roles` includes a paginated list of the custom roles that you have assigned to the team.\n* `roleAttributes` includes a list of the role attributes that you have assigned to the team.\n* `projects` includes a paginated list of the projects that the team has any write access to.\n* `maintainers` includes a paginated list of the maintainers that you have assigned to the team.\n\nFor example, `expand=members,roles` includes the `members` and `roles` fields in the response.\n',
      operationId: 'getTeam',
    },
  })
  .delete('/api/v2/teams/:teamKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTeamParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Delete team',
      description:
        'Delete a team by key. To learn more, read [Deleting teams](https://launchdarkly.com/docs/home/account/delete-teams).',
      operationId: 'deleteTeam',
    },
  })
  .patch('/api/v2/teams/:teamKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchTeamParams,
    query: ApiModel.patchTeamQuery,
    body: 'TeamPatchInput',
    response: {
      200: 'Team',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update team',
      description:
        'Perform a partial update to a team. Updating a team uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating teams. Several of the instructions require one or more member IDs as parameters. The member ID is returned as part of the [List account members](https://launchdarkly.com/docs/api/account-members/get-members) response. It is the `_id` field of each element in the `items` array.\n\n\n<details>\n<summary>Click to expand instructions for <strong>updating teams</strong></summary>\n\n#### addCustomRoles\n\nAdds custom roles to the team. Team members will have these custom roles granted to them.\n\n##### Parameters\n\n- `values`: List of custom role keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addCustomRoles",\n    "values": [ "example-custom-role" ]\n  }]\n}\n```\n\n#### addMembers\n\nAdds members to the team.\n\n##### Parameters\n\n- `values`: List of member IDs to add.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addMembers",\n    "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### addPermissionGrants\n\nAdds permission grants to members for the team. For example, a permission grant could allow a member to act as a team maintainer. A permission grant may have either an `actionSet` or a list of `actions` but not both at the same time. The members do not have to be team members to have a permission grant for the team.\n\n##### Parameters\n\n- `actionSet`: Name of the action set.\n- `actions`: List of actions.\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addPermissionGrants",\n    "actions": [ "updateTeamName", "updateTeamDescription" ],\n    "memberIDs": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### addRoleAttribute\n\nAdds a role attribute to a team. Team members will have these role attribute values scoped for all custom roles granted to them.\n\n##### Parameters\n\n- `key`: The role attribute key to add.\n- `values`: List of role attribute values for that key.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [\n    {\n      "kind": "addRoleAttribute",\n      "key": "testAttribute",\n      "values": ["someNewValue", "someOtherNewValue"]\n    }\n  ]\n}\n```\n\n#### removeCustomRoles\n\nRemoves custom roles from the team. The app will no longer grant these custom roles to the team members.\n\n##### Parameters\n\n- `values`: List of custom role keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeCustomRoles",\n    "values": [ "example-custom-role" ]\n  }]\n}\n```\n\n#### removeMembers\n\nRemoves members from the team.\n\n##### Parameters\n\n- `values`: List of member IDs to remove.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeMembers",\n    "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### removePermissionGrants\n\nRemoves permission grants from members for the team. A permission grant may have either an `actionSet` or a list of `actions` but not both at the same time. The `actionSet` and `actions` must match an existing permission grant.\n\n##### Parameters\n\n- `actionSet`: Name of the action set.\n- `actions`: List of actions.\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removePermissionGrants",\n    "actions": [ "updateTeamName", "updateTeamDescription" ],\n    "memberIDs": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### removeRoleAttribute\n\nRemoves a role attribute from the team.\n\n##### Parameters\n\n- `key`: The role attribute key to remove.\n\nHere\'s an example:\n```json\n{\n  "instructions": [\n    {\n      "kind": "removeRoleAttribute",\n      "key": "testAttribute"\n    }\n  ]\n}\n```\n\n#### replaceMembers\n\nReplaces the existing members of the team with the new members.\n\n##### Parameters\n\n- `values`: List of member IDs of the new members.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceMembers",\n    "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### replaceRoleAttributes\n\nReplaces the existing role attributes for the team with new role attributes.\n\n##### Parameters\n\n- `value`: A map of role attribute keys to lists of role attribute values\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceRoleAttributes",\n    "value": {\n      "testAttribute": [ "someNewValue", "someOtherNewValue" ],\n      "projectRoleAttribute": [ "project1", "project2"]\n    }\n  }]\n}\n```\n\n#### updateDescription\n\nUpdates the description of the team.\n\n##### Parameters\n\n- `value`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateDescription",\n    "value": "Updated team description"\n  }]\n}\n```\n\n#### updateName\n\nUpdates the name of the team.\n\n##### Parameters\n\n- `value`: The new name.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateName",\n    "value": "Updated team name"\n  }]\n}\n```\n\n#### updateRoleAttribute\n\nUpdates a role attribute on the team. Any existing values for the given key will be replaced with the new values. Team members will have these role attribute values scoped for all custom roles granted to them.\n\n##### Parameters\n\n- `key`: The role attribute key to update.\n- `values`: List of role attribute values for that key.\n\nHere\'s an example:\n```json\n{\n  "instructions": [\n    {\n      "kind": "updateRoleAttribute",\n      "key": "testAttribute",\n      "values": ["someNewValue", "someOtherNewValue"]\n    }\n  ]\n}\n```\n\n</details>\n\n### Expanding the teams response\nLaunchDarkly supports four fields for expanding the "Update team" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `members` includes the total count of members that belong to the team.\n* `roles` includes a paginated list of the custom roles that you have assigned to the team.\n* `projects` includes a paginated list of the projects that the team has any write access to.\n* `maintainers` includes a paginated list of the maintainers that you have assigned to the team.\n\nFor example, `expand=members,roles` includes the `members` and `roles` fields in the response.\n',
      operationId: 'patchTeam',
    },
  })
  .get('/api/v2/teams/:teamKey/maintainers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTeamMaintainersParams,
    query: ApiModel.getTeamMaintainersQuery,
    response: {
      200: 'TeamMaintainers',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get team maintainers',
      description:
        'Fetch the maintainers that have been assigned to the team. To learn more, read [Managing team maintainers](https://launchdarkly.com/docs/home/account/team-maintainers).',
      operationId: 'getTeamMaintainers',
    },
  })
  .post('/api/v2/teams/:teamKey/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postTeamMembersParams,
    body: ApiModel.postTeamMembersBody,
    response: {
      201: 'TeamImportsRep',
      207: 'TeamImportsRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Add multiple members to team',
      description:
        'Add multiple members to an existing team by uploading a CSV file of member email addresses. Your CSV file must include email addresses in the first column. You can include data in additional columns, but LaunchDarkly ignores all data outside the first column. Headers are optional. To learn more, read [Manage team members](https://launchdarkly.com/docs/home/account/manage-teams#manage-team-members).\n\n**Members are only added on a `201` response.** A `207` indicates the CSV file contains a combination of valid and invalid entries. A `207` results in no members being added to the team.\n\nOn a `207` response, if an entry contains bad input, the `message` field contains the row number as well as the reason for the error. The `message` field is omitted if the entry is valid.\n\nExample `207` response:\n```json\n{\n  "items": [\n    {\n      "status": "success",\n      "value": "new-team-member@acme.com"\n    },\n    {\n      "message": "Line 2: empty row",\n      "status": "error",\n      "value": ""\n    },\n    {\n      "message": "Line 3: email already exists in the specified team",\n      "status": "error",\n      "value": "existing-team-member@acme.com"\n    },\n    {\n      "message": "Line 4: invalid email formatting",\n      "status": "error",\n      "value": "invalid email format"\n    }\n  ]\n}\n```\n\nMessage | Resolution\n--- | ---\nEmpty row | This line is blank. Add an email address and try again.\nDuplicate entry | This email address appears in the file twice. Remove the email from the file and try again.\nEmail already exists in the specified team | This member is already on your team. Remove the email from the file and try again.\nInvalid formatting | This email address is not formatted correctly. Fix the formatting and try again.\nEmail does not belong to a LaunchDarkly member | The email address doesn\'t belong to a LaunchDarkly account member. Invite them to LaunchDarkly, then re-add them to the team.\n\nOn a `400` response, the `message` field may contain errors specific to this endpoint.\n\nExample `400` response:\n```json\n{\n  "code": "invalid_request",\n  "message": "Unable to process file"\n}\n```\n\nMessage | Resolution\n--- | ---\nUnable to process file | LaunchDarkly could not process the file for an unspecified reason. Review your file for errors and try again.\nFile exceeds 25mb | Break up your file into multiple files of less than 25mbs each.\nAll emails have invalid formatting | None of the email addresses in the file are in the correct format. Fix the formatting and try again.\nAll emails belong to existing team members | All listed members are already on this team. Populate the file with member emails that do not belong to the team and try again.\nFile is empty | The CSV file does not contain any email addresses. Populate the file and try again.\nNo emails belong to members of your LaunchDarkly organization | None of the email addresses belong to members of your LaunchDarkly account. Invite these members to LaunchDarkly, then re-add them to the team.\n',
      operationId: 'postTeamMembers',
    },
  })
  .get('/api/v2/teams/:teamKey/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTeamRolesParams,
    query: ApiModel.getTeamRolesQuery,
    response: {
      200: 'TeamCustomRoles',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      405: 'MethodNotAllowedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get team custom roles',
      description:
        'Fetch the custom roles that have been assigned to the team. To learn more, read [Managing team permissions](https://launchdarkly.com/docs/home/account/team-permissions).',
      operationId: 'getTeamRoles',
    },
  })
  .get('/api/v2/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getWorkflowTemplatesQuery,
    response: {
      200: 'WorkflowTemplatesListingOutputRep',
      401: 'UnauthorizedErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Workflow templates'],
      summary: 'Get workflow templates',
      description:
        'Get workflow templates belonging to an account, or can optionally return templates_endpoints.workflowTemplateSummariesListingOutputRep when summary query param is true',
      operationId: 'getWorkflowTemplates',
    },
  })
  .post('/api/v2/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWorkflowTemplateInput',
    response: {
      201: 'WorkflowTemplateOutput',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Workflow templates'],
      summary: 'Create workflow template',
      description:
        '> ### Workflows are in maintenance mode\n>\n> The workflows feature is in maintenance mode, and is planned for future deprecation at a date not yet specified. We will work with existing customers using workflows to migrate to a replacement solution when deprecation occurs.\n\nCreate a template for a feature flag workflow.\n',
      operationId: 'createWorkflowTemplate',
    },
  })
  .delete('/api/v2/templates/:templateKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteWorkflowTemplateParams,
    response: {
      204: t.Void(),
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Workflow templates'],
      summary: 'Delete workflow template',
      description: 'Delete a workflow template',
      operationId: 'deleteWorkflowTemplate',
    },
  })
  .get('/api/v2/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTokensQuery,
    response: {
      200: 'Tokens',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Access tokens'],
      summary: 'List access tokens',
      description: 'Fetch a list of all access tokens.',
      operationId: 'getTokens',
    },
  })
  .post('/api/v2/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessTokenPost',
    response: {
      201: 'Token',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Access tokens'],
      summary: 'Create access token',
      description: 'Create a new access token.',
      operationId: 'postToken',
    },
  })
  .get('/api/v2/tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTokenParams,
    response: {
      200: 'Token',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Access tokens'],
      summary: 'Get access token',
      description: 'Get a single access token by ID.',
      operationId: 'getToken',
    },
  })
  .delete('/api/v2/tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTokenParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Access tokens'],
      summary: 'Delete access token',
      description: 'Delete an access token by ID.',
      operationId: 'deleteToken',
    },
  })
  .patch('/api/v2/tokens/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchTokenParams,
    body: 'JSONPatch',
    response: {
      200: 'Token',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      422: 'PatchFailedErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Access tokens'],
      summary: 'Patch access token',
      description:
        "Update an access token's settings. Updating an access token uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).",
      operationId: 'patchToken',
    },
  })
  .post('/api/v2/tokens/:id/reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetTokenParams,
    query: ApiModel.resetTokenQuery,
    response: {
      200: 'Token',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Access tokens'],
      summary: 'Reset access token (legacy)',
      description:
        "Reset an access token's secret key with an optional expiry time for the old key. Use of this legacy handler is discouraged. Patch the `expiry` field on the token directly instead.",
      operationId: 'resetToken',
    },
  })
  .get('/api/v2/usage/ai-runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAIRunsUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get AI runs usage',
      description:
        'Get a time series array showing the number of AI runs recorded for your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getAIRunsUsage',
    },
  })
  .get('/api/v2/usage/clientside-contexts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getContextsClientsideUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get contexts clientside usage',
      description:
        'Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints. The counts reflect data reported by client-side SDKs.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getContextsClientsideUsage',
    },
  })
  .get('/api/v2/usage/clientside-mau', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMAUClientsideUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get MAU clientside usage',
      description:
        'Get a time series of the number of context key usages observed by LaunchDarkly in your account, for the primary context kind only. The counts reflect data reported from client-side SDKs.<br/><br/>For past months, the primary context kind is fixed and reflects the last known primary kind for that month. For the current month, it may vary as new primary context kinds are observed.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getMAUClientsideUsage',
    },
  })
  .get('/api/v2/usage/data-export-events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getDataExportEventsUsageQuery,
    response: {
      200: 'DataExportSeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      409: 'DataExportProjectIdentityIncompleteErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get data export events usage',
      description:
        "Get a time series array showing the number of data export events from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days. `groupBy=projectId` resolves legacy rows through the account's current environment-to-project mapping and returns `409` instead of a partial series when any successful row remains unattributed. Plain project filtering keeps its current-environment compatibility behavior.",
      operationId: 'getDataExportEventsUsage',
    },
  })
  .get(
    '/api/v2/usage/evaluations/:projectKey/:environmentKey/:featureFlagKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getEvaluationsUsageParams,
      query: ApiModel.getEvaluationsUsageQuery,
      response: {
        200: 'SeriesListRep',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Account usage (beta)'],
        summary: 'Get evaluations usage',
        description:
          'Get time-series arrays of the number of times a flag is evaluated, broken down by the variation that resulted from that evaluation. The granularity of the returned data depends on the length of the requested time range: ranges shorter than two hours return minutely data, ranges shorter than two days return hourly data, and ranges of two days or longer return daily data. Minutely data is retained for 70 days; a range shorter than two hours that starts before then is returned at hourly granularity instead, with the start of the range widened to the containing hour. Ranges that predate available data return an empty series list. If a flag has served many distinct variation values in the requested range, the least recently seen values may be aggregated into a single additional series labeled "Other Variations".',
        operationId: 'getEvaluationsUsage',
      },
    },
  )
  .get('/api/v2/usage/events/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEventsUsageParams,
    query: ApiModel.getEventsUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get events usage',
      description:
        'Get time-series arrays of the number of times a flag is evaluated, broken down by the variation that resulted from that evaluation. The granularity of the data depends on the age of the data requested. If the requested range is within the past two hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.',
      operationId: 'getEventsUsage',
    },
  })
  .get('/api/v2/usage/experimentation-events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getExperimentationEventsUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get experimentation events usage',
      description:
        'Get a time series array showing the number of experimentation events from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getExperimentationEventsUsage',
    },
  })
  .get('/api/v2/usage/experimentation-keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getExperimentationKeysUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get experimentation keys usage',
      description:
        'Get a time series array showing the number of experimentation keys from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getExperimentationKeysUsage',
    },
  })
  .get('/api/v2/usage/mau', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMauUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get MAU usage',
      description:
        'Get a time-series array of the number of monthly active users (MAU) seen by LaunchDarkly from your account. The granularity is always daily.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).',
      operationId: 'getMauUsage',
    },
  })
  .get('/api/v2/usage/mau/bycategory', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMauUsageByCategoryQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get MAU usage by category',
      description:
        'Get time-series arrays of the number of monthly active users (MAU) seen by LaunchDarkly from your account, broken down by the category of users. The category is either `browser`, `mobile`, or `backend`.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).',
      operationId: 'getMauUsageByCategory',
    },
  })
  .get('/api/v2/usage/mau/sdks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMauSdksByTypeQuery,
    response: {
      200: 'SdkListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get MAU SDKs by type',
      description:
        'Get a list of SDKs. These are all of the SDKs that have connected to LaunchDarkly by monthly active users (MAU) in the requested time period.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).',
      operationId: 'getMauSdksByType',
    },
  })
  .get('/api/v2/usage/observability/errors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getObservabilityErrorsUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get observability errors usage',
      description:
        'Get time-series arrays of the number of observability errors. Supports `daily` and `monthly` granularity.',
      operationId: 'getObservabilityErrorsUsage',
    },
  })
  .get('/api/v2/usage/observability/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getObservabilityLogsUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get observability logs usage',
      description:
        'Get time-series arrays of the number of observability logs. Supports `daily` and `monthly` granularity.',
      operationId: 'getObservabilityLogsUsage',
    },
  })
  .get('/api/v2/usage/observability/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getObservabilityMetricsUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get observability metrics usage',
      description:
        'Get time-series arrays of the number of observability metrics. Supports `hourly`, `daily`, and `monthly` granularity.',
      operationId: 'getObservabilityMetricsUsage',
    },
  })
  .get('/api/v2/usage/observability/sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getObservabilitySessionsUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get observability sessions usage',
      description:
        'Get time-series arrays of the number of observability sessions. Supports `daily` and `monthly` granularity.',
      operationId: 'getObservabilitySessionsUsage',
    },
  })
  .get('/api/v2/usage/observability/traces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getObservabilityTracesUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get observability traces usage',
      description:
        'Get time-series arrays of the number of observability traces. Supports `daily` and `monthly` granularity.',
      operationId: 'getObservabilityTracesUsage',
    },
  })
  .get('/api/v2/usage/sdk-versions/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSdkAllVersionsQuery,
    response: {
      200: ApiModel.getSdkAllVersionsResponse200,
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get usage details for all SDK versions',
      description:
        'Get detailed SDK version usage data for all versions observed in the last 24 hours in your account. Unlike the `/details` endpoint which returns only the max version per SDK, this endpoint returns all SDK versions for the specified filters. This data is refreshed hourly.<br/><br/>All query parameters are optional, allowing you to filter results as broadly or narrowly as needed.',
      operationId: 'getSdkAllVersions',
    },
  })
  .get('/api/v2/usage/sdk-versions/details', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getSdkVersionsDetailsResponse200,
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get SDK versions usage details',
      description:
        'Get detailed SDK version usage data for your account, including version information, EOL status, and relay proxy metadata. Refreshed hourly, returns the max version for each SDK observed in the last 24 hours, including those without EOL metadata available.<br/><br/>This endpoint provides comprehensive information about SDK versions in use across your projects and environments.',
      operationId: 'getSdkVersionsDetails',
    },
  })
  .get('/api/v2/usage/serverside-contexts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getContextsServersideUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get contexts serverside usage',
      description:
        'Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints. The counts reflect data reported by server-side SDKs.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getContextsServersideUsage',
    },
  })
  .get('/api/v2/usage/service-connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getServiceConnectionsUsageQuery,
    response: {
      200: 'SeriesListRepFloat',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get service connections usage',
      description:
        'Get a time series array showing the number of service connection minutes from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getServiceConnectionsUsage',
    },
  })
  .get('/api/v2/usage/streams/:source', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStreamUsageParams,
    query: ApiModel.getStreamUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get stream usage',
      description:
        'Get a time-series array of the number of streaming connections to LaunchDarkly in each time period. The granularity of the data depends on the age of the data requested. If the requested range is within the past two hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.',
      operationId: 'getStreamUsage',
    },
  })
  .get('/api/v2/usage/streams/:source/bysdkversion', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStreamUsageBySdkVersionParams,
    query: ApiModel.getStreamUsageBySdkVersionQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get stream usage by SDK version',
      description:
        'Get multiple series of the number of streaming connections to LaunchDarkly in each time period, separated by SDK type and version. Information about each series is in the metadata array. The granularity of the data depends on the age of the data requested. If the requested range is within the past 2 hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.',
      operationId: 'getStreamUsageBySdkVersion',
    },
  })
  .get('/api/v2/usage/streams/:source/sdkversions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStreamUsageSdkversionParams,
    response: {
      200: 'SdkVersionListRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get stream usage SDK versions',
      description:
        'Get a list of SDK version objects, which contain an SDK name and version. These are all of the SDKs that have connected to LaunchDarkly from your account in the past 60 days.',
      operationId: 'getStreamUsageSdkversion',
    },
  })
  .get('/api/v2/usage/total-contexts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getContextsTotalUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get contexts total usage',
      description:
        'Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getContextsTotalUsage',
    },
  })
  .get('/api/v2/usage/total-mau', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMAUTotalUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get MAU total usage',
      description:
        'Get a time series of the number of context key usages observed by LaunchDarkly in your account, for the primary context kind only.<br/><br/>For past months, this reflects the context kind that was most recently marked as primary for that month. For the current month, the context kind may vary as new primary kinds are observed.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getMAUTotalUsage',
    },
  })
  .get('/api/v2/usage/vega-ai', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVegaAIUsageQuery,
    response: {
      200: 'SeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get Vega AI usage',
      description:
        'Get time-series arrays of the number of Vega AI usage. Supports `daily` and `monthly` granularity.',
      operationId: 'getVegaAIUsage',
    },
  })
  .get('/api/v2/usage/warehouse-export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getWarehouseExportUsageQuery,
    response: {
      200: 'DataExportSeriesListRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
      503: 'StatusServiceUnavailable',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Get warehouse Data Export usage',
      description:
        'Get a time series array showing the number of rows exported to your warehouse Data Export destinations. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
      operationId: 'getWarehouseExportUsage',
    },
  })
  .get('/api/v2/user-search/:projectKey/:environmentKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSearchUsersParams,
    query: ApiModel.getSearchUsersQuery,
    response: {
      200: 'Users',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Users'],
      summary: 'Find users',
      description:
        '> ### Use contexts instead\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Search for contexts](https://launchdarkly.com/docs/api/contexts/search-contexts) instead of this endpoint.\n\nSearch users in LaunchDarkly based on their last active date, a user attribute filter set, or a search query.\n\nAn example user attribute filter set is `filter=firstName:Anna,activeTrial:false`. This matches users that have the user attribute `firstName` set to `Anna`, that also have the attribute `activeTrial` set to `false`.\n\nTo paginate through results, follow the `next` link in the `_links` object. To learn more, read [Representations](https://launchdarkly.com/docs/api#representations).\n',
      operationId: 'getSearchUsers',
    },
  })
  .get('/api/v2/users/:projectKey/:environmentKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUsersParams,
    query: ApiModel.getUsersQuery,
    response: {
      200: 'UsersRep',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Users'],
      summary: 'List users',
      description:
        '> ### Use contexts instead\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Search for contexts](https://launchdarkly.com/docs/api/contexts/search-contexts) instead of this endpoint.\n\nList all users in the environment. Includes the total count of users. This is useful for exporting all users in the system for further analysis.\n\nEach page displays users up to a set `limit`. The default is 20. To page through, follow the `next` link in the `_links` object. To learn more, read [Representations](https://launchdarkly.com/docs/api#representations).\n',
      operationId: 'getUsers',
    },
  })
  .get('/api/v2/users/:projectKey/:environmentKey/:userKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserParams,
    response: {
      200: 'UserRecord',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get user',
      description:
        '> ### Use contexts instead\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get contexts](https://launchdarkly.com/docs/api/contexts/get-contexts) instead of this endpoint.\n\nGet a user by key. The `user` object contains all attributes sent in `variation` calls for that key.\n',
      operationId: 'getUser',
    },
  })
  .get('/api/v2/users/:projectKey/:environmentKey/:userKey/flags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserFlagSettingsParams,
    response: {
      200: 'UserFlagSettings',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['User settings'],
      summary: 'List flag settings for user',
      description:
        "Get the current flag settings for a given user. <br /><br />The `_value` is the flag variation that the user receives. The `setting` indicates whether you've explicitly targeted a user to receive a particular variation. For example, if you have turned off a feature flag for a user, this setting will be `false`. The example response indicates that the user `Abbie_Braun` has the `sort.order` flag enabled and the `alternate.page` flag disabled, and that the user has not been explicitly targeted to receive a particular variation.",
      operationId: 'getUserFlagSettings',
    },
  })
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getUserFlagSettingParams,
      response: {
        200: 'UserFlagSetting',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['User settings'],
        summary: 'Get flag setting for user',
        description:
          "Get a single flag setting for a user by flag key. <br /><br />The `_value` is the flag variation that the user receives. The `setting` indicates whether you've explicitly targeted a user to receive a particular variation. For example, if you have turned off a feature flag for a user, this setting will be `false`. The example response indicates that the user `Abbie_Braun` has the `sort.order` flag enabled.",
        operationId: 'getUserFlagSetting',
      },
    },
  )
  .put(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.putFlagSettingParams,
      body: 'ValuePut',
      response: {
        204: t.Void(),
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['User settings'],
        summary: 'Update flag settings for user',
        description:
          "Enable or disable a feature flag for a user based on their key.\n\nOmitting the `setting` attribute from the request body, or including a `setting` of `null`, erases the current setting for a user.\n\nIf you previously patched the flag, and the patch included the user's data, LaunchDarkly continues to use that data. If LaunchDarkly has never encountered the user's key before, it calculates the flag values based on the user key alone.\n",
        operationId: 'putFlagSetting',
      },
    },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/expiring-user-targets/:environmentKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getExpiringFlagsForUserParams,
      response: {
        200: 'ExpiringUserTargetGetResponse',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['User settings'],
        summary: 'Get expiring dates on flags for user',
        description: 'Get a list of flags for which the given user is scheduled for removal.',
        operationId: 'getExpiringFlagsForUser',
      },
    },
  )
  .patch(
    '/api/v2/users/:projectKey/:environmentKey/expiring-user-targets/:environmentKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchExpiringFlagsForUserParams,
      body: 'PatchUsersRequest',
      response: {
        200: 'ExpiringUserTargetPatchResponse',
        400: 'InvalidRequestErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['User settings'],
        summary: 'Update expiring user target for flags',
        description:
          "Schedule the specified user for removal from individual targeting on one or more flags. The user must already be individually targeted for each flag.\n\nYou can add, update, or remove a scheduled removal date. You can only schedule a user for removal on a single variation per flag.\n\nUpdating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring user targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>\n\n#### addExpireUserTargetDate\n\nAdds a date and time that LaunchDarkly will remove the user from the flag's individual targeting.\n\n##### Parameters\n\n* `flagKey`: The flag key\n* `variationId`: ID of a variation on the flag\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag.\n\n#### updateExpireUserTargetDate\n\nUpdates the date and time that LaunchDarkly will remove the user from the flag's individual targeting.\n\n##### Parameters\n\n* `flagKey`: The flag key\n* `variationId`: ID of a variation on the flag\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag.\n* `version`: The version of the expiring user target to update. If included, update will fail if version doesn't match current version of the expiring user target.\n\n#### removeExpireUserTargetDate\n\nRemoves the scheduled removal of the user from the flag's individual targeting. The user will remain part of the flag's individual targeting until explicitly removed, or until another removal is scheduled.\n\n##### Parameters\n\n* `flagKey`: The flag key\n* `variationId`: ID of a variation on the flag\n\n</details>\n",
        operationId: 'patchExpiringFlagsForUser',
      },
    },
  )
  .get('/api/v2/versions', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'VersionsRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Other'],
      summary: 'Get version information',
      description:
        'Get the latest API version, the list of valid API versions in ascending order, and the version being used for this request. These are all in the external, date-based format.',
      operationId: 'getVersions',
    },
  })
  .get('/api/v2/webhooks', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Webhooks',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description: 'Fetch a list of all webhooks.',
      operationId: 'getAllWebhooks',
    },
  })
  .post('/api/v2/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookPost',
    response: {
      200: 'Webhook',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Creates a webhook',
      description: 'Create a new webhook.',
      operationId: 'postWebhook',
    },
  })
  .get('/api/v2/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getWebhookParams,
    response: {
      200: 'Webhook',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get webhook',
      description: 'Get a single webhook by ID.',
      operationId: 'getWebhook',
    },
  })
  .delete('/api/v2/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteWebhookParams,
    response: {
      204: t.Void(),
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete webhook',
      description: 'Delete a webhook by ID.',
      operationId: 'deleteWebhook',
    },
  })
  .patch('/api/v2/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchWebhookParams,
    body: 'JSONPatch',
    response: {
      200: 'Webhook',
      400: 'InvalidRequestErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update webhook',
      description:
        "Update a webhook's settings. Updating webhook settings uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).",
      operationId: 'patchWebhook',
    },
  })
  .get('/api/v2/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTagsQuery,
    response: {
      200: 'TagsCollection',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tags'],
      summary: 'List tags',
      description: 'Get a list of tags.',
      operationId: 'getTags',
    },
  })
  .get('/api/v2/usage/data-export-events/projects/ranking', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getDataExportProjectRankingQuery,
    response: {
      200: 'DataExportProjectRankingRep',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      409: 'DataExportProjectIdentityIncompleteError',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Account usage (beta)'],
      summary: 'Rank Streaming usage by project',
      description:
        "Rank projects with usage in the requested range by successful Streaming transfers. Legacy rows are attributed through the account's complete current environment-to-project mapping. If any successful row remains unattributed after resolution, the operation returns `409` instead of a partial ranking. The result limit does not cap the account-wide project universe or environment mapping. This source-specific operation does not provide Combined or Warehouse ranking.",
      operationId: 'getDataExportProjectRanking',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-configs/:configKey/targeting', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAIConfigTargetingParams,
    response: { 200: 'AIConfigTargeting', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: "Show an agent config's targeting",
      description: "Retrieves a specific agent config's targeting by its key",
      operationId: 'getAIConfigTargeting',
    },
  })
  .patch('/api/v2/projects/:projectKey/ai-configs/:configKey/targeting', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchAIConfigTargetingParams,
    body: 'AIConfigTargetingPatch',
    response: { 200: 'AIConfigTargeting', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Update agent config targeting',
      description:
        'Perform a partial update to an agent config\'s targeting. The request body must be a valid semantic patch.\n\n### Using semantic patches on an agent config\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nThe body of a semantic patch request for updating an agent config\'s targeting takes the following properties:\n\n* `comment` (string): (Optional) A description of the update.\n* `environmentKey` (string): The key of the LaunchDarkly environment.\n* `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object. The body of a single semantic patch can contain many different instructions.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating agent configs.\n\n<details>\n<summary>Click to expand instructions for <strong>working with targeting and variations</strong> for agent configs</summary>\n\n#### addClauses\n\nAdds the given clauses to the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the agent config.\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [{\n    "kind": "addClauses",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauses": [{\n      "contextKind": "user",\n      "attribute": "country",\n      "op": "in",\n      "negate": false,\n      "values": ["USA", "Canada"]\n    }]\n  }]\n}\n```\n\n#### addRule\n\nAdds a new targeting rule to the agent config. The rule may contain `clauses` and serve the variation that `variationId` indicates, or serve a percentage rollout that `rolloutWeights`, `rolloutBucketBy`, and `rolloutContextKind` indicate.\n\nIf you set `beforeRuleId`, this adds the new rule before the indicated rule. Otherwise, adds the new rule to the end of the list.\n\n##### Parameters\n\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n- `beforeRuleId`: (Optional) ID of a rule.\n- Either\n- `variationId`: ID of a variation.\n\nor\n\n- `rolloutWeights`: (Optional) Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example that uses a `variationId`:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "addRule",\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n  "clauses": [{\n    "contextKind": "organization",\n    "attribute": "located_in",\n    "op": "in",\n    "negate": false,\n    "values": ["Sweden", "Norway"]\n  }]\n}]\n}\n```\n\nHere\'s an example that uses a percentage rollout:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "addRule",\n  "clauses": [{\n    "contextKind": "organization",\n    "attribute": "located_in",\n    "op": "in",\n    "negate": false,\n    "values": ["Sweden", "Norway"]\n  }],\n  "rolloutContextKind": "organization",\n  "rolloutWeights": {\n    "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation\n    "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation\n  }\n}]\n}\n```\n\n#### addTargets\n\nAdds context keys to the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Returns an error if this causes the agent config to target the same context key in multiple variations.\n\n##### Parameters\n\n- `values`: List of context keys.\n- `contextKind`: (Optional) Context kind to target, defaults to `user`\n- `variationId`: ID of a variation.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "addTargets",\n  "values": ["context-key-123abc", "context-key-456def"],\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n}]\n}\n```\n\n#### addValuesToClause\n\nAdds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the agent config.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "addValuesToClause",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n  "values": ["beta_testers"]\n}]\n}\n```\n\n#### clearTargets\n\nRemoves all individual targets from the variation that `variationId` specifies. This includes both user and non-user targets.\n\n##### Parameters\n\n- `variationId`: ID of a variation.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "clearTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### removeClauses\n\nRemoves the clauses specified by `clauseIds` from the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n- `clauseIds`: Array of IDs of clauses in the rule.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "removeClauses",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"]\n}]\n}\n```\n\n#### removeRule\n\nRemoves the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "removeRule", "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29" } ]\n}\n```\n\n#### removeTargets\n\nRemoves context keys from the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Does nothing if the flag does not target the context keys.\n\n##### Parameters\n\n- `values`: List of context keys.\n- `contextKind`: (Optional) Context kind to target, defaults to `user`\n- `variationId`: ID of a variation.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "removeTargets",\n  "values": ["context-key-123abc", "context-key-456def"],\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n}]\n}\n```\n\n#### removeValuesFromClause\n\nRemoves `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "removeValuesFromClause",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n  "values": ["beta_testers"]\n}]\n}\n```\n\n#### reorderRules\n\nRearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules on the agent config.\n\n##### Parameters\n\n- `ruleIds`: Array of IDs of all rules.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "reorderRules",\n  "ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"]\n}]\n}\n```\n\n#### replaceRules\n\nRemoves all targeting rules for the agent config and replaces them with the list you provide.\n\n##### Parameters\n\n- `rules`: A list of rules.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [\n  {\n    "kind": "replaceRules",\n    "rules": [\n      {\n        "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n        "description": "My new rule",\n        "clauses": [\n          {\n            "contextKind": "user",\n            "attribute": "segmentMatch",\n            "op": "segmentMatch",\n            "values": ["test"]\n          }\n        ]\n      }\n    ]\n  }\n]\n}\n```\n\n#### replaceTargets\n\nRemoves all existing targeting and replaces it with the list of targets you provide.\n\n##### Parameters\n\n- `targets`: A list of context targeting. Each item in the list includes an optional `contextKind` that defaults to `user`, a required `variationId`, and a required list of `values`.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [\n  {\n    "kind": "replaceTargets",\n    "targets": [\n      {\n        "contextKind": "user",\n        "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n        "values": ["user-key-123abc"]\n      },\n      {\n        "contextKind": "device",\n        "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",\n        "values": ["device-key-456def"]\n      }\n    ]\n  }\n]\n}\n```\n\n#### updateClause\n\nReplaces the clause indicated by `ruleId` and `clauseId` with `clause`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n- `clauseId`: ID of a clause in that rule.\n- `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateClause",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",\n  "clause": {\n    "contextKind": "user",\n    "attribute": "country",\n    "op": "in",\n    "negate": false,\n    "values": ["Mexico", "Canada"]\n  }\n}]\n}\n```\n\n#### updateDefaultVariation\n\nUpdates the default on or off variation of the agent config.\n\n##### Parameters\n\n- `onVariationValue`: (Optional) The value of the variation of the new on variation.\n- `offVariationValue`: (Optional) The value of the variation of the new off variation\n\nHere\'s an example:\n\n```json\n{\n"instructions": [ { "kind": "updateDefaultVariation", "OnVariationValue": true, "OffVariationValue": false } ]\n}\n```\n\n#### updateFallthroughVariationOrRollout\n\nUpdates the default or "fallthrough" rule for the agent config, which the agent config serves when a context matches none of the targeting rules. The rule can serve either the variation that `variationId` indicates, or a percentage rollout that `rolloutWeights` and `rolloutBucketBy` indicate.\n\n##### Parameters\n\n- `variationId`: ID of a variation.\n\nor\n\n- `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example that uses a `variationId`:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateFallthroughVariationOrRollout",\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n}]\n}\n```\n\nHere\'s an example that uses a percentage rollout:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateFallthroughVariationOrRollout",\n  "rolloutContextKind": "user",\n  "rolloutWeights": {\n    "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation\n    "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation\n  }\n}]\n}\n```\n\n#### updateOffVariation\n\nUpdates the default off variation to `variationId`. The agent config serves the default off variation when the agent config\'s targeting is **Off**.\n\n##### Parameters\n\n- `variationId`: ID of a variation.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "updateOffVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### updateRuleDescription\n\nUpdates the description of the targeting rule.\n\n##### Parameters\n\n- `description`: The new human-readable description for this rule.\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the agent config.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateRuleDescription",\n  "description": "New rule description",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n}]\n}\n```\n\n#### updateRuleTrackEvents\n\nUpdates whether or not LaunchDarkly tracks events for the agent config associated with this rule.\n\n##### Parameters\n\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the agent config.\n- `trackEvents`: Whether or not events are tracked.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateRuleTrackEvents",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "trackEvents": true\n}]\n}\n```\n\n#### updateRuleVariationOrRollout\n\nUpdates what `ruleId` serves when its clauses evaluate to true. The rule can serve either the variation that `variationId` indicates, or a percent rollout that `rolloutWeights` and `rolloutBucketBy` indicate.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n- `variationId`: ID of a variation.\n\nor\n\n- `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateRuleVariationOrRollout",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n}]\n}\n```\n\n#### updateTrackEvents\n\nUpdates whether or not LaunchDarkly tracks events for the agent config, for all rules.\n\n##### Parameters\n\n- `trackEvents`: Whether or not events are tracked.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "updateTrackEvents", "trackEvents": true } ]\n}\n```\n\n#### updateTrackEventsFallthrough\n\nUpdates whether or not LaunchDarkly tracks events for the agent config, for the default rule.\n\n##### Parameters\n\n- `trackEvents`: Whether or not events are tracked.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "updateTrackEventsFallthrough", "trackEvents": true } ]\n}\n```\n</details>\n',
      operationId: 'patchAIConfigTargeting',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-configs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAIConfigsParams,
    query: ApiModel.getAIConfigsQuery,
    response: { 200: 'AIConfigs', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'List agent configs',
      description: 'Get a list of all agent configs in the given project.',
      operationId: 'getAIConfigs',
    },
  })
  .post('/api/v2/projects/:projectKey/ai-configs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postAIConfigParams,
    body: 'AIConfigPost',
    response: { 201: 'AIConfig', 400: 'Error', 403: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Create new agent config',
      description: 'Create a new agent config within the given project.',
      operationId: 'postAIConfig',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-configs/:configKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAIConfigParams,
    response: { 200: 'AIConfig', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Get agent config',
      description: 'Retrieve a specific agent config by its key.',
      operationId: 'getAIConfig',
    },
  })
  .delete('/api/v2/projects/:projectKey/ai-configs/:configKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAIConfigParams,
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Delete agent config',
      description: 'Delete an existing agent config.',
      operationId: 'deleteAIConfig',
    },
  })
  .patch('/api/v2/projects/:projectKey/ai-configs/:configKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchAIConfigParams,
    body: 'AIConfigPatch',
    response: { 200: 'AIConfig', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Update agent config',
      description:
        'Edit an existing agent config.\n\nThe request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.\n\nHere\'s an example:\n  ```\n    {\n      "description": "Example updated description",\n      "tags": ["new-tag"]\n    }\n  ```\n',
      operationId: 'patchAIConfig',
    },
  })
  .post('/api/v2/projects/:projectKey/ai-configs/:configKey/variations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postAIConfigVariationParams,
    body: 'AIConfigVariationPost',
    response: { 201: 'AIConfigVariation', 400: 'Error', 403: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Create agent config variation',
      description:
        'Create a new variation for a given agent config.\n\nThe <code>model</code> in the request body requires a <code>modelName</code> and <code>parameters</code>, for example:\n\n```\n  "model": {\n    "modelName": "claude-3-opus-20240229",\n    "parameters": {\n      "max_tokens": 1024\n    }\n  }\n```\n',
      operationId: 'postAIConfigVariation',
    },
  })
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getAIConfigVariationParams,
      response: {
        200: 'AIConfigVariationsResponse',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'Get agent config variation',
        description:
          'Get an agent config variation by key. The response includes all variation versions for the given variation key.',
        operationId: 'getAIConfigVariation',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteAIConfigVariationParams,
      response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'Delete agent config variation',
        description:
          'Delete a specific variation of an agent config by config key and variation key.',
        operationId: 'deleteAIConfigVariation',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchAIConfigVariationParams,
      body: 'AIConfigVariationPatch',
      response: {
        200: 'AIConfigVariation',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'Update agent config variation',
        description:
          'Edit an existing variation of an agent config. This creates a new version of the variation.\n\nThe request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.\n\nIf the variation is in use in a project environment where approval settings require review for this agent config, this endpoint returns 403 and the change must be submitted through an approval request.\n\nHere\'s an example:\n```\n  {\n    "messages": [\n      {\n        "role": "system",\n        "content": "The new message"\n      }\n    ]\n  }\n```\n',
        operationId: 'patchAIConfigVariation',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/ai-configs/quick-stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAIConfigQuickStatsParams,
    query: ApiModel.getAIConfigQuickStatsQuery,
    response: { 200: 'QuickStats', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Get agent config quick stats',
      description: 'Retrieve aggregate quick stats for agent configs in a project.',
      operationId: 'getAIConfigQuickStats',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-configs/:configKey/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAIConfigMetricsParams,
    query: ApiModel.getAIConfigMetricsQuery,
    response: { 200: 'Metrics', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Get agent config metrics',
      description: 'Retrieve usage metrics for an agent config by config key.',
      operationId: 'getAIConfigMetrics',
    },
  })
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics-by-variation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getAIConfigMetricsByVariationParams,
      query: ApiModel.getAIConfigMetricsByVariationQuery,
      response: {
        200: 'MetricsByVariation',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'Get agent config metrics by variation',
        description:
          'Retrieve usage metrics for an agent config by config key, with results split by variation.',
        operationId: 'getAIConfigMetricsByVariation',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postRestrictedModelsParams,
      body: 'RestrictedModelsRequest',
      response: {
        200: 'RestrictedModelsResponse',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'Add AI models to the restricted list',
        description:
          'Add AI models, by key, to the restricted list. Keys are included in the response from the [List AI model configs](https://launchdarkly.com/docs/api/agent-control/list-model-configs) endpoint.',
        operationId: 'postRestrictedModels',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteRestrictedModelsParams,
      body: 'RestrictedModelsRequest',
      response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'Remove AI models from the restricted list',
        description: 'Remove AI models, by key, from the restricted list.',
        operationId: 'deleteRestrictedModels',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/ai-configs/model-configs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listModelConfigsParams,
    query: ApiModel.listModelConfigsQuery,
    response: {
      200: ApiModel.listModelConfigsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['AgentControl'],
      summary: 'List AI model configs',
      description: 'Get all AI model configs for a project.',
      operationId: 'listModelConfigs',
    },
  })
  .post('/api/v2/projects/:projectKey/ai-configs/model-configs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postModelConfigParams,
    body: 'ModelConfigPost',
    response: { 200: 'ModelConfig', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Create an AI model config',
      description:
        'Create an AI model config. You can use this in any variation for any config in your project.',
      operationId: 'postModelConfig',
    },
  })
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getModelConfigParams,
      query: ApiModel.getModelConfigQuery,
      response: { 200: 'ModelConfig', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'Get AI model config',
        description:
          'Get an AI model config by key. Specify a version to retrieve a historical custom model config version. Global model configs accept version 0 or 1 and return their current representation.',
        operationId: 'getModelConfig',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteModelConfigParams,
      response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'Delete an AI model config',
        description: 'Delete an AI model config.',
        operationId: 'deleteModelConfig',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchModelConfigParams,
      body: 'ModelConfigPatch',
      response: { 200: 'ModelConfig', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'Update an AI model config',
        description: 'Update an AI model config.',
        operationId: 'patchModelConfig',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey/versions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listModelConfigVersionsParams,
      query: ApiModel.listModelConfigVersionsQuery,
      response: { 200: 'ModelConfigs', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'List AI model config versions',
        description:
          'Get a paginated list of all available versions of an AI model config, ordered from newest to oldest. Global model configs return their single current representation.',
        operationId: 'listModelConfigVersions',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/ai-tools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAIToolsParams,
    query: ApiModel.listAIToolsQuery,
    response: { 200: 'AITools', 400: 'Error', 403: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'List AI tools',
      description: 'Get a list of all AI tools in the given project.',
      operationId: 'listAITools',
    },
  })
  .post('/api/v2/projects/:projectKey/ai-tools', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postAIToolParams,
    body: 'AIToolPost',
    response: { 201: 'AITool', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Create an AI tool',
      description: 'Create an AI tool',
      operationId: 'postAITool',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-tools/:toolKey/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAIToolVersionsParams,
    query: ApiModel.listAIToolVersionsQuery,
    response: { 200: 'AITools', 400: 'Error', 403: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'List AI tool versions',
      description: 'Get a list of all versions of an AI tool in the given project.',
      operationId: 'listAIToolVersions',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-tools/:toolKey/references', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAIToolReferencesParams,
    query: ApiModel.listAIToolReferencesQuery,
    response: { 200: 'ToolReferences', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'List AI tool references',
      description:
        'Get all AgentControl config variations that currently reference this tool, and every agent skill version that pins it. The same `limit` and `offset` apply to `items` and to `skills`, and each list is paged on its own. The pagination links follow whichever list has more entries, so keep requesting `next` until both lists are complete, or use `totalCount` and `skillsTotalCount`.',
      operationId: 'listAIToolReferences',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-tools/:toolKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAIToolParams,
    response: { 200: 'AITool', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Get AI tool',
      description: 'Retrieve a specific AI tool by its key.',
      operationId: 'getAITool',
    },
  })
  .delete('/api/v2/projects/:projectKey/ai-tools/:toolKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAIToolParams,
    response: {
      204: t.Void(),
      400: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['AgentControl'],
      summary: 'Delete AI tool',
      description: 'Delete an existing AI tool.',
      operationId: 'deleteAITool',
    },
  })
  .patch('/api/v2/projects/:projectKey/ai-tools/:toolKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchAIToolParams,
    body: 'AIToolPatch',
    response: { 200: 'AITool', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Update AI tool',
      description: 'Edit an existing AI tool.',
      operationId: 'patchAITool',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-configs/prompt-snippets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listPromptSnippetsParams,
    query: ApiModel.listPromptSnippetsQuery,
    response: { 200: 'PromptSnippets', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'List prompt snippets',
      description: 'Get a list of all prompt snippets in the given project.',
      operationId: 'listPromptSnippets',
    },
  })
  .post('/api/v2/projects/:projectKey/ai-configs/prompt-snippets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postPromptSnippetParams,
    body: 'PromptSnippetPost',
    response: {
      201: 'PromptSnippet',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['AgentControl'],
      summary: 'Create a prompt snippet',
      description: 'Create a new prompt snippet within the given project.',
      operationId: 'postPromptSnippet',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPromptSnippetParams,
    response: { 200: 'PromptSnippet', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Get a prompt snippet',
      description: 'Retrieve a specific prompt snippet by its key.',
      operationId: 'getPromptSnippet',
    },
  })
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deletePromptSnippetParams,
      response: { 204: t.Void(), 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'Delete a prompt snippet',
        description: 'Delete an existing prompt snippet.',
        operationId: 'deletePromptSnippet',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchPromptSnippetParams,
      body: 'PromptSnippetPatch',
      response: {
        200: 'PromptSnippet',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'Update a prompt snippet',
        description: 'Update an existing prompt snippet. Creates a new version of the snippet.',
        operationId: 'patchPromptSnippet',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/references',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listPromptSnippetReferencesParams,
      query: ApiModel.listPromptSnippetReferencesQuery,
      response: { 200: 'SnippetReferences', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'List prompt snippet references',
        description: 'Get all config variations that currently reference this prompt snippet.',
        operationId: 'listPromptSnippetReferences',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/versions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listPromptSnippetVersionsParams,
      query: ApiModel.listPromptSnippetVersionsQuery,
      response: { 200: 'PromptSnippets', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'List prompt snippet versions',
        description:
          'Get all versions of a prompt snippet in the given project, ordered by version descending.',
        operationId: 'listPromptSnippetVersions',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/ai-configs/skills', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAgentSkillsParams,
    query: ApiModel.listAgentSkillsQuery,
    response: { 200: 'AgentSkills', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'List agent skills',
      description: 'Get a list of all agent skills in the given project.',
      operationId: 'listAgentSkills',
    },
  })
  .post('/api/v2/projects/:projectKey/ai-configs/skills', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postAgentSkillParams,
    body: 'AgentSkillPost',
    response: {
      201: 'AgentSkill',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['AgentControl'],
      summary: 'Create an agent skill',
      description: 'Create a new agent skill within the given project.',
      operationId: 'postAgentSkill',
    },
  })
  .get('/api/v2/projects/:projectKey/ai-configs/skills/:skillKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAgentSkillParams,
    response: { 200: 'AgentSkill', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Get an agent skill',
      description: 'Retrieve a specific agent skill by its key.',
      operationId: 'getAgentSkill',
    },
  })
  .delete('/api/v2/projects/:projectKey/ai-configs/skills/:skillKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAgentSkillParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error', 409: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Delete an agent skill',
      description: 'Delete an agent skill, including all of its versions.',
      operationId: 'deleteAgentSkill',
    },
  })
  .patch('/api/v2/projects/:projectKey/ai-configs/skills/:skillKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchAgentSkillParams,
    body: 'AgentSkillPatch',
    response: {
      200: 'AgentSkill',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['AgentControl'],
      summary: 'Update an agent skill',
      description: 'Update an existing agent skill. Creates a new version of the skill.',
      operationId: 'patchAgentSkill',
    },
  })
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/references',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listAgentSkillReferencesParams,
      query: ApiModel.listAgentSkillReferencesQuery,
      response: { 200: 'AgentSkillReferences', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'List agent skill references',
        description: 'Get all config variations that currently reference this agent skill.',
        operationId: 'listAgentSkillReferences',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/versions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listAgentSkillVersionsParams,
      query: ApiModel.listAgentSkillVersionsQuery,
      response: { 200: 'AgentSkills', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'List agent skill versions',
        description:
          'Get all versions of an agent skill in the given project, ordered by version descending.',
        operationId: 'listAgentSkillVersions',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/agent-graphs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAgentGraphsParams,
    query: ApiModel.listAgentGraphsQuery,
    headers: ApiModel.listAgentGraphsHeaders,
    response: { 200: 'AgentGraphs', 400: 'Error', 403: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'List agent graphs',
      description:
        'Get a list of all agent graphs in the given project. Returns metadata only, without edge data.',
      operationId: 'listAgentGraphs',
    },
  })
  .post('/api/v2/projects/:projectKey/agent-graphs', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postAgentGraphParams,
    headers: ApiModel.postAgentGraphHeaders,
    body: 'AgentGraphPost',
    response: { 201: 'AgentGraph', 400: 'Error', 403: 'Error', 413: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Create new agent graph',
      description: 'Create a new agent graph within the given project.',
      operationId: 'postAgentGraph',
    },
  })
  .get('/api/v2/projects/:projectKey/agent-graphs/:graphKey', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAgentGraphParams,
    headers: ApiModel.getAgentGraphHeaders,
    response: { 200: 'AgentGraph', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Get agent graph',
      description: 'Retrieve a specific agent graph by its key, including its edges.',
      operationId: 'getAgentGraph',
    },
  })
  .delete('/api/v2/projects/:projectKey/agent-graphs/:graphKey', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAgentGraphParams,
    headers: ApiModel.deleteAgentGraphHeaders,
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Delete agent graph',
      description: 'Delete an existing agent graph and all of its edges.',
      operationId: 'deleteAgentGraph',
    },
  })
  .patch('/api/v2/projects/:projectKey/agent-graphs/:graphKey', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchAgentGraphParams,
    headers: ApiModel.patchAgentGraphHeaders,
    body: 'AgentGraphPatch',
    response: { 200: 'AgentGraph', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Update agent graph',
      description:
        'Edit an existing agent graph.\n\nThe request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.\n\nIf the update includes `rootConfigKey` or `edges`, both must be present and will be treated as full replacements.\n',
      operationId: 'patchAgentGraph',
    },
  })
  .get('/api/v2/projects/:projectKey/agent-optimizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAgentOptimizationsParams,
    query: ApiModel.listAgentOptimizationsQuery,
    response: { 200: 'AgentOptimizations', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'List agent optimizations',
      description:
        'Get a list of all agent optimizations in the given project.\n\n### Filtering optimizations\n\nThe `filter` parameter supports the following fields and operators:\n\n- `query` with the `equals` operator: case-insensitive substring match on the optimization key, label, or AgentControl config key.\n- `aiConfigKey` with the `equals` operator: exact match on the key of the AgentControl config being optimized.\n\nSeparate multiple fields with a comma, for example `filter=aiConfigKey equals "my-agent",query equals "tone"`.\n',
      operationId: 'listAgentOptimizations',
    },
  })
  .post('/api/v2/projects/:projectKey/agent-optimizations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postAgentOptimizationParams,
    body: 'AgentOptimizationPost',
    response: { 201: 'AgentOptimization', 400: 'Error', 403: 'Error', 409: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Create agent optimization',
      description: 'Create a new agent optimization within the given project.',
      operationId: 'postAgentOptimization',
    },
  })
  .get('/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAgentOptimizationParams,
    response: { 200: 'AgentOptimization', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Get an agent optimization',
      description: 'Retrieve a specific agent optimization by its key.',
      operationId: 'getAgentOptimization',
    },
  })
  .delete('/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAgentOptimizationParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['AgentControl'],
      summary: 'Delete an agent optimization',
      description: 'Delete an existing agent optimization.',
      operationId: 'deleteAgentOptimization',
    },
  })
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchAgentOptimizationParams,
      body: 'AgentOptimizationPatch',
      response: {
        200: 'AgentOptimization',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'Update an agent optimization',
        description:
          'Update an existing agent optimization. Creates a new version of the optimization.',
        operationId: 'patchAgentOptimization',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listAgentOptimizationResultsParams,
      query: ApiModel.listAgentOptimizationResultsQuery,
      response: { 200: 'AgentOptimizationResults', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'List latest agent optimization result per run',
        description: 'Get the most recent result for each unique run of an agent optimization.',
        operationId: 'listAgentOptimizationResults',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postAgentOptimizationResultParams,
      body: 'AgentOptimizationResultPost',
      response: {
        201: 'AgentOptimizationResult',
        400: 'Error',
        403: 'Error',
        409: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'Create agent optimization result',
        description: 'Create a new result for an agent optimization run.',
        operationId: 'postAgentOptimizationResult',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/all-results',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listAllAgentOptimizationResultsParams,
      query: ApiModel.listAllAgentOptimizationResultsQuery,
      response: { 200: 'AgentOptimizationResults', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'List all agent optimization results across versions',
        description: 'Get all results across all versions of an agent optimization.',
        operationId: 'listAllAgentOptimizationResults',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listAgentOptimizationRunsParams,
      query: ApiModel.listAgentOptimizationRunsQuery,
      response: {
        200: 'AgentOptimizationRuns',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'List agent optimization runs',
        description:
          'Get one run summary per distinct run_id across all versions of an agent optimization config, ordered by created_at DESC.',
        operationId: 'listAgentOptimizationRuns',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteAgentOptimizationRunParams,
      headers: ApiModel.deleteAgentOptimizationRunHeaders,
      response: { 204: t.Void(), 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'Delete an agent optimization run',
        description:
          'Delete all results for a specific run of an agent optimization. Returns a 404 if the optimization does not exist or if the run has no results. A run whose results have already been deleted is indistinguishable from a run that never existed, so repeating this request also returns a 404.',
        operationId: 'deleteAgentOptimizationRun',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId/results',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listAgentOptimizationResultsByRunIdParams,
      response: { 200: 'AgentOptimizationResults', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['AgentControl'],
        summary: 'List agent optimization results for a run',
        description:
          'Get all results for a specific run of an agent optimization, sorted by iteration descending.',
        operationId: 'listAgentOptimizationResultsByRunId',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results/:resultId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchAgentOptimizationResultParams,
      body: 'AgentOptimizationResultPatch',
      response: {
        200: 'AgentOptimizationResult',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['AgentControl'],
        summary: 'Update an agent optimization result',
        description:
          'Update status, activity, and AI request metadata fields on an agent optimization result.',
        operationId: 'patchAgentOptimizationResult',
      },
    },
  )
  .get('/api/v2/announcements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAnnouncementsPublicQuery,
    response: {
      200: 'GetAnnouncementsPublic200Response',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Announcements'],
      summary: 'Get announcements',
      description: 'Get announcements',
      operationId: 'getAnnouncementsPublic',
    },
  })
  .post('/api/v2/announcements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnnouncementBody',
    response: {
      201: 'AnnouncementResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Announcements'],
      summary: 'Create an announcement',
      description: 'Create an announcement',
      operationId: 'createAnnouncementPublic',
    },
  })
  .delete('/api/v2/announcements/:announcementId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAnnouncementPublicParams,
    response: { 204: t.Void(), 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Announcements'],
      summary: 'Delete an announcement',
      description: 'Delete an announcement',
      operationId: 'deleteAnnouncementPublic',
    },
  })
  .patch('/api/v2/announcements/:announcementId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAnnouncementPublicParams,
    body: 'AnnouncementJSONPatch',
    response: {
      200: 'AnnouncementResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Announcements'],
      summary: 'Update an announcement',
      description: 'Update an announcement',
      operationId: 'updateAnnouncementPublic',
    },
  })
  .get(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApprovalRequestSettingsParams,
      query: ApiModel.getApprovalRequestSettingsQuery,
      headers: ApiModel.getApprovalRequestSettingsHeaders,
      response: {
        200: 'ApprovalRequestSettings',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Approvals (beta)'],
        summary: 'Get approval request settings',
        description:
          'Get the approval request settings for the given project, optionally filtered by environment and resource kind.',
        operationId: 'getApprovalRequestSettings',
      },
    },
  )
  .patch(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchApprovalRequestSettingsParams,
      headers: ApiModel.patchApprovalRequestSettingsHeaders,
      body: 'ApprovalRequestSettingsPatch',
      response: {
        200: 'ApprovalRequestSettings',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Approvals (beta)'],
        summary: 'Update approval request settings',
        description: 'Perform a partial update to approval request settings',
        operationId: 'patchApprovalRequestSettings',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/views', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getViewsParams,
    query: ApiModel.getViewsQuery,
    response: { 200: 'Views', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Views'],
      summary: 'List views',
      description: 'Get a list of all views in the given project.',
      operationId: 'getViews',
    },
  })
  .post('/api/v2/projects/:projectKey/views', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createViewParams,
    body: 'ViewPost',
    response: { 200: 'View', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Views'],
      summary: 'Create view',
      description: 'Create a new view in the given project.',
      operationId: 'createView',
    },
  })
  .get('/api/v2/projects/:projectKey/views/:viewKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getViewParams,
    query: ApiModel.getViewQuery,
    response: { 200: 'View', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Views'],
      summary: 'Get view',
      description: 'Retrieve a specific view by its key.',
      operationId: 'getView',
    },
  })
  .delete('/api/v2/projects/:projectKey/views/:viewKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteViewParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Views'],
      summary: 'Delete view',
      description: 'Delete a specific view by its key.',
      operationId: 'deleteView',
    },
  })
  .patch('/api/v2/projects/:projectKey/views/:viewKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateViewParams,
    body: 'ViewPatch',
    response: { 200: 'View', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Views'],
      summary: 'Update view',
      description:
        'Edit an existing view.\n\nThe request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.\n\nHere\'s an example:\n  ```\n    {\n      "description": "Example updated description",\n      "tags": ["new-tag"]\n    }\n  ```\n',
      operationId: 'updateView',
    },
  })
  .post(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.linkResourceParams,
      body: 'ViewLinkRequest',
      response: {
        200: 'LinkResourceSuccessResponse',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Views'],
        summary: 'Link resource',
        description:
          'Link one or multiple resources to a view by keys, filters, or both:\n- Link flags using flag keys or filters (maintainerId, maintainerTeamKey, tags, state, query)\n- Link segments using segment IDs or filters (tags, query, unbounded)\n- Link AI configs using config keys\n\nWhen both keys and filters are provided, resources matching either condition are linked (union).\n',
        operationId: 'linkResource',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.unlinkResourceParams,
      body: 'ViewLinkRequest',
      response: {
        200: 'UnlinkResourceSuccessResponse',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Views'],
        summary: 'Unlink resource',
        description:
          'Unlink one or multiple resources from a view:\n- Unlink flags using flag keys\n- Unlink segments using segment IDs\n- Unlink AI configs using config keys\n',
        operationId: 'unlinkResource',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey/linked/:resourceType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getLinkedResourcesParams,
      query: ApiModel.getLinkedResourcesQuery,
      response: {
        200: 'ViewLinkedResources',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Views'],
        summary: 'Get linked resources',
        description: 'Get a list of all linked resources for a given view.',
        operationId: 'getLinkedResources',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/view-associations/:resourceType/:resourceKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getLinkedViewsParams,
      query: ApiModel.getLinkedViewsQuery,
      response: { 200: 'Views', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['Views'],
        summary: 'Get linked views for a given resource',
        description:
          'Get a list of all linked views for a resource. Flags and AI configs are identified by key. Segments are identified by segment ID.',
        operationId: 'getLinkedViews',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/releases',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listEnvironmentReleasesParams,
      query: ApiModel.listEnvironmentReleasesQuery,
      headers: ApiModel.listEnvironmentReleasesHeaders,
      response: {
        200: 'EnvironmentReleaseCollection',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment releases (beta)'],
        summary: 'List environment releases',
        description:
          'Returns the environment releases for the flag in the environment, newest first.\nEach release includes its phases in phase-index order.\nMetric definitions are not included. To get them, call\n`getEnvironmentRelease` with `expand=metrics`.\nReturns an empty `items` array when the flag has no releases in the environment,\nor when no release matches the `filter`.\nReleases that ended more than 90 days ago are not returned.\n\nResults are paginated. By default, the first 25 releases are returned. Use\n`limit` and `offset` to page through the rest, and `totalCount` to learn how\nmany releases match in total. The `_links` object includes `first`, `prev`,\n`next`, and `last` links where they apply.\n',
        operationId: 'listEnvironmentReleases',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/releases',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.startEnvironmentReleaseParams,
      headers: ApiModel.startEnvironmentReleaseHeaders,
      body: 'StartEnvironmentReleaseRequest',
      response: {
        201: 'EnvironmentRelease',
        400: 'StartEnvironmentReleaseBadRequest',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        405: 'Error',
        409: 'Error',
        422: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment releases (beta)'],
        summary: 'Start an environment release',
        description:
          'Creates and starts a release on a flag in an environment, either from\ninline configuration or from an environment release plan. A release\nhas one or more phases. Each phase is an audience, targeted by one\nflag rule, and has its own steps: the schedule of allocations at\nwhich that rule serves the target variation. After all of a phase\'s\nsteps complete, the phase serves the target variation to 100% of its\ncontexts.\n\n**Inline configuration.** Each entry in `phases` must specify exactly\none targeting mode:\n\n- **Existing rule**: set `ruleId`. The rule must be enabled. Only a\n  single-phase release can use an existing rule.\n- **New rule**: set `clauses`, with an optional `description`. New\n  rules are appended to the end of the flag\'s rule list. To insert\n  them before an existing rule instead, set the top-level\n  `beforeRuleId`, which applies to every phase.\n\nEvery phase\'s rule, including an existing rule passed by `ruleId`,\nmust include\n`{"contextKind": "<randomizationUnit>", "attribute": "kind", "op": "in", "values": ["<randomizationUnit>"]}`,\nnot negated and with no other values, so the release only reaches\ncontexts of the `randomizationUnit` kind, or multi-contexts\ncontaining the `randomizationUnit` kind. An existing rule needs the\nclause even if its other clauses only match that context kind. A\nphase without it returns `400`.\n\nFor multiple phases, set `phases` with at least two entries. Each phase\ncreates a rule. The first rule is enabled and starts immediately.\nSubsequent rules stay disabled until the release advances to them:\nautomatically when `advancementMode` is `automatic`, or by an explicit\nadvance when it is `manual`. `advancementMode` is required for a\nmulti-phase release.\n\nReleases on the flag\'s default rule are not supported. A phase that\nomits both targeting modes is rejected.\n\nThe flag must be on in the environment, or the request returns\n`409`. The release only reaches contexts that match a phase\'s rule.\nOther contexts keep getting the flag\'s default rule, which may\nalready serve the target variation.\n\nThe release type is inferred from `metrics`: an omitted or empty array\ncreates a progressive release; one or more metrics creates a guarded\nrelease. Metrics must be listed individually; metric groups are not\naccepted.\n\nEvery start runs release health checks, described in\n`ReleaseHealthCheckKind`. A flag that hasn\'t recently been\nevaluated for contexts of the `randomizationUnit` kind fails\n`flag_evaluations_with_context`, and one with no recent evaluations\nat all also fails `flag_evaluations_any`. Guarded releases also\ncheck that each metric receives events. A failing\ncheck returns `400` with code `health_checks_failed`. To start the\nrelease anyway, list the failing kinds in `bypassHealthChecks`.\n\n**From a release plan.** Set `releasePlanKey` to start from a plan in\nthis environment instead of configuring the release inline; a request\nthat also sets fields the plan supplies is rejected. The plan\'s current\nversion runs as stored, with metric groups expanded into their members.\nHealth checks run against the plan\'s randomization unit and metrics.\nReturns `400` if the plan is missing or incomplete, and `422` until\nenvironment release plans are available for the account.\n\nRequires the `updateRules` action on the flag in this environment, plus\n`updateFallthrough` when `cleanupBehavior` is\n`remove_rules_and_update_default_rule`. A release started from a plan\nrequires both. The start is recorded in the flag\'s audit log as a\ntargeting change that carries `comment`.\n\nIn an environment that requires approvals, this endpoint fails with\n`405`. Tokens granted the `bypassRequiredApproval` action can still\ncall it to start the release directly.\n\nThis operation is not idempotent. Retrying a request that already\nstarted a release returns `409` with code `release_already_active`.\nThe earlier request may have succeeded; call `listEnvironmentReleases`\nto confirm the running release is yours.\n',
        operationId: 'startEnvironmentRelease',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/releases/:releaseId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getEnvironmentReleaseParams,
      query: ApiModel.getEnvironmentReleaseQuery,
      headers: ApiModel.getEnvironmentReleaseHeaders,
      response: {
        200: 'EnvironmentRelease',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment releases (beta)'],
        summary: 'Get an environment release',
        description:
          "Returns an environment release and all its phases in phase-index order.\nThe release ID must belong to the flag and environment in the path.\nReturns `404` for a release that ended more than 90 days ago.\nPass `expand=metrics` to attach each metric's definition to the top-level\n`metrics` array. Analysis settings come from the version pinned when the\nrelease started (`metricVersionId`); name, description, tags, maintainer,\nand archive state reflect the current metric and may change afterwards.\n",
        operationId: 'getEnvironmentRelease',
      },
    },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/releases/:releaseId/stop',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.stopEnvironmentReleaseParams,
      headers: ApiModel.stopEnvironmentReleaseHeaders,
      body: 'StopEnvironmentReleaseRequest',
      response: {
        200: 'EnvironmentRelease',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        405: 'Error',
        409: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment releases (beta)'],
        summary: 'Stop an environment release',
        description:
          "Stops a release and resolves its phases according to the `resolution`\nyou specify. To learn how each resolution treats completed and pending\nphases, read the `resolution` schema.\n\nRequires the `updateRules` action on the flag in this environment, or\n`updateFallthrough` for a historical release that ran on the default\nrule. The stop is recorded in the flag's audit log as a targeting\nchange that names the resolution and carries `comment`.\n\nIn an environment that requires approvals, this endpoint fails with\n`405`. Tokens granted the `bypassRequiredApproval` action can still\ncall it to stop the release directly.\n\nStopping a release that has already completed or been stopped returns\n`200` and makes no changes. Returns `404` for a release that ended more\nthan 90 days ago.\n",
        operationId: 'stopEnvironmentRelease',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetEnvironmentReleasePlansParams,
      query: ApiModel.GetEnvironmentReleasePlansQuery,
      headers: ApiModel.GetEnvironmentReleasePlansHeaders,
      response: {
        200: 'EnvironmentReleasePlans',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment release plans (beta)'],
        summary: 'List release plans',
        description: "Get the environment's release plans, ordered by creation time.",
        operationId: 'GetEnvironmentReleasePlans',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PostEnvironmentReleasePlanParams,
      headers: ApiModel.PostEnvironmentReleasePlanHeaders,
      body: 'PostEnvironmentReleasePlanRequest',
      response: {
        201: 'EnvironmentReleasePlan',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment release plans (beta)'],
        summary: 'Create a release plan',
        description: 'Create a new release plan for the specified environment.',
        operationId: 'PostEnvironmentReleasePlan',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetEnvironmentReleasePlanParams,
      headers: ApiModel.GetEnvironmentReleasePlanHeaders,
      response: {
        200: 'EnvironmentReleasePlan',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment release plans (beta)'],
        summary: 'Get a release plan',
        description: 'Get a single release plan by its key.',
        operationId: 'GetEnvironmentReleasePlan',
      },
    },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PutEnvironmentReleasePlanParams,
      headers: ApiModel.PutEnvironmentReleasePlanHeaders,
      body: 'PutEnvironmentReleasePlanRequest',
      response: {
        200: 'EnvironmentReleasePlan',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment release plans (beta)'],
        summary: 'Update a release plan',
        description:
          "Replace a release plan's configuration. This is a full replace, not a merge: the plan's phases, steps, clauses, and metrics become exactly what the request specifies, and anything omitted is removed. The plan's key and environment are immutable, and its version increments by 1 on every successful update. The request's version is an optional optimistic lock: when present it must match the plan's current version, and on mismatch the request is rejected with 409 and no changes are applied, meaning the plan was edited since it was read; get the plan again and retry with its current version. When omitted the update applies unconditionally to the plan currently holding the key. A release already started from the plan is not affected.",
        operationId: 'PutEnvironmentReleasePlan',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteEnvironmentReleasePlanParams,
      headers: ApiModel.DeleteEnvironmentReleasePlanHeaders,
      response: {
        204: t.Void(),
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment release plans (beta)'],
        summary: 'Delete a release plan',
        description:
          'Delete a release plan by its key. The plan no longer appears in reads, and its key becomes available for reuse by a new plan. Returns 409 while a flag release plan still uses the release plan; remove it from those flag release plans first.',
        operationId: 'DeleteEnvironmentReleasePlan',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetDefaultEnvironmentReleasePlanParams,
      headers: ApiModel.GetDefaultEnvironmentReleasePlanHeaders,
      response: {
        200: 'EnvironmentReleasePlan',
        204: t.Void(),
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment release plans (beta)'],
        summary: 'Get the default release plan',
        description:
          "Get the environment's default release plan — the plan consumers preselect when starting a release. Returns `204 No Content` when the environment has no default.",
        operationId: 'GetDefaultEnvironmentReleasePlan',
      },
    },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PutDefaultEnvironmentReleasePlanParams,
      headers: ApiModel.PutDefaultEnvironmentReleasePlanHeaders,
      body: 'PutDefaultEnvironmentReleasePlanRequest',
      response: {
        200: 'EnvironmentReleasePlan',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment release plans (beta)'],
        summary: 'Set the default release plan',
        description:
          "Set the plan with the given key as the environment's default, atomically replacing whatever was default before. Each plan whose default flag changes has its version incremented by 1. Idempotent: setting the current default again changes nothing. Rejects a key that is not an active plan in the environment, or a plan that has no randomization unit.",
        operationId: 'PutDefaultEnvironmentReleasePlan',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteDefaultEnvironmentReleasePlanParams,
      headers: ApiModel.DeleteDefaultEnvironmentReleasePlanHeaders,
      response: {
        204: t.Void(),
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Environment release plans (beta)'],
        summary: 'Clear the default release plan',
        description:
          "Clear the environment's default release plan, incrementing the formerly-default plan's version by 1; the environment then has none. Idempotent: returns `204` whether or not a default was set.",
        operationId: 'DeleteDefaultEnvironmentReleasePlan',
      },
    },
  )
  .get('/api/v2/projects/:projectKey/flag-release-plans', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listFlagReleasePlansParams,
    query: ApiModel.listFlagReleasePlansQuery,
    headers: ApiModel.listFlagReleasePlansHeaders,
    response: {
      200: 'ListFlagReleasePlansResponse',
      400: 'FlagReleasePlansError',
      401: 'FlagReleasePlansError',
      403: 'FlagReleasePlansError',
      404: 'FlagReleasePlansError',
      500: 'FlagReleasePlansError',
    },
    detail: {
      tags: ['Flag release plans (beta)'],
      summary: "List a project's flag release plans",
      description: "List a project's flag release plans, in creation order.",
      operationId: 'listFlagReleasePlans',
    },
  })
  .post('/api/v2/projects/:projectKey/flag-release-plans', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createFlagReleasePlanParams,
    headers: ApiModel.createFlagReleasePlanHeaders,
    body: 'CreateFlagReleasePlanRequest',
    response: {
      201: 'FlagReleasePlan',
      400: 'FlagReleasePlansError',
      401: 'FlagReleasePlansError',
      403: 'FlagReleasePlansError',
      404: 'FlagReleasePlansError',
      409: 'FlagReleasePlansError',
      500: 'FlagReleasePlansError',
    },
    detail: {
      tags: ['Flag release plans (beta)'],
      summary: 'Create a flag release plan for a project',
      description:
        "Creates a flag release plan. The key must not be in use by another\nactive plan in the project, or the request is rejected with 409.\nThe request is rejected with 400 when an environment isn't in the\nproject, the maintainer isn't in the account, an environment release\nplan doesn't exist, is incomplete, or is in another environment,\n`default` is set while the project already has a default plan, or the\nproject already has the maximum number of plans. To make a new plan\nthe project's default, create it, then update it with `default` set,\nwhich demotes the current default.\n",
      operationId: 'createFlagReleasePlan',
    },
  })
  .get('/api/v2/projects/:projectKey/flag-release-plans/:planKey', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFlagReleasePlanParams,
    headers: ApiModel.getFlagReleasePlanHeaders,
    response: {
      200: 'FlagReleasePlan',
      401: 'FlagReleasePlansError',
      403: 'FlagReleasePlansError',
      404: 'FlagReleasePlansError',
      500: 'FlagReleasePlansError',
    },
    detail: {
      tags: ['Flag release plans (beta)'],
      summary: 'Get a flag release plan in a project by plan key',
      description: 'Get a flag release plan in a project by plan key.',
      operationId: 'getFlagReleasePlan',
    },
  })
  .put(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateFlagReleasePlanParams,
      headers: ApiModel.updateFlagReleasePlanHeaders,
      body: 'PutFlagReleasePlanRequest',
      response: {
        200: 'FlagReleasePlan',
        400: 'FlagReleasePlansError',
        401: 'FlagReleasePlansError',
        403: 'FlagReleasePlansError',
        404: 'FlagReleasePlansError',
        409: 'FlagReleasePlansError',
        500: 'FlagReleasePlansError',
      },
      detail: {
        tags: ['Flag release plans (beta)'],
        summary: 'Replace a flag release plan configuration in a project',
        description:
          "Replace a flag release plan configuration in a project. This is a\nfull replace, not a merge, and anything omitted is overwritten.\nOmitting `default` clears it, so a request without it demotes the\nproject's default plan. The flag release plan's key is immutable, and\nits version increments by 1 on every successful update. The request's\nversion is an optional optimistic lock: when present it must match the\nplan's current version, and on mismatch the request is rejected with\n409 and no changes are applied, meaning the plan was edited since it\nwas read; get the plan again and retry with its current version. When\nomitted the update applies unconditionally to the plan currently\nholding the key. A flag release already started from the plan is not\naffected.\n",
        operationId: 'updateFlagReleasePlan',
      },
    },
  )
  .delete('/api/v2/projects/:projectKey/flag-release-plans/:planKey', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFlagReleasePlanParams,
    headers: ApiModel.deleteFlagReleasePlanHeaders,
    response: {
      204: t.Void(),
      401: 'FlagReleasePlansError',
      403: 'FlagReleasePlansError',
      404: 'FlagReleasePlansError',
      500: 'FlagReleasePlansError',
    },
    detail: {
      tags: ['Flag release plans (beta)'],
      summary: 'Delete a flag release plan in a project',
      description: 'Delete a flag release plan in a project.',
      operationId: 'deleteFlagReleasePlan',
    },
  })
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSegmentScheduledChangesParams,
      response: {
        200: 'SegmentScheduledChanges',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Segments'],
        summary: 'List scheduled changes for a segment',
        description:
          "Get every scheduled change for a segment that has not been applied yet, plus any that failed to apply, soonest first. Use the `status` of each change to tell them apart.\n\nThe caller must be allowed to view the segment's project.\n",
        operationId: 'getSegmentScheduledChanges',
      },
    },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postSegmentScheduledChangeParams,
      body: 'PostSegmentScheduledChangeInput',
      response: {
        201: 'SegmentScheduledChange',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Create a scheduled change for a segment',
        description:
          "Schedule semantic patch instructions to be applied to a segment at a future time.\n\nEach instruction uses the same format as an instruction in a semantic patch request to update a segment. Send between 1 and 100 instructions. LaunchDarkly rejects the request with a 400 if an instruction has an unknown `kind` or is malformed.\n\nThe caller must be allowed to update scheduled changes on the segment, and must also be allowed to make each instruction's change directly. If the segment requires approvals for an instruction, the caller must also be allowed to bypass them. Otherwise, request the change through an approval request instead. To learn more about semantic patches, read [Updates](/reference#updates-using-semantic-patch).\n",
        operationId: 'postSegmentScheduledChange',
      },
    },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSegmentScheduledChangeParams,
      response: {
        200: 'SegmentScheduledChange',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Get a scheduled change for a segment',
        description:
          "Get one scheduled change that has not been applied yet, or that failed to apply. Returns 404 if the ID is not a scheduled change for the segment in the path.\n\nThe caller must be allowed to view the segment's project.\n",
        operationId: 'getSegmentScheduledChange',
      },
    },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteSegmentScheduledChangeParams,
      response: {
        204: t.Void(),
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Delete a scheduled change for a segment',
        description:
          "Delete a scheduled change before its execution date, so that its instructions are never applied to the segment.\n\nDeleting a change with a `failed` status removes it from the segment's scheduled changes. Its instructions were not applied.\n\nThe caller must be allowed to update scheduled changes on the segment.\n\nIf an approval request scheduled the change, deleting the change also terminates that request, so it cannot be applied again. Declining the request is only an option while it is still awaiting review. Once it is applied, its instructions belong to a scheduled change, and this endpoint is how to stop them.\n\nReturns 409 if the scheduled change is already being applied or has already run.\n",
        operationId: 'deleteSegmentScheduledChange',
      },
    },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchSegmentScheduledChangeParams,
      body: 'PatchSegmentScheduledChangeInput',
      response: {
        200: 'SegmentScheduledChange',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Segments'],
        summary: 'Update a scheduled change for a segment',
        description:
          "Edit the execution date and/or the comment of a scheduled change that has not been applied yet. A field you leave out is unchanged, and an empty comment clears the comment.\n\nThe caller must be allowed to update scheduled changes on the segment, and must also be allowed to make the change's instructions directly. If the segment requires approvals, the caller must also be allowed to bypass them.\n\nReturns 409 if the scheduled change is already being applied or was changed by someone else in the meantime.\n",
        operationId: 'patchSegmentScheduledChange',
      },
    },
  )
  .get('/api/v2/account/ip-allowlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getIpAllowlistQuery,
    response: { 200: 'IpAllowlistResponse', 401: 'Error', 403: 'Error', 500: 'Error' },
    detail: {
      tags: ['IP Allowlist (beta)'],
      summary: 'Get IP Allowlist',
      description: 'Get the current IP allowlist configuration and entries.',
      operationId: 'getIpAllowlist',
    },
  })
  .post('/api/v2/account/ip-allowlist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIpAllowlistEntryRequest',
    response: {
      201: 'IpAllowlistEntryResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['IP Allowlist (beta)'],
      summary: 'Create IP Allowlist Entry',
      description: 'Create a new IP allowlist entry.',
      operationId: 'createIpAllowlistEntry',
    },
  })
  .patch('/api/v2/account/ip-allowlist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PatchIpAllowlistConfigRequest',
    response: {
      200: 'IpAllowlistResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['IP Allowlist (beta)'],
      summary: 'Update IP Allowlist Configuration',
      description: 'Update sessionAllowlistEnabled and apiTokenAllowlistEnabled settings.',
      operationId: 'patchIpAllowlistConfig',
    },
  })
  .delete('/api/v2/account/ip-allowlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteIpAllowlistEntryParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['IP Allowlist (beta)'],
      summary: 'Delete IP Allowlist Entry',
      description: 'Delete an IP allowlist entry by id.',
      operationId: 'deleteIpAllowlistEntry',
    },
  })
  .patch('/api/v2/account/ip-allowlist/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchIpAllowlistEntryParams,
    body: 'PatchIpAllowlistEntryRequest',
    response: {
      200: 'IpAllowlistEntryResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['IP Allowlist (beta)'],
      summary: 'Update IP Allowlist Entry Description',
      description: 'Update the description of an IP allowlist entry.',
      operationId: 'patchIpAllowlistEntry',
    },
  })
  .get('/api/v2/projects/:projectKey/sdk-keys', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectSdkKeysParams,
    query: ApiModel.getProjectSdkKeysQuery,
    headers: ApiModel.getProjectSdkKeysHeaders,
    response: { 200: 'SdkKeys', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['SDK Keys (beta)'],
      summary: 'Get all project SDK keys',
      description: 'Get all SDK keys for a given project across environments.',
      operationId: 'getProjectSdkKeys',
    },
  })
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSdkKeysParams,
      query: ApiModel.getSdkKeysQuery,
      headers: ApiModel.getSdkKeysHeaders,
      response: {
        200: 'SdkKeysForGetSdkKeys',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['SDK Keys (beta)'],
        summary: 'Get all environment SDK keys',
        description: 'Get all SDK keys for a given project and environment. Can filter by kind.',
        operationId: 'getSdkKeys',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postSdkKeyParams,
      headers: ApiModel.postSdkKeyHeaders,
      body: 'SdkKeyPost',
      response: {
        201: 'SdkKey',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['SDK Keys (beta)'],
        summary: 'Create SDK key',
        description:
          'Create a new server-side or mobile SDK key.\n\nDeleted SDK keys are retained for 180 days. During that period you cannot reuse the `key` of a deleted SDK key, even though the deleted key no longer appears in the list of SDK keys for the environment.',
        operationId: 'postSdkKey',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getSdkKeyByKeyParams,
      headers: ApiModel.getSdkKeyByKeyHeaders,
      response: { 200: 'SdkKey', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
      detail: {
        tags: ['SDK Keys (beta)'],
        summary: 'Get SDK key',
        description: 'Get a specific SDK key by its key.',
        operationId: 'getSdkKeyByKey',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteSdkKeyByKeyParams,
      headers: ApiModel.deleteSdkKeyByKeyHeaders,
      response: {
        204: t.Void(),
        400: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['SDK Keys (beta)'],
        summary: 'Delete SDK key',
        description: 'Delete a specific SDK key by its key.',
        operationId: 'deleteSdkKeyByKey',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchSdkKeyByKeyParams,
      query: ApiModel.patchSdkKeyByKeyQuery,
      headers: ApiModel.patchSdkKeyByKeyHeaders,
      body: 'SdkKeyPatch',
      response: {
        200: 'SdkKey',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['SDK Keys (beta)'],
        summary: 'Update SDK key',
        description: 'Update a an existing SDK key by its identifying key.',
        operationId: 'patchSdkKeyByKey',
      },
    },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey/views',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.putSdkKeyViewsParams,
      query: ApiModel.putSdkKeyViewsQuery,
      headers: ApiModel.putSdkKeyViewsHeaders,
      body: 'SdkKeyViewsPut',
      response: {
        200: 'SdkKeyForPutSdkKeyViews',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['SDK Keys (beta)'],
        summary: 'Replace SDK key views',
        description:
          'Replace the set of views associated with an SDK key. The `viewKeys` field is required. To remove all views from the SDK key, pass an empty `viewKeys` array.',
        operationId: 'putSdkKeyViews',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listAdaptiveTriggersParams,
      query: ApiModel.listAdaptiveTriggersQuery,
      response: {
        200: 'AdaptiveTriggers',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Adaptive triggers'],
        summary: 'List adaptive triggers',
        description: 'List all adaptive triggers for a resource.',
        operationId: 'listAdaptiveTriggers',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postAdaptiveTriggerParams,
      body: 'CreateAdaptiveTriggerRequest',
      response: {
        201: 'AdaptiveTrigger',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Adaptive triggers'],
        summary: 'Create an adaptive trigger',
        description: 'Create a new adaptive trigger for a resource.',
        operationId: 'postAdaptiveTrigger',
      },
    },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getAdaptiveTriggerParams,
      response: {
        200: 'AdaptiveTrigger',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Adaptive triggers'],
        summary: 'Get an adaptive trigger',
        description: 'Get a single adaptive trigger.',
        operationId: 'getAdaptiveTrigger',
      },
    },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteAdaptiveTriggerParams,
      response: {
        204: t.Void(),
        400: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Adaptive triggers'],
        summary: 'Delete an adaptive trigger',
        description: 'Delete a single adaptive trigger.',
        operationId: 'deleteAdaptiveTrigger',
      },
    },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchAdaptiveTriggerParams,
      body: 'UpdateAdaptiveTriggerRequest',
      response: {
        200: 'AdaptiveTrigger',
        400: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Adaptive triggers'],
        summary: 'Update an adaptive trigger',
        description: 'Update a single adaptive trigger.',
        operationId: 'patchAdaptiveTrigger',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/enable',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postEnableAdaptiveTriggerParams,
      response: {
        204: t.Void(),
        400: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Adaptive triggers'],
        summary: 'Enable an adaptive trigger',
        description: 'Enable an adaptive trigger.',
        operationId: 'postEnableAdaptiveTrigger',
      },
    },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/disable',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postDisableAdaptiveTriggerParams,
      response: {
        204: t.Void(),
        400: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Adaptive triggers'],
        summary: 'Disable an adaptive trigger',
        description: 'Disable an adaptive trigger.',
        operationId: 'postDisableAdaptiveTrigger',
      },
    },
  )
  .get('/api/v2/engineering-insights/charts/deployments/frequency', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getDeploymentFrequencyChartQuery,
    response: {
      200: 'InsightsChart',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights charts (beta)'],
      summary: 'Get deployment frequency chart data',
      description:
        'Get deployment frequency chart data. Engineering insights displays deployment frequency data in the [deployment frequency metric view](https://launchdarkly.com/docs/home/observability/deployments).\n\n### Expanding the chart response\n\nLaunchDarkly supports expanding the chart response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `metrics` includes details on the metrics related to deployment frequency\n\nFor example, use `?expand=metrics` to include the `metrics` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getDeploymentFrequencyChart',
    },
  })
  .get('/api/v2/engineering-insights/charts/flags/stale', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getStaleFlagsChartQuery,
    response: {
      200: 'InsightsChart',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights charts (beta)'],
      summary: 'Get stale flags chart data',
      description:
        'Get stale flags chart data. Engineering insights displays stale flags data in the [flag health metric view](https://launchdarkly.com/docs/home/observability/flag-health).\n\n### Expanding the chart response\n\nLaunchDarkly supports expanding the chart response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `metrics` includes details on the metrics related to stale flags\n\nFor example, use `?expand=metrics` to include the `metrics` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getStaleFlagsChart',
    },
  })
  .get('/api/v2/engineering-insights/charts/flags/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFlagStatusChartQuery,
    response: {
      200: 'InsightsChart',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights charts (beta)'],
      summary: 'Get flag status chart data',
      description:
        'Get flag status chart data. To learn more, read [Flag statuses](https://launchdarkly.com/docs/home/observability/flag-health#flag-statuses).',
      operationId: 'getFlagStatusChart',
    },
  })
  .get('/api/v2/engineering-insights/charts/lead-time', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLeadTimeChartQuery,
    response: {
      200: 'InsightsChart',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights charts (beta)'],
      summary: 'Get lead time chart data',
      description:
        'Get lead time chart data. The engineering insights UI displays lead time data in the [lead time metric view](https://launchdarkly.com/docs/home/observability/lead-time).',
      operationId: 'getLeadTimeChart',
    },
  })
  .get('/api/v2/engineering-insights/charts/releases/frequency', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getReleaseFrequencyChartQuery,
    response: {
      200: 'InsightsChart',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights charts (beta)'],
      summary: 'Get release frequency chart data',
      description:
        'Get release frequency chart data. Engineering insights displays release frequency data in the [release frequency metric view](https://launchdarkly.com/docs/home/observability/releases).',
      operationId: 'getReleaseFrequencyChart',
    },
  })
  .post('/api/v2/engineering-insights/deployment-events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PostDeploymentEventInput',
    response: {
      201: t.Void(),
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights deployments (beta)'],
      summary: 'Create deployment event',
      description: 'Create deployment event',
      operationId: 'createDeploymentEvent',
    },
  })
  .get('/api/v2/engineering-insights/deployments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getDeploymentsQuery,
    response: {
      200: 'DeploymentCollectionRep',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights deployments (beta)'],
      summary: 'List deployments',
      description:
        'Get a list of deployments\n\n### Expanding the deployment collection response\n\nLaunchDarkly supports expanding the deployment collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `pullRequests` includes details on all of the pull requests associated with each deployment\n* `flagReferences` includes details on all of the references to flags in each deployment\n\nFor example, use `?expand=pullRequests` to include the `pullRequests` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getDeployments',
    },
  })
  .get('/api/v2/engineering-insights/deployments/:deploymentID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDeploymentParams,
    query: ApiModel.getDeploymentQuery,
    response: {
      200: 'DeploymentRep',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights deployments (beta)'],
      summary: 'Get deployment',
      description:
        'Get a deployment by ID.\n\nThe deployment ID is returned as part of the [List deployments](https://launchdarkly.com/docs/api/insights-deployments-beta/get-deployments) response. It is the `id` field of each element in the `items` array.\n\n### Expanding the deployment response\n\nLaunchDarkly supports expanding the deployment response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `pullRequests` includes details on all of the pull requests associated with each deployment\n* `flagReferences` includes details on all of the references to flags in each deployment\n\nFor example, use `?expand=pullRequests` to include the `pullRequests` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getDeployment',
    },
  })
  .patch('/api/v2/engineering-insights/deployments/:deploymentID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateDeploymentParams,
    body: 'JSONPatch',
    response: {
      200: 'DeploymentRep',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights deployments (beta)'],
      summary: 'Update deployment',
      description:
        'Update a deployment by ID. Updating a deployment uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>The deployment ID is returned as part of the [List deployments](https://launchdarkly.com/docs/api/insights-deployments-beta/get-deployments) response. It is the `id` field of each element in the `items` array.',
      operationId: 'updateDeployment',
    },
  })
  .get('/api/v2/engineering-insights/flag-events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFlagEventsQuery,
    response: {
      200: 'FlagEventCollectionRep',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights flag events (beta)'],
      summary: 'List flag events',
      description:
        'Get a list of flag events\n\n### Expanding the flag event collection response\n\nLaunchDarkly supports expanding the flag event collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `experiments` includes details on all of the experiments run on each flag\n\nFor example, use `?expand=experiments` to include the `experiments` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getFlagEvents',
    },
  })
  .post('/api/v2/engineering-insights/insights/group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PostInsightGroupParams',
    response: {
      201: 'InsightGroup',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      409: 'StatusConflictErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights scores (beta)'],
      summary: 'Create insight group',
      description: 'Create insight group',
      operationId: 'createInsightGroup',
    },
  })
  .get('/api/v2/engineering-insights/insights/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getInsightGroupsQuery,
    response: {
      200: 'InsightGroupCollection',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights scores (beta)'],
      summary: 'List insight groups',
      description:
        'List groups for which you are collecting insights\n\n### Expanding the insight groups collection response\n\nLaunchDarkly supports expanding the insight groups collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `scores` includes details on all of the scores used in the engineering insights metrics views for each group\n* `environment` includes details on each environment associated with each group\n* `metadata` includes counts of the number of insight groups with particular indicators, such as "excellent," "good," "fair," and so on.\n\nFor example, use `?expand=scores` to include the `scores` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getInsightGroups',
    },
  })
  .get('/api/v2/engineering-insights/insights/groups/:insightGroupKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInsightGroupParams,
    query: ApiModel.getInsightGroupQuery,
    response: {
      200: 'InsightGroup',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights scores (beta)'],
      summary: 'Get insight group',
      description:
        'Get insight group\n\n### Expanding the insight group response\n\nLaunchDarkly supports expanding the insight group response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `scores` includes details on all of the scores used in the engineering insights metrics views for this group\n* `environment` includes details on each environment associated with this group\n\nFor example, use `?expand=scores` to include the `scores` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getInsightGroup',
    },
  })
  .delete('/api/v2/engineering-insights/insights/groups/:insightGroupKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteInsightGroupParams,
    response: {
      204: t.Void(),
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights scores (beta)'],
      summary: 'Delete insight group',
      description: 'Delete insight group',
      operationId: 'deleteInsightGroup',
    },
  })
  .patch(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchInsightGroupParams,
      body: 'JSONPatch',
      response: {
        200: 'InsightGroup',
        400: 'ValidationFailedErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        422: 'PatchFailedErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Insights scores (beta)'],
        summary: 'Patch insight group',
        description:
          'Update an insight group. Updating an insight group uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
        operationId: 'patchInsightGroup',
      },
    },
  )
  .get('/api/v2/engineering-insights/insights/scores', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getInsightsScoresQuery,
    response: {
      200: 'InsightScores',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights scores (beta)'],
      summary: 'Get insight scores',
      description:
        'Return insights scores, based on the given parameters. This data is also used in engineering insights metrics views.',
      operationId: 'getInsightsScores',
    },
  })
  .get('/api/v2/engineering-insights/pull-requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPullRequestsQuery,
    response: {
      200: 'PullRequestCollectionRep',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights pull requests (beta)'],
      summary: 'List pull requests',
      description:
        'Get a list of pull requests\n\n### Expanding the pull request collection response\n\nLaunchDarkly supports expanding the pull request collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `deployments` includes details on all of the deployments associated with each pull request\n* `flagReferences` includes details on all of the references to flags in each pull request\n* `leadTime` includes details about the lead time of the pull request for each stage\n\nFor example, use `?expand=deployments` to include the `deployments` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getPullRequests',
    },
  })
  .get('/api/v2/engineering-insights/repositories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getInsightsRepositoriesQuery,
    response: {
      200: 'InsightsRepositoryCollection',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights repositories (beta)'],
      summary: 'List repositories',
      description:
        'Get a list of repositories\n\n### Expanding the repository collection response\n\nLaunchDarkly supports expanding the repository collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `projects` includes details on all of the LaunchDarkly projects associated with each repository\n\nFor example, use `?expand=projects` to include the `projects` field in the response. By default, this field is **not** included in the response.\n',
      operationId: 'getInsightsRepositories',
    },
  })
  .put('/api/v2/engineering-insights/repositories/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InsightsRepositoryProjectMappings',
    response: {
      200: 'InsightsRepositoryProjectCollection',
      400: 'ValidationFailedErrorRep',
      401: 'UnauthorizedErrorRep',
      403: 'ForbiddenErrorRep',
      404: 'NotFoundErrorRep',
      429: 'RateLimitedErrorRep',
    },
    detail: {
      tags: ['Insights repositories (beta)'],
      summary: 'Associate repositories with projects',
      description: 'Associate repositories with projects',
      operationId: 'associateRepositoriesAndProjects',
    },
  })
  .delete(
    '/api/v2/engineering-insights/repositories/:repositoryKey/projects/:projectKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteRepositoryProjectParams,
      response: {
        204: t.Void(),
        400: 'ValidationFailedErrorRep',
        401: 'UnauthorizedErrorRep',
        403: 'ForbiddenErrorRep',
        404: 'NotFoundErrorRep',
        429: 'RateLimitedErrorRep',
      },
      detail: {
        tags: ['Insights repositories (beta)'],
        summary: 'Remove repository project association',
        description: 'Remove repository project association',
        operationId: 'deleteRepositoryProject',
      },
    },
  )
