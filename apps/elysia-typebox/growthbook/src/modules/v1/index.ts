import { Elysia } from 'elysia'
import {
  AdobeExperiencePlatformQueryServiceConnectionSchema,
  AggregatedFactTableSchema,
  AggregatedTableRefreshTriggerSchema,
  AggregatedTableRunSchema,
  AggregatedTableRunSummarySchema,
  AnalyticsExplorationSchema,
  ApiErrorChecklistIncompleteDetailsSchema,
  ApiErrorDimensionAlreadyUpToDateDetailsSchema,
  ApiErrorInvalidStatusDetailsSchema,
  ApiErrorMetricsAlreadyUpToDateDetailsSchema,
  ApiErrorNewMetricsUpdateUnavailableDetailsSchema,
  ApiErrorPendingDraftPublishFailedDetailsSchema,
  ApiErrorRequiresFullRefreshDetailsSchema,
  ApiErrorSnapshotInProgressDetailsSchema,
  ApiErrorUnscopedRuleDetailsSchema,
  ArchetypeSchema,
  AthenaConnectionSchema,
  AttributeSchema,
  AuditSchema,
  AutoRunSchema,
  BigQueryConnectionSchema,
  BulkImportErrorSchema,
  ClickHouseConnectionSchema,
  CodeRefSchema,
  ConfigSchema,
  ConfigKeyUsageSchema,
  ConfigLineageSchema,
  ConfigReferencesSchema,
  ConfigRevisionSchema,
  ConfigRevisionActivityLogEntrySchema,
  ConfigRevisionRefSchema,
  ConfigRevisionReviewSchema,
  ConfigSchemaExportSchema,
  ConfigSchemaSourceSchema,
  ConfigSchemaVerifySchema,
  ConfigSchemaWarningSchema,
  ConfirmationSchema,
  ConfirmationHeldSchema,
  ConstantSchema,
  ConstantReferencesSchema,
  ConstantRevisionSchema,
  ConstantRevisionActivityLogEntrySchema,
  ConstantRevisionRefSchema,
  ConstantRevisionReviewSchema,
  ContextualBanditSchema,
  ContextualBanditQuerySchema,
  CustomFieldSchema,
  CustomHookSchema,
  DashboardSchema,
  DataSourceSchema,
  DatabricksConnectionSchema,
  DimensionSchema,
  EnvironmentSchema,
  EventSchema,
  EventUserSchema,
  EventWebhookSchema,
  EventWebhookLogSchema,
  ExperimentSchema,
  ExperimentAnalysisSettingsSchema,
  ExperimentDecisionFrameworkSettingsSchema,
  ExperimentMetricSchema,
  ExperimentMetricOverrideEntrySchema,
  ExperimentResultsSchema,
  ExperimentResults2Schema,
  ExperimentTemplateSchema,
  ExperimentWithEnhancedStatusSchema,
  ExplorationPopulationSchema,
  FactMetricSchema,
  FactTableSchema,
  FactTableColumnSchema,
  FactTableColumnInputSchema,
  FactTableFilterSchema,
  FeatureContextualBanditRefRuleSchema,
  FeatureEnvironmentV1Schema,
  FeatureExperimentRefRuleSchema,
  FeatureExperimentRuleSchema,
  FeatureForceRuleSchema,
  FeatureRevisionRefSchema,
  FeatureRevisionV1Schema,
  FeatureRolloutRuleSchema,
  FeatureRuleV1Schema,
  FeatureSafeRolloutRuleSchema,
  FeatureV1Schema,
  FeatureWithRevisionsV1Schema,
  HoldoutSchema,
  InformationSchemaSchema,
  InformationSchemaTableSchema,
  InterleavingSchema,
  InterleavingExposureQuerySchema,
  InterleavingSnapshotSchema,
  InterleavingSnapshotStatusSchema,
  LearningSchema,
  LookbackOverrideSchema,
  MatchedRampScheduleSchema,
  MemberSchema,
  MetricSchema,
  MetricAnalysisSchema,
  MetricGroupSchema,
  MetricUsageSchema,
  MixpanelConnectionSchema,
  MssqlConnectionSchema,
  MysqlConnectionSchema,
  NamespaceSchema,
  NamespaceExperimentMemberSchema,
  OrganizationSchema,
  PaginationFieldsSchema,
  PopulationSchema,
  PostgresConnectionSchema,
  PrestoConnectionSchema,
  ProjectSchema,
  QuerySchema,
  RampScheduleSchema,
  RampScheduleTemplateSchema,
  RedshiftConnectionSchema,
  ReportSchema,
  RequireReviewRuleSchema,
  RequireReviewRuleInputSchema,
  RevisionIdRefSchema,
  SavedGroupSchema,
  SavedGroupApprovalRuleSchema,
  SavedGroupReferenceResourceSchema,
  SavedGroupReferencesSchema,
  SavedGroupRevisionSchema,
  SavedGroupRevisionActivityLogEntrySchema,
  SavedGroupRevisionRefSchema,
  SavedGroupRevisionReviewSchema,
  SavedGroupUploadSchema,
  ScheduleRuleSchema,
  ScheduledStopPlanSchema,
  SdkConnectionSchema,
  SdkConnectionApprovalRuleSchema,
  SdkConnectionRevisionSchema,
  SdkConnectionRevisionActivityLogEntrySchema,
  SdkConnectionRevisionRefSchema,
  SdkConnectionRevisionReviewSchema,
  SdkConnectionRevisionSettingsSchema,
  SdkConnectionRevisionWebhookSchema,
  SdkWebhookSchema,
  SegmentSchema,
  SettingsSchema,
  SnowflakeConnectionSchema,
  TargetingReviewRuleSchema,
  TeamSchema,
  VerticaConnectionSchema,
  VisualChangesetSchema,
  VisualEditorCbExperimentStubSchema,
  WebhookSecretSchema,
  ApprovalFlowsSchema,
  BypassedGatesSchema,
  ChecklistItemsSchema,
  ColumnsSchema,
  ConflictsSchema,
  CurrentLeafWeightsSchema,
  EventsSchema,
  ExperimentsSchema,
  FeatureDraftPublishFailuresSchema,
  FeaturesSchema,
  GatesSchema,
  HealthSummarySchema,
  LearningsSchema,
  MetricsSchema,
  MonitoringSchema,
  PublishedFeatureDraftsSchema,
  ResultSchema,
  ResultsSchema,
  ScreenshotSchema,
  SnapshotSchema,
  SnapshotsSchema,
  SuppressedSchema,
  TablesSchema,
  UpdatedMemberSchema,
  ValuesSchema,
  VersionsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AdobeExperiencePlatformQueryServiceConnection:
      AdobeExperiencePlatformQueryServiceConnectionSchema,
    AggregatedFactTable: AggregatedFactTableSchema,
    AggregatedTableRefreshTrigger: AggregatedTableRefreshTriggerSchema,
    AggregatedTableRun: AggregatedTableRunSchema,
    AggregatedTableRunSummary: AggregatedTableRunSummarySchema,
    AnalyticsExploration: AnalyticsExplorationSchema,
    ApiErrorChecklistIncompleteDetails: ApiErrorChecklistIncompleteDetailsSchema,
    ApiErrorDimensionAlreadyUpToDateDetails: ApiErrorDimensionAlreadyUpToDateDetailsSchema,
    ApiErrorInvalidStatusDetails: ApiErrorInvalidStatusDetailsSchema,
    ApiErrorMetricsAlreadyUpToDateDetails: ApiErrorMetricsAlreadyUpToDateDetailsSchema,
    ApiErrorNewMetricsUpdateUnavailableDetails: ApiErrorNewMetricsUpdateUnavailableDetailsSchema,
    ApiErrorPendingDraftPublishFailedDetails: ApiErrorPendingDraftPublishFailedDetailsSchema,
    ApiErrorRequiresFullRefreshDetails: ApiErrorRequiresFullRefreshDetailsSchema,
    ApiErrorSnapshotInProgressDetails: ApiErrorSnapshotInProgressDetailsSchema,
    ApiErrorUnscopedRuleDetails: ApiErrorUnscopedRuleDetailsSchema,
    Archetype: ArchetypeSchema,
    AthenaConnection: AthenaConnectionSchema,
    Attribute: AttributeSchema,
    Audit: AuditSchema,
    AutoRun: AutoRunSchema,
    BigQueryConnection: BigQueryConnectionSchema,
    BulkImportError: BulkImportErrorSchema,
    ClickHouseConnection: ClickHouseConnectionSchema,
    CodeRef: CodeRefSchema,
    Config: ConfigSchema,
    ConfigKeyUsage: ConfigKeyUsageSchema,
    ConfigLineage: ConfigLineageSchema,
    ConfigReferences: ConfigReferencesSchema,
    ConfigRevision: ConfigRevisionSchema,
    ConfigRevisionActivityLogEntry: ConfigRevisionActivityLogEntrySchema,
    ConfigRevisionRef: ConfigRevisionRefSchema,
    ConfigRevisionReview: ConfigRevisionReviewSchema,
    ConfigSchemaExport: ConfigSchemaExportSchema,
    ConfigSchemaSource: ConfigSchemaSourceSchema,
    ConfigSchemaVerify: ConfigSchemaVerifySchema,
    ConfigSchemaWarning: ConfigSchemaWarningSchema,
    Confirmation: ConfirmationSchema,
    ConfirmationHeld: ConfirmationHeldSchema,
    Constant: ConstantSchema,
    ConstantReferences: ConstantReferencesSchema,
    ConstantRevision: ConstantRevisionSchema,
    ConstantRevisionActivityLogEntry: ConstantRevisionActivityLogEntrySchema,
    ConstantRevisionRef: ConstantRevisionRefSchema,
    ConstantRevisionReview: ConstantRevisionReviewSchema,
    ContextualBandit: ContextualBanditSchema,
    ContextualBanditQuery: ContextualBanditQuerySchema,
    CustomField: CustomFieldSchema,
    CustomHook: CustomHookSchema,
    Dashboard: DashboardSchema,
    DataSource: DataSourceSchema,
    DatabricksConnection: DatabricksConnectionSchema,
    Dimension: DimensionSchema,
    Environment: EnvironmentSchema,
    Event: EventSchema,
    EventUser: EventUserSchema,
    EventWebhook: EventWebhookSchema,
    EventWebhookLog: EventWebhookLogSchema,
    Experiment: ExperimentSchema,
    ExperimentAnalysisSettings: ExperimentAnalysisSettingsSchema,
    ExperimentDecisionFrameworkSettings: ExperimentDecisionFrameworkSettingsSchema,
    ExperimentMetric: ExperimentMetricSchema,
    ExperimentMetricOverrideEntry: ExperimentMetricOverrideEntrySchema,
    ExperimentResults: ExperimentResultsSchema,
    ExperimentResults2: ExperimentResults2Schema,
    ExperimentTemplate: ExperimentTemplateSchema,
    ExperimentWithEnhancedStatus: ExperimentWithEnhancedStatusSchema,
    ExplorationPopulation: ExplorationPopulationSchema,
    FactMetric: FactMetricSchema,
    FactTable: FactTableSchema,
    FactTableColumn: FactTableColumnSchema,
    FactTableColumnInput: FactTableColumnInputSchema,
    FactTableFilter: FactTableFilterSchema,
    FeatureContextualBanditRefRule: FeatureContextualBanditRefRuleSchema,
    FeatureEnvironmentV1: FeatureEnvironmentV1Schema,
    FeatureExperimentRefRule: FeatureExperimentRefRuleSchema,
    FeatureExperimentRule: FeatureExperimentRuleSchema,
    FeatureForceRule: FeatureForceRuleSchema,
    FeatureRevisionRef: FeatureRevisionRefSchema,
    FeatureRevisionV1: FeatureRevisionV1Schema,
    FeatureRolloutRule: FeatureRolloutRuleSchema,
    FeatureRuleV1: FeatureRuleV1Schema,
    FeatureSafeRolloutRule: FeatureSafeRolloutRuleSchema,
    FeatureV1: FeatureV1Schema,
    FeatureWithRevisionsV1: FeatureWithRevisionsV1Schema,
    Holdout: HoldoutSchema,
    InformationSchema: InformationSchemaSchema,
    InformationSchemaTable: InformationSchemaTableSchema,
    Interleaving: InterleavingSchema,
    InterleavingExposureQuery: InterleavingExposureQuerySchema,
    InterleavingSnapshot: InterleavingSnapshotSchema,
    InterleavingSnapshotStatus: InterleavingSnapshotStatusSchema,
    Learning: LearningSchema,
    LookbackOverride: LookbackOverrideSchema,
    MatchedRampSchedule: MatchedRampScheduleSchema,
    Member: MemberSchema,
    Metric: MetricSchema,
    MetricAnalysis: MetricAnalysisSchema,
    MetricGroup: MetricGroupSchema,
    MetricUsage: MetricUsageSchema,
    MixpanelConnection: MixpanelConnectionSchema,
    MssqlConnection: MssqlConnectionSchema,
    MysqlConnection: MysqlConnectionSchema,
    Namespace: NamespaceSchema,
    NamespaceExperimentMember: NamespaceExperimentMemberSchema,
    Organization: OrganizationSchema,
    PaginationFields: PaginationFieldsSchema,
    Population: PopulationSchema,
    PostgresConnection: PostgresConnectionSchema,
    PrestoConnection: PrestoConnectionSchema,
    Project: ProjectSchema,
    Query: QuerySchema,
    RampSchedule: RampScheduleSchema,
    RampScheduleTemplate: RampScheduleTemplateSchema,
    RedshiftConnection: RedshiftConnectionSchema,
    Report: ReportSchema,
    RequireReviewRule: RequireReviewRuleSchema,
    RequireReviewRuleInput: RequireReviewRuleInputSchema,
    RevisionIdRef: RevisionIdRefSchema,
    SavedGroup: SavedGroupSchema,
    SavedGroupApprovalRule: SavedGroupApprovalRuleSchema,
    SavedGroupReferenceResource: SavedGroupReferenceResourceSchema,
    SavedGroupReferences: SavedGroupReferencesSchema,
    SavedGroupRevision: SavedGroupRevisionSchema,
    SavedGroupRevisionActivityLogEntry: SavedGroupRevisionActivityLogEntrySchema,
    SavedGroupRevisionRef: SavedGroupRevisionRefSchema,
    SavedGroupRevisionReview: SavedGroupRevisionReviewSchema,
    SavedGroupUpload: SavedGroupUploadSchema,
    ScheduleRule: ScheduleRuleSchema,
    ScheduledStopPlan: ScheduledStopPlanSchema,
    SdkConnection: SdkConnectionSchema,
    SdkConnectionApprovalRule: SdkConnectionApprovalRuleSchema,
    SdkConnectionRevision: SdkConnectionRevisionSchema,
    SdkConnectionRevisionActivityLogEntry: SdkConnectionRevisionActivityLogEntrySchema,
    SdkConnectionRevisionRef: SdkConnectionRevisionRefSchema,
    SdkConnectionRevisionReview: SdkConnectionRevisionReviewSchema,
    SdkConnectionRevisionSettings: SdkConnectionRevisionSettingsSchema,
    SdkConnectionRevisionWebhook: SdkConnectionRevisionWebhookSchema,
    SdkWebhook: SdkWebhookSchema,
    Segment: SegmentSchema,
    Settings: SettingsSchema,
    SnowflakeConnection: SnowflakeConnectionSchema,
    TargetingReviewRule: TargetingReviewRuleSchema,
    Team: TeamSchema,
    VerticaConnection: VerticaConnectionSchema,
    VisualChangeset: VisualChangesetSchema,
    VisualEditorCbExperimentStub: VisualEditorCbExperimentStubSchema,
    WebhookSecret: WebhookSecretSchema,
    ApprovalFlows: ApprovalFlowsSchema,
    BypassedGates: BypassedGatesSchema,
    ChecklistItems: ChecklistItemsSchema,
    Columns: ColumnsSchema,
    Conflicts: ConflictsSchema,
    CurrentLeafWeights: CurrentLeafWeightsSchema,
    Events: EventsSchema,
    Experiments: ExperimentsSchema,
    FeatureDraftPublishFailures: FeatureDraftPublishFailuresSchema,
    Features: FeaturesSchema,
    Gates: GatesSchema,
    HealthSummary: HealthSummarySchema,
    Learnings: LearningsSchema,
    Metrics: MetricsSchema,
    Monitoring: MonitoringSchema,
    PublishedFeatureDrafts: PublishedFeatureDraftsSchema,
    Result: ResultSchema,
    Results: ResultsSchema,
    Screenshot: ScreenshotSchema,
    Snapshot: SnapshotSchema,
    Snapshots: SnapshotsSchema,
    Suppressed: SuppressedSchema,
    Tables: TablesSchema,
    UpdatedMember: UpdatedMemberSchema,
    Values: ValuesSchema,
    Versions: VersionsSchema,
  })
  .get('/v1/features', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listFeaturesQuery,
    response: { 200: V1Model.listFeaturesResponse200 },
    detail: {
      tags: ['features'],
      summary: 'Get all features',
      description:
        '**Deprecated.** Use [GET /v2/features](#operation/listFeaturesV2) instead.\n\nReturns features with pagination. The skipPagination query parameter is\nhonored only when API_ALLOW_SKIP_PAGINATION is set (self-hosted deployments).\n',
      operationId: 'listFeatures',
    },
  })
  .post('/v1/features', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postFeatureBody,
    response: { 200: V1Model.postFeatureResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['features'],
      summary: 'Create a single feature',
      description: '**Deprecated.** Use [POST /v2/features](#operation/postFeatureV2) instead.',
      operationId: 'postFeature',
    },
  })
  .get('/v1/features/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFeatureParams,
    query: V1Model.getFeatureQuery,
    response: { 200: V1Model.getFeatureResponse200 },
    detail: {
      tags: ['features'],
      summary: 'Get a single feature',
      description: '**Deprecated.** Use [GET /v2/features/:id](#operation/getFeatureV2) instead.',
      operationId: 'getFeature',
    },
  })
  .post('/v1/features/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFeatureParams,
    body: V1Model.updateFeatureBody,
    response: { 200: V1Model.updateFeatureResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['features'],
      summary: 'Partially update a feature',
      description:
        "**Deprecated.** Use [POST /v2/features/:id](#operation/updateFeatureV2) instead.\n\nUpdates the Feature Flag and immediately publishes a new revision. The caller needs Edit access in the Feature Flag's Project and Publish access for every affected environment. When approval is required, use the revision endpoints instead, unless the caller can bypass draft approvals.",
      operationId: 'updateFeature',
    },
  })
  .delete('/v1/features/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFeatureParams,
    response: { 200: V1Model.deleteFeatureResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['features'],
      summary: 'Deletes a single feature',
      description:
        '**Deprecated.** Use [DELETE /v2/features/:id](#operation/deleteFeatureV2) instead.\n\nPermanently deletes a Feature Flag and all of its revisions. The caller needs Archive & delete access. Deleting a live Feature Flag also requires Publish access for every environment where it is enabled and the organization setting "REST API always bypasses approval requirements". Otherwise, archive the Feature Flag before deleting it.',
      operationId: 'deleteFeature',
    },
  })
  .post('/v1/features/:id/toggle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.toggleFeatureParams,
    body: V1Model.toggleFeatureBody,
    response: { 200: V1Model.toggleFeatureResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['features'],
      summary: 'Toggle a feature in one or more environments',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/toggle](#operation/toggleFeatureV2) instead.\n\nEnables or disables a Feature Flag in one or more environments and immediately publishes the change. The caller needs Publish access for every environment in the request. When approval is required, use a draft revision instead, unless the caller can bypass draft approvals.',
      operationId: 'toggleFeature',
    },
  })
  .post('/v1/features/:id/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.revertFeatureParams,
    body: V1Model.revertFeatureBody,
    response: { 200: V1Model.revertFeatureResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['features'],
      summary: 'Revert a feature to a specific revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revert](#operation/revertFeatureV2) instead.\n\nRestores a previously published revision and immediately publishes the result as a new revision. The caller needs Revert access for every affected environment. When approval is required, the request is allowed only if the caller holds the `FlagsBypassApprovals` policy, or the organization enables either "REST API always bypasses approval requirements" or "Allow reverts without approval".\n\nIf the restored values no longer match the Feature Flag\'s current value type or JSON schema, or restoring an archived state would archive a flag that live flags or experiments still depend on, the API returns 422 with `warnings`. Send `"ignoreWarnings": true` to acknowledge those warnings and continue.',
      operationId: 'revertFeature',
    },
  })
  .get('/v1/feature-keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getFeatureKeysQuery,
    response: { 200: V1Model.getFeatureKeysResponse200 },
    detail: {
      tags: ['features'],
      summary: 'Get list of feature keys',
      description:
        '**Deprecated.** Use [GET /v2/feature-keys](#operation/getFeatureKeysV2) instead.',
      operationId: 'getFeatureKeys',
    },
  })
  .get('/v1/stale-features', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getFeatureStaleQuery,
    response: { 200: V1Model.getFeatureStaleResponse200 },
    detail: {
      tags: ['features'],
      summary: 'Get stale status for one or more features',
      description:
        '**Deprecated.** Use [GET /v2/stale-features](#operation/getFeatureStaleV2) instead.',
      operationId: 'getFeatureStale',
    },
  })
  .get('/v1/revisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listRevisionsQuery,
    response: { 200: V1Model.listRevisionsResponse200 },
    detail: {
      tags: ['feature-revisions'],
      summary: 'List feature revisions',
      description:
        "**Deprecated.** Use [GET /v2/feature-revisions](#operation/listRevisionsV2) instead.\n\nReturns a paginated list of feature revisions across all features in the organization. Optionally filtered by feature, status, author, and/or the calling user's involvement. Results are sorted newest-first.",
      operationId: 'listRevisions',
    },
  })
  .get('/v1/features/:id/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFeatureRevisionsParams,
    query: V1Model.getFeatureRevisionsQuery,
    response: { 200: V1Model.getFeatureRevisionsResponse200 },
    detail: {
      tags: ['feature-revisions'],
      summary: 'List revisions for a feature',
      description:
        '**Deprecated.** Use [GET /v2/features/:id/revisions](#operation/getFeatureRevisionsV2) instead.\n\nReturns a paginated list of revisions for this feature, sorted newest-first. Optionally filtered by status and/or author.',
      operationId: 'getFeatureRevisions',
    },
  })
  .post('/v1/features/:id/revisions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionParams,
    query: V1Model.postFeatureRevisionQuery,
    body: V1Model.postFeatureRevisionBody,
    response: { 200: V1Model.postFeatureRevisionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Create a draft revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions](#operation/postFeatureRevisionV2) instead.\n\nCreates a new draft revision branched from the current live revision. A feature can have multiple concurrent drafts; use this to start an isolated line of edits.',
      operationId: 'postFeatureRevision',
    },
  })
  .get('/v1/features/:id/revisions/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFeatureRevisionLatestParams,
    query: V1Model.getFeatureRevisionLatestQuery,
    response: { 200: V1Model.getFeatureRevisionLatestResponse200 },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Get the most recent active draft revision',
      description:
        "**Deprecated.** Use [GET /v2/features/:id/revisions/latest](#operation/getFeatureRevisionLatestV2) instead.\n\nReturns the most recently updated draft revision for the feature. Returns 404 if there is no active draft. Pass `mine=true` to return the most recent draft authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role.",
      operationId: 'getFeatureRevisionLatest',
    },
  })
  .get('/v1/features/:id/revisions/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFeatureRevisionParams,
    response: { 200: V1Model.getFeatureRevisionResponse200 },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Get a single feature revision',
      description:
        '**Deprecated.** Use [GET /v2/features/:id/revisions/:version](#operation/getFeatureRevisionV2) instead.\n\nReturns the revision at the specified version for this feature. Use `GET /features/{id}/revisions/latest` for the most recent active draft.',
      operationId: 'getFeatureRevision',
    },
  })
  .put('/v1/features/:id/revisions/:version/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putFeatureRevisionMetadataParams,
    body: V1Model.putFeatureRevisionMetadataBody,
    response: { 200: V1Model.putFeatureRevisionMetadataResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Update revision metadata (comment, title, feature metadata)',
      description:
        '**Deprecated.** Use [PUT /v2/features/:id/revisions/:version/metadata](#operation/putFeatureRevisionMetadataV2) instead.\n\nUpdates draft-level metadata (`comment`, `title`) and/or feature-level metadata (owner, project, tags, customFields, jsonSchema, etc.). Merge semantics: omitted fields are left unchanged; any provided field replaces the current value (pass an empty string/array/object to clear). Feature metadata changes are staged on the revision and applied to the feature on publish. Changing `project` requires publish permission on both the old and new project.',
      operationId: 'putFeatureRevisionMetadata',
    },
  })
  .put('/v1/features/:id/revisions/:version/default-value', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putFeatureRevisionDefaultValueParams,
    body: V1Model.putFeatureRevisionDefaultValueBody,
    response: { 200: V1Model.putFeatureRevisionDefaultValueResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Set the default value in a draft revision',
      description:
        '**Deprecated.** Use [PUT /v2/features/:id/revisions/:version/default-value](#operation/putFeatureRevisionDefaultValueV2) instead.\n\nReplaces the feature\'s default value for this revision. The value must be a string representation matching the feature\'s value type (e.g. `"true"` for booleans, `42` for numbers, a JSON string for JSON features).',
      operationId: 'putFeatureRevisionDefaultValue',
    },
  })
  .put('/v1/features/:id/revisions/:version/prerequisites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putFeatureRevisionPrerequisitesParams,
    body: V1Model.putFeatureRevisionPrerequisitesBody,
    response: { 200: V1Model.putFeatureRevisionPrerequisitesResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Set feature-level prerequisites in a draft revision',
      description:
        "**Deprecated.** Use [PUT /v2/features/:id/revisions/:version/prerequisites](#operation/putFeatureRevisionPrerequisitesV2) instead.\n\nReplaces the feature's prerequisite list for this revision. Each prerequisite condition is evaluated against `{ value: <prereq-flag-value> }` at SDK eval time — use `value` as the condition key.",
      operationId: 'putFeatureRevisionPrerequisites',
    },
  })
  .put('/v1/features/:id/revisions/:version/holdout', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putFeatureRevisionHoldoutParams,
    body: V1Model.putFeatureRevisionHoldoutBody,
    response: { 200: V1Model.putFeatureRevisionHoldoutResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Set holdout in a draft revision',
      description:
        "**Deprecated.** Use [PUT /v2/features/:id/revisions/:version/holdout](#operation/putFeatureRevisionHoldoutV2) instead.\n\nSets (or clears, via `holdout: null`) the holdout experiment bound to the feature. Holdout linkage side-effects (updating the holdout's linked feature list) are applied on publish.",
      operationId: 'putFeatureRevisionHoldout',
    },
  })
  .put('/v1/features/:id/revisions/:version/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putFeatureRevisionArchiveParams,
    body: V1Model.putFeatureRevisionArchiveBody,
    response: { 200: V1Model.putFeatureRevisionArchiveResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Set archived state in a draft revision',
      description:
        '**Deprecated.** Use [PUT /v2/features/:id/revisions/:version/archive](#operation/putFeatureRevisionArchiveV2) instead.\n\nSets whether the feature is archived. Archived features are excluded from SDK payloads on publish.',
      operationId: 'putFeatureRevisionArchive',
    },
  })
  .post('/v1/features/:id/revisions/:version/toggle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionToggleParams,
    body: V1Model.postFeatureRevisionToggleBody,
    response: { 200: V1Model.postFeatureRevisionToggleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Toggle an environment on/off in a draft revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions/:version/toggle](#operation/postFeatureRevisionToggleV2) instead.\n\nSets whether the feature is enabled in the given environment as part of the draft. Takes effect on publish.',
      operationId: 'postFeatureRevisionToggle',
    },
  })
  .post('/v1/features/:id/revisions/:version/rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionRuleAddParams,
    body: V1Model.postFeatureRevisionRuleAddBody,
    response: { 200: V1Model.postFeatureRevisionRuleAddResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Add a rule to a draft revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions/:version/rules](#operation/postFeatureRevisionRuleAddV2) instead, which accepts rules with unified `allEnvironments`/`environments` scope fields instead of a per-environment `environment` parameter.\n\nAppends a new rule to the end of the rule list for the given environment. A `rule.type` of `force`, `rollout`, `experiment-ref`, or `safe-rollout` determines the accepted shape. Use `rampSchedule` for ramp configuration or `schedule` for a simple start/end window; if both are provided, `rampSchedule` wins.',
      operationId: 'postFeatureRevisionRuleAdd',
    },
  })
  .put('/v1/features/:id/revisions/:version/rules/:ruleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putFeatureRevisionRuleParams,
    body: V1Model.putFeatureRevisionRuleBody,
    response: { 200: V1Model.putFeatureRevisionRuleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Update a rule in a draft revision',
      description:
        "**Deprecated.** Use [PUT /v2/features/:id/revisions/:version/rules/:ruleId](#operation/putFeatureRevisionRuleV2) instead, which locates rules by `ruleId` in the flat array without an `environment` parameter.\n\nPatches fields on an existing rule. The rule `type` cannot be changed — to convert types, delete and re-add. Fields that don't apply to the current rule type are rejected.",
      operationId: 'putFeatureRevisionRule',
    },
  })
  .delete('/v1/features/:id/revisions/:version/rules/:ruleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFeatureRevisionRuleParams,
    body: V1Model.deleteFeatureRevisionRuleBody,
    response: { 200: V1Model.deleteFeatureRevisionRuleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Delete a rule from a draft revision',
      description:
        '**Deprecated.** Use [DELETE /v2/features/:id/revisions/:version/rules/:ruleId](#operation/deleteFeatureRevisionRuleV2) instead, which removes the rule from the flat array without an `environment` parameter.\n\nRemoves the rule from the specified environment. Any pending ramp actions on the draft for this rule are also cleared.',
      operationId: 'deleteFeatureRevisionRule',
    },
  })
  .post('/v1/features/:id/revisions/:version/rules/reorder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionRulesReorderParams,
    body: V1Model.postFeatureRevisionRulesReorderBody,
    response: { 200: V1Model.postFeatureRevisionRulesReorderResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Reorder rules in an environment',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions/:version/rules/reorder](#operation/postFeatureRevisionRulesReorderV2) instead, which reorders the global flat rule array without an `environment` parameter.\n\nReplaces the rule order for the environment. `ruleIds` must contain **exactly** the set of existing rule IDs in that environment — no additions, omissions, or duplicates.',
      operationId: 'postFeatureRevisionRulesReorder',
    },
  })
  .put(
    '/v1/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putFeatureRevisionRuleRampScheduleParams,
      body: V1Model.putFeatureRevisionRuleRampScheduleBody,
      response: {
        200: V1Model.putFeatureRevisionRuleRampScheduleResponse200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['feature-revisions'],
        summary: 'Set ramp schedule for a rule',
        description:
          '**Deprecated.** Use [PUT /v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) instead.\n\nQueues a revision-controlled ramp action for this rule. If the rule already has a live ramp schedule, this stores an `update` action applied on publish; otherwise it stores a `create` action. No live schedule config changes are applied immediately by this endpoint.',
        operationId: 'putFeatureRevisionRuleRampSchedule',
      },
    },
  )
  .delete(
    '/v1/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteFeatureRevisionRuleRampScheduleParams,
      body: V1Model.deleteFeatureRevisionRuleRampScheduleBody,
      response: {
        200: V1Model.deleteFeatureRevisionRuleRampScheduleResponse200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['feature-revisions'],
        summary: 'Remove ramp schedule from a rule',
        description:
          '**Deprecated.** Use [DELETE /v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule](#operation/deleteFeatureRevisionRuleRampScheduleV2) instead.\n\nRemoves a pending ramp schedule attached by the draft. If the rule currently has a live ramp schedule, a detach action is queued and applied at publish time.',
        operationId: 'deleteFeatureRevisionRuleRampSchedule',
      },
    },
  )
  .post('/v1/features/:id/revisions/:version/request-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionRequestReviewParams,
    body: V1Model.postFeatureRevisionRequestReviewBody,
    response: { 200: V1Model.postFeatureRevisionRequestReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Request review for a draft revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions/:version/request-review](#operation/postFeatureRevisionRequestReviewV2) instead.\n\nMoves the draft into the `pending-review` state and notifies reviewers.',
      operationId: 'postFeatureRevisionRequestReview',
    },
  })
  .post('/v1/features/:id/revisions/:version/submit-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionSubmitReviewParams,
    body: V1Model.postFeatureRevisionSubmitReviewBody,
    response: { 200: V1Model.postFeatureRevisionSubmitReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Submit a review on a draft revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions/:version/submit-review](#operation/postFeatureRevisionSubmitReviewV2) instead.\n\nSubmits an `approve`, `request-changes`, or `comment` review on the draft. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. Contributors cannot approve their own drafts, but may submit comments or request changes.\n\nWhen `action` is `approve` and the revision has `autoPublishOnApproval` enabled, the revision is automatically published after approval. Pass `skipAutoPublish: true` to approve without triggering auto-publish.',
      operationId: 'postFeatureRevisionSubmitReview',
    },
  })
  .get('/v1/features/:id/revisions/:version/merge-status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFeatureRevisionMergeStatusParams,
    response: { 200: V1Model.getFeatureRevisionMergeStatusResponse200 },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Get merge status for a draft revision',
      description:
        '**Deprecated.** Use [GET /v2/features/:id/revisions/:version/merge-status](#operation/getFeatureRevisionMergeStatusV2) instead.\n\nRuns a dry-run merge of the draft against the current live revision and returns any conflicts. Use this before publishing to preview changes and detect conflicting edits.',
      operationId: 'getFeatureRevisionMergeStatus',
    },
  })
  .post('/v1/features/:id/revisions/:version/rebase', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionRebaseParams,
    body: V1Model.postFeatureRevisionRebaseBody,
    response: { 200: V1Model.postFeatureRevisionRebaseResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Rebase a draft revision onto the current live version',
      description:
        "**Deprecated.** Use [POST /v2/features/:id/revisions/:version/rebase](#operation/postFeatureRevisionRebaseV2) instead.\n\nUpdates the draft's base revision to match the currently-live revision, applying the draft's changes on top. Supply `conflictResolutions` to resolve any conflicting fields.\n\n**Conflict key format changed for v1 clients.** The per-rule `envName.ruleId` keys used by older clients are no longer recognized. Valid keys: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, `rules.order`, and the blanket `rules` (applies one strategy to all rule-level conflicts). Unrecognized keys are ignored; unresolved conflicts respond with `409`.",
      operationId: 'postFeatureRevisionRebase',
    },
  })
  .post('/v1/features/:id/revisions/:version/publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionPublishParams,
    body: V1Model.postFeatureRevisionPublishBody,
    response: { 200: V1Model.postFeatureRevisionPublishResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Publish a draft revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions/:version/publish](#operation/postFeatureRevisionPublishV2) instead.\n\nPublishes the draft and makes its changes live. The caller needs Publish access for every affected environment. When approval is required, the draft must be approved unless the caller has Bypass draft approvals access.',
      operationId: 'postFeatureRevisionPublish',
    },
  })
  .post('/v1/features/:id/revisions/:version/discard', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionDiscardParams,
    response: { 200: V1Model.postFeatureRevisionDiscardResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Discard a draft revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions/:version/discard](#operation/postFeatureRevisionDiscardV2) instead.\n\nPermanently discards a draft revision. Only drafts (never published revisions) can be discarded. Any pending ramp actions staged on the draft are dropped.',
      operationId: 'postFeatureRevisionDiscard',
    },
  })
  .post('/v1/features/:id/revisions/:version/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFeatureRevisionRevertParams,
    body: V1Model.postFeatureRevisionRevertBody,
    response: { 200: V1Model.postFeatureRevisionRevertResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions'],
      summary: 'Revert the feature to a prior revision',
      description:
        '**Deprecated.** Use [POST /v2/features/:id/revisions/:version/revert](#operation/postFeatureRevisionRevertV2) instead.\n\nCreates a new draft (or immediately publishes) whose content matches the specified historical revision.',
      operationId: 'postFeatureRevisionRevert',
    },
  })
  .get('/v1/archetypes', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listArchetypesResponse200 },
    detail: {
      tags: ['archetypes'],
      summary: "Get the organization's archetypes",
      operationId: 'listArchetypes',
    },
  })
  .post('/v1/archetypes', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postArchetypeBody,
    response: { 200: V1Model.postArchetypeResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['archetypes'],
      summary: 'Create a single archetype',
      operationId: 'postArchetype',
    },
  })
  .get('/v1/archetypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getArchetypeParams,
    response: { 200: V1Model.getArchetypeResponse200 },
    detail: {
      tags: ['archetypes'],
      summary: 'Get a single archetype',
      operationId: 'getArchetype',
    },
  })
  .put('/v1/archetypes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putArchetypeParams,
    body: V1Model.putArchetypeBody,
    response: { 200: V1Model.putArchetypeResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['archetypes'],
      summary: 'Update a single archetype',
      operationId: 'putArchetype',
    },
  })
  .delete('/v1/archetypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteArchetypeParams,
    response: { 200: V1Model.deleteArchetypeResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['archetypes'],
      summary: 'Deletes a single archetype',
      operationId: 'deleteArchetype',
    },
  })
  .get('/v1/experiments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listExperimentsQuery,
    response: { 200: V1Model.listExperimentsResponse200 },
    detail: {
      tags: ['experiments'],
      summary: 'Get all experiments',
      operationId: 'listExperiments',
    },
  })
  .post('/v1/experiments', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postExperimentBody,
    response: { 200: V1Model.postExperimentResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['experiments'],
      summary: 'Create a single experiment',
      description:
        'Creates a new experiment.\n\n### Naming for human review\n\nKeep `name` short; put reasoning in `hypothesis` and context in `description`. `trackingKey` is sent with exposure events, so keep it short and stable.',
      operationId: 'postExperiment',
    },
  })
  .get('/v1/experiments/results', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listExperimentResultsQuery,
    response: { 200: V1Model.listExperimentResultsResponse200 },
    detail: {
      tags: ['experiments'],
      summary: 'Get latest results for many experiments',
      description:
        'Returns the latest non-dimension snapshot for each experiment matching the filters. Use this to scan results across a portfolio in one call.\n\nPagination semantics:\n- `total` is the count of experiments matching the filters.\n- `count` is the length of the returned `experimentResults` array.\n- Experiments without a completed snapshot are omitted from `experimentResults`, so `count` may be less than the page slice and a page may legitimately return `count: 0` while `hasMore: true`.\n- `hasMore` and `nextOffset` advance over experiments matching the filters, not over returned results.\n\nUse the per-experiment `GET /experiments/{id}/results` endpoint to inspect specific phases or dimensions.',
      operationId: 'listExperimentResults',
    },
  })
  .get('/v1/experiments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentParams,
    response: { 200: V1Model.getExperimentResponse200 },
    detail: {
      tags: ['experiments'],
      summary: 'Get a single experiment',
      operationId: 'getExperiment',
    },
  })
  .post('/v1/experiments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateExperimentParams,
    body: V1Model.updateExperimentBody,
    response: {
      200: V1Model.updateExperimentResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.updateExperimentResponse409,
    },
    detail: {
      tags: ['experiments'],
      summary: 'Update a single experiment',
      description:
        'Setting `status` from draft to running starts the experiment as `POST /experiments/{id}/start` does, judged on the experiment as this update leaves it, with `skipChecklist` in this body. Changing `archived` archives or unarchives it as `POST /experiments/{id}/archive` and `/unarchive` do.',
      operationId: 'updateExperiment',
    },
  })
  .delete('/v1/experiments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteExperimentParams,
    query: V1Model.deleteExperimentQuery,
    response: { 200: V1Model.deleteExperimentResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['experiments'],
      summary: 'Delete an experiment',
      description:
        'Archive first: a live experiment can only be deleted when the organization allows the REST API to bypass approval requirements. Linked Feature Flags lose their experiment rule unless `linkedChanges` is "materialize".',
      operationId: 'deleteExperiment',
    },
  })
  .get('/v1/experiments/:id/start-checklist', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentStartChecklistParams,
    response: { 200: V1Model.getExperimentStartChecklistResponse200 },
    detail: {
      tags: ['experiments'],
      summary: 'Get an experiment pre-launch checklist status',
      operationId: 'getExperimentStartChecklist',
    },
  })
  .get('/v1/experiments/:id/results', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentResultsParams,
    query: V1Model.getExperimentResultsQuery,
    response: { 200: V1Model.getExperimentResultsResponse200 },
    detail: {
      tags: ['experiments'],
      summary: 'Get results for an experiment',
      operationId: 'getExperimentResults',
    },
  })
  .post('/v1/experiments/:id/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExperimentArchiveParams,
    body: V1Model.postExperimentArchiveBody,
    response: { 200: V1Model.postExperimentArchiveResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['experiments'],
      summary: 'Archive an experiment',
      description:
        'An archived experiment leaves the SDK payload. Refused while a running experiment or a temporary rollout still serves through linked changes unless `linkedChanges` says what happens to them.',
      operationId: 'postExperimentArchive',
    },
  })
  .post('/v1/experiments/:id/unarchive', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExperimentUnarchiveParams,
    response: { 200: V1Model.postExperimentUnarchiveResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['experiments'],
      summary: 'Unarchive an experiment',
      operationId: 'postExperimentUnarchive',
    },
  })
  .post('/v1/experiments/:id/start', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExperimentStartParams,
    body: V1Model.postExperimentStartBody,
    response: {
      200: V1Model.postExperimentStartResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.postExperimentStartResponse409,
    },
    detail: {
      tags: ['experiments'],
      summary: 'Start/Stage an experiment',
      description:
        "Starts an experiment or stages it for a future start if a `statusUpdateSchedule` is set on the experiment. Both check the launch checklist that `GET /experiments/{id}/start-checklist` returns, as gates. An incomplete item refuses the start with `checklist_incomplete` unless `skipChecklist` is set; a linked Feature Flag blocker refuses it either way. The refusal lists each blocking gate in `gates`, with the flag or permission that gets past it and a route that resolves it. A linked Feature Flag draft that still needs approval, or a flag locked by a ramp, is bypassed automatically when the caller has Bypass draft approvals access for that flag or the organization enables the REST API approval bypass. A start reports what it got past in `bypassedGates` and the drafts it published in `publishedFeatureDrafts`; if a draft can't publish, for example because it needs a rebase, the start fails with `pending_draft_publish_failed` before any is published. A staged start carries the caller's Bypass draft approvals access to when it runs, for the drafts as they were when it was staged: if one has changed since, or the caller has lost that access, it needs approval like any other. The organization's REST API approval bypass doesn't carry to a staged start.",
      operationId: 'postExperimentStart',
    },
  })
  .post('/v1/experiments/:id/start-checklist/manual/complete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExperimentStartChecklistManualCompleteParams,
    body: V1Model.postExperimentStartChecklistManualCompleteBody,
    response: {
      200: V1Model.postExperimentStartChecklistManualCompleteResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['experiments'],
      summary: 'Mark manual pre-launch checklist items complete',
      operationId: 'postExperimentStartChecklistManualComplete',
    },
  })
  .post('/v1/experiments/:id/stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExperimentStopParams,
    body: V1Model.postExperimentStopBody,
    response: {
      200: V1Model.postExperimentStopResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.postExperimentStopResponse409,
    },
    detail: {
      tags: ['experiments'],
      summary: 'Stop an experiment',
      operationId: 'postExperimentStop',
    },
  })
  .put('/v1/experiments/:id/schedule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putExperimentScheduleParams,
    body: V1Model.putExperimentScheduleBody,
    response: {
      200: V1Model.putExperimentScheduleResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.putExperimentScheduleResponse409,
    },
    detail: {
      tags: ['experiments'],
      summary: "Set an experiment's schedule and shipping automation",
      description:
        "Full-replace of the experiment's scheduled start/end and end-of-experiment shipping automation. The body is the complete desired state: any omitted field is cleared (omit `startAt` to remove a scheduled start; send an empty body to clear the whole schedule). Provide either `stopAt` or `stopAfter`, not both; a relative `stopAfter` resolves to a concrete stop when the experiment starts. Setting a scheduled end (`stopAt` or `stopAfter`) requires a `scheduledStopPlan` (any mode, including `notify`). The scheduled end must be in the future: a `stopAt` (or a `stopAfter` that resolves) in the past is rejected — including one whose end date has already passed and been acted on, so changing the plan after a soft end requires committing to a new end date. Auto-ship shipping requires the Decision Framework.",
      operationId: 'putExperimentSchedule',
    },
  })
  .post('/v1/experiments/:id/modify-temporary-rollout', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExperimentModifyTemporaryRolloutParams,
    body: V1Model.postExperimentModifyTemporaryRolloutBody,
    response: {
      200: V1Model.postExperimentModifyTemporaryRolloutResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.postExperimentModifyTemporaryRolloutResponse409,
    },
    detail: {
      tags: ['experiments'],
      summary: 'Modify temporary rollout status for a stopped experiment',
      operationId: 'postExperimentModifyTemporaryRollout',
    },
  })
  .post('/v1/experiments/:id/snapshot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExperimentSnapshotParams,
    body: V1Model.postExperimentSnapshotBody,
    response: {
      200: V1Model.postExperimentSnapshotResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.postExperimentSnapshotResponse409,
    },
    detail: {
      tags: ['experiments', 'snapshots'],
      summary: 'Create Experiment Snapshot',
      operationId: 'postExperimentSnapshot',
    },
  })
  .post('/v1/experiments/:id/variation/:variationId/screenshot/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postVariationImageUploadParams,
    body: V1Model.postVariationImageUploadBody,
    response: { 200: V1Model.postVariationImageUploadResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['experiments'],
      summary: 'Upload a variation screenshot',
      operationId: 'postVariationImageUpload',
    },
  })
  .delete('/v1/experiments/:id/variation/:variationId/screenshot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteVariationScreenshotParams,
    body: V1Model.deleteVariationScreenshotBody,
    response: { 200: V1Model.deleteVariationScreenshotResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['experiments'],
      summary: 'Delete a variation screenshot',
      operationId: 'deleteVariationScreenshot',
    },
  })
  .get('/v1/experiment-names', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getExperimentNamesQuery,
    response: { 200: V1Model.getExperimentNamesResponse200 },
    detail: {
      tags: ['experiments'],
      summary: 'Get a list of experiments with names and ids',
      operationId: 'getExperimentNames',
    },
  })
  .post('/v1/experiments/:id/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExperimentCommentParams,
    body: V1Model.postExperimentCommentBody,
    response: { 200: V1Model.postExperimentCommentResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['experiments'],
      summary: 'Post a comment on an experiment',
      description:
        "Adds a new comment to an experiment's discussion thread, credited to the person behind the request. Needs a personal access token, or an organization API key that assumes a named member's role.",
      operationId: 'postExperimentComment',
    },
  })
  .get('/v1/experiments/:id/visual-changesets', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listVisualChangesetsParams,
    response: { 200: V1Model.listVisualChangesetsResponse200 },
    detail: {
      tags: ['visual-changesets'],
      summary: 'Get all visual changesets',
      operationId: 'listVisualChangesets',
    },
  })
  .post('/v1/experiments/:id/visual-changesets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postVisualChangesetsParams,
    body: V1Model.postVisualChangesetsBody,
    response: { 200: V1Model.postVisualChangesetsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['visual-changesets'],
      summary: 'Create a visual changeset for an experiment',
      operationId: 'postVisualChangesets',
    },
  })
  .get('/v1/contextual-bandits/:id/current', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContextualBanditCurrentWeightsParams,
    response: { 200: V1Model.getContextualBanditCurrentWeightsResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Get current Contextual Bandit leaf weights and latest event',
      operationId: 'getContextualBanditCurrentWeights',
    },
  })
  .get('/v1/contextual-bandits/:id/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listContextualBanditSnapshotsParams,
    query: V1Model.listContextualBanditSnapshotsQuery,
    response: { 200: V1Model.listContextualBanditSnapshotsResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'List Contextual Bandit snapshots',
      operationId: 'listContextualBanditSnapshots',
    },
  })
  .get('/v1/contextual-bandits/:id/snapshots/:snapshotId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContextualBanditSnapshotParams,
    response: { 200: V1Model.getContextualBanditSnapshotResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Get a single Contextual Bandit snapshot',
      operationId: 'getContextualBanditSnapshot',
    },
  })
  .get('/v1/contextual-bandits/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listContextualBanditEventsParams,
    query: V1Model.listContextualBanditEventsQuery,
    response: { 200: V1Model.listContextualBanditEventsResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'List Contextual Bandit weight-update events',
      operationId: 'listContextualBanditEvents',
    },
  })
  .get('/v1/contextual-bandits/:id/events/:eventId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContextualBanditEventParams,
    response: { 200: V1Model.getContextualBanditEventResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Get a single Contextual Bandit weight-update event',
      operationId: 'getContextualBanditEvent',
    },
  })
  .get('/v1/contextual-bandits/:id/results', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContextualBanditResultsParams,
    response: { 200: V1Model.getContextualBanditResultsResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Get latest Contextual Bandit results',
      description:
        'Returns the latest contextual-bandit stats engine output (per-context responses tagged with their leaf, the per-leaf targeting conditions, and per-leaf aggregated stats), the overall (marginal) variation weights across all contexts, the health checks (traffic, SRM, multiple exposures) computed by that same run, and the status of the most recent snapshot run for the contextual bandit. Same payload the GrowthBook UI uses to render the contextual bandit results and health tabs.',
      operationId: 'getContextualBanditResults',
    },
  })
  .get('/v1/contextual-bandits/:id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContextualBanditStatusParams,
    response: { 200: V1Model.getContextualBanditStatusResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Get Contextual Bandit run status',
      description:
        'Returns just the status of the most recent snapshot run for the contextual bandit (id, status, queries, timestamps). A lightweight alternative to the full results endpoint, intended for polling while a run is in progress.',
      operationId: 'getContextualBanditStatus',
    },
  })
  .get('/v1/contextual-bandits/:id/linked-features', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContextualBanditLinkedFeaturesParams,
    response: { 200: V1Model.getContextualBanditLinkedFeaturesResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Get features linked to a Contextual Bandit',
      description:
        "Returns the features that reference this contextual bandit via a `contextual-bandit-ref` rule, enriched with each feature's live/draft state, per-environment rule state, and variation values. Same payload the GrowthBook UI uses to render the Linked Features section.",
      operationId: 'getContextualBanditLinkedFeatures',
    },
  })
  .put('/v1/contextual-bandits/:id/linked-feature/:featureId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateContextualBanditLinkedFeatureParams,
    body: V1Model.updateContextualBanditLinkedFeatureBody,
    response: {
      200: V1Model.updateContextualBanditLinkedFeatureResponse200,
      202: 'ConfirmationHeld',
      422: V1Model.updateContextualBanditLinkedFeatureResponse422,
    },
    detail: {
      tags: ['ContextualBandits'],
      summary: "Replace a Contextual Bandit's rule on a linked feature",
      description:
        "Replaces every `contextual-bandit-ref` rule pointing at this contextual bandit on the feature, keeping each rule's id and position in the rule list. Every field is replaced, so omitted optional fields revert to their defaults. Returns a 400 when the feature has no such rule on the target revision, or when it has several that are not identical to each other. The change lands in a draft revision that auto-publishes when the contextual bandit starts, unless `autoPublish` is set. Targeting (condition, Saved Groups, prerequisites, coverage) is inherited from the contextual bandit and cannot be set on the rule.",
      operationId: 'updateContextualBanditLinkedFeature',
    },
  })
  .post('/v1/contextual-bandits/:id/linked-feature/:featureId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addContextualBanditLinkedFeatureParams,
    body: V1Model.addContextualBanditLinkedFeatureBody,
    response: {
      200: V1Model.addContextualBanditLinkedFeatureResponse200,
      202: 'ConfirmationHeld',
      422: V1Model.addContextualBanditLinkedFeatureResponse422,
    },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Link a feature to a Contextual Bandit',
      description:
        "Adds a `contextual-bandit-ref` rule to the bottom of the feature's rule list and links the feature to this contextual bandit. The rule lands in a draft revision that auto-publishes when the contextual bandit starts, unless `autoPublish` is set. Targeting (condition, Saved Groups, prerequisites, coverage) is inherited from the contextual bandit and cannot be set on the rule.",
      operationId: 'addContextualBanditLinkedFeature',
    },
  })
  .delete('/v1/contextual-bandits/:id/linked-feature/:featureId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteContextualBanditLinkedFeatureParams,
    query: V1Model.deleteContextualBanditLinkedFeatureQuery,
    response: {
      200: V1Model.deleteContextualBanditLinkedFeatureResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Unlink a feature from a Contextual Bandit',
      description:
        "Removes every `contextual-bandit-ref` rule pointing at this contextual bandit from the feature and drops the feature from the bandit's linked-feature list. The rule removal lands in a draft revision unless `autoPublish` is set. When the feature has no such rule left, only the linkage is cleared.",
      operationId: 'deleteContextualBanditLinkedFeature',
    },
  })
  .get('/v1/snapshots/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentSnapshotParams,
    response: { 200: V1Model.getExperimentSnapshotResponse200 },
    detail: {
      tags: ['snapshots'],
      summary: 'Get an experiment snapshot status',
      operationId: 'getExperimentSnapshot',
    },
  })
  .get('/v1/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listMetricsQuery,
    response: { 200: V1Model.listMetricsResponse200 },
    detail: { tags: ['metrics'], summary: 'Get all metrics', operationId: 'listMetrics' },
  })
  .post('/v1/metrics', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postMetricBody,
    response: { 200: V1Model.postMetricResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['metrics'], summary: 'Create a single metric', operationId: 'postMetric' },
  })
  .get('/v1/metrics/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMetricParams,
    response: { 200: V1Model.getMetricResponse200 },
    detail: { tags: ['metrics'], summary: 'Get a single metric', operationId: 'getMetric' },
  })
  .put('/v1/metrics/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putMetricParams,
    body: V1Model.putMetricBody,
    response: { 200: V1Model.putMetricResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['metrics'], summary: 'Update a metric', operationId: 'putMetric' },
  })
  .delete('/v1/metrics/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteMetricParams,
    response: { 200: V1Model.deleteMetricResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['metrics'], summary: 'Deletes a metric', operationId: 'deleteMetric' },
  })
  .get('/v1/metrics/:id/experiments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listMetricExperimentsParams,
    query: V1Model.listMetricExperimentsQuery,
    response: { 200: V1Model.listMetricExperimentsResponse200 },
    detail: {
      tags: ['metrics'],
      summary: 'Get results for all experiments that use a metric',
      description:
        'Returns, for each experiment that uses the given metric (directly or via a metric group), the per-variation results for that metric from the latest snapshot. Supports the same filtering as the experiment list views via a raw search string or structured query params. Note: at most the 1000 most recent experiments using the metric are considered; filters and pagination are applied within that set, so results may be incomplete for metrics used by more than 1000 experiments.',
      operationId: 'listMetricExperiments',
    },
  })
  .get('/v1/usage/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getMetricUsageQuery,
    response: { 200: V1Model.getMetricUsageResponse200 },
    detail: {
      tags: ['usage'],
      summary: 'Get metric usage across experiments',
      description:
        'Returns usage information for one or more legacy or fact metrics, showing which experiments use each metric\nand some usage statistics. If a metric is part of a metric group, then usage of that metric group counts as\nusage of all metrics in the group. Warning: only includes experiments that you have access to! If you do not have admin\naccess or read access to experiments across all projects, this endpoint may not return the latest usage data across\nall experiments. \n',
      operationId: 'getMetricUsage',
    },
  })
  .get('/v1/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSegmentsQuery,
    response: { 200: V1Model.listSegmentsResponse200 },
    detail: { tags: ['segments'], summary: 'Get all segments', operationId: 'listSegments' },
  })
  .post('/v1/segments', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSegmentBody,
    response: { 200: V1Model.postSegmentResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['segments'], summary: 'Create a single segment', operationId: 'postSegment' },
  })
  .get('/v1/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSegmentParams,
    response: { 200: V1Model.getSegmentResponse200 },
    detail: { tags: ['segments'], summary: 'Get a single segment', operationId: 'getSegment' },
  })
  .post('/v1/segments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateSegmentParams,
    body: V1Model.updateSegmentBody,
    response: { 200: V1Model.updateSegmentResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['segments'],
      summary: 'Update a single segment',
      operationId: 'updateSegment',
    },
  })
  .delete('/v1/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSegmentParams,
    response: { 200: V1Model.deleteSegmentResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['segments'],
      summary: 'Deletes a single segment',
      operationId: 'deleteSegment',
    },
  })
  .get('/v1/dimensions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listDimensionsQuery,
    response: { 200: V1Model.listDimensionsResponse200 },
    detail: { tags: ['dimensions'], summary: 'Get all dimensions', operationId: 'listDimensions' },
  })
  .post('/v1/dimensions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postDimensionBody,
    response: { 200: V1Model.postDimensionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['dimensions'],
      summary: 'Create a single dimension',
      operationId: 'postDimension',
    },
  })
  .get('/v1/dimensions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDimensionParams,
    response: { 200: V1Model.getDimensionResponse200 },
    detail: {
      tags: ['dimensions'],
      summary: 'Get a single dimension',
      operationId: 'getDimension',
    },
  })
  .post('/v1/dimensions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDimensionParams,
    body: V1Model.updateDimensionBody,
    response: { 200: V1Model.updateDimensionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['dimensions'],
      summary: 'Update a single dimension',
      operationId: 'updateDimension',
    },
  })
  .delete('/v1/dimensions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDimensionParams,
    response: { 200: V1Model.deleteDimensionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['dimensions'],
      summary: 'Deletes a single dimension',
      operationId: 'deleteDimension',
    },
  })
  .get('/v1/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listProjectsQuery,
    response: { 200: V1Model.listProjectsResponse200 },
    detail: { tags: ['projects'], summary: 'Get all projects', operationId: 'listProjects' },
  })
  .post('/v1/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postProjectBody,
    response: { 200: V1Model.postProjectResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['projects'], summary: 'Create a single project', operationId: 'postProject' },
  })
  .get('/v1/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectParams,
    response: { 200: V1Model.getProjectResponse200 },
    detail: { tags: ['projects'], summary: 'Get a single project', operationId: 'getProject' },
  })
  .put('/v1/projects/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putProjectParams,
    body: V1Model.putProjectBody,
    response: { 200: V1Model.putProjectResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['projects'], summary: 'Edit a single project', operationId: 'putProject' },
  })
  .delete('/v1/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteProjectParams,
    response: { 200: V1Model.deleteProjectResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['projects'],
      summary: 'Deletes a single project',
      operationId: 'deleteProject',
    },
  })
  .get('/v1/environments', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listEnvironmentsResponse200 },
    detail: {
      tags: ['environments'],
      summary: "Get the organization's environments",
      operationId: 'listEnvironments',
    },
  })
  .post('/v1/environments', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postEnvironmentBody,
    response: { 200: V1Model.postEnvironmentResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['environments'],
      summary: 'Create a new environment',
      operationId: 'postEnvironment',
    },
  })
  .put('/v1/environments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putEnvironmentParams,
    body: V1Model.putEnvironmentBody,
    response: { 200: V1Model.putEnvironmentResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['environments'],
      summary: 'Update an environment',
      operationId: 'putEnvironment',
    },
  })
  .delete('/v1/environments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteEnvironmentParams,
    response: { 200: V1Model.deleteEnvironmentResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['environments'],
      summary: 'Deletes a single environment',
      operationId: 'deleteEnvironment',
    },
  })
  .get('/v1/attributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAttributesQuery,
    response: { 200: V1Model.listAttributesResponse200 },
    detail: {
      tags: ['attributes'],
      summary: "Get the organization's attributes",
      operationId: 'listAttributes',
    },
  })
  .post('/v1/attributes', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postAttributeBody,
    response: { 200: V1Model.postAttributeResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['attributes'],
      summary: 'Create a new attribute',
      operationId: 'postAttribute',
    },
  })
  .put('/v1/attributes/:property', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putAttributeParams,
    body: V1Model.putAttributeBody,
    response: { 200: V1Model.putAttributeResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['attributes'], summary: 'Update an attribute', operationId: 'putAttribute' },
  })
  .delete('/v1/attributes/:property', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAttributeParams,
    response: { 200: V1Model.deleteAttributeResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['attributes'],
      summary: 'Deletes a single attribute',
      operationId: 'deleteAttribute',
    },
  })
  .get('/v1/sdk-connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSdkConnectionsQuery,
    response: { 200: V1Model.listSdkConnectionsResponse200 },
    detail: {
      tags: ['sdk-connections'],
      summary: 'Get all sdk connections',
      operationId: 'listSdkConnections',
    },
  })
  .post('/v1/sdk-connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSdkConnectionBody,
    response: { 200: V1Model.postSdkConnectionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connections'],
      summary: 'Create a single sdk connection',
      operationId: 'postSdkConnection',
    },
  })
  .get('/v1/sdk-connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSdkConnectionParams,
    response: { 200: V1Model.getSdkConnectionResponse200 },
    detail: {
      tags: ['sdk-connections'],
      summary: 'Get a single sdk connection',
      operationId: 'getSdkConnection',
    },
  })
  .put('/v1/sdk-connections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSdkConnectionParams,
    body: V1Model.putSdkConnectionBody,
    response: { 200: V1Model.putSdkConnectionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connections'],
      summary: 'Update a single sdk connection',
      description:
        "Applies the change immediately and records it as a published revision, so it appears in the connection's history. When the organization requires approvals for this connection's Projects and environment, stage the change in a draft revision instead (`PUT /sdk-connections-revisions/{id}/new/settings`), or pass `bypassApproval`. Set `archived` to archive or restore the connection.",
      operationId: 'putSdkConnection',
    },
  })
  .delete('/v1/sdk-connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSdkConnectionParams,
    response: { 200: V1Model.deleteSdkConnectionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connections'],
      summary: 'Deletes a single SDK connection',
      description:
        "Deletes an archived SDK Connection. Archive a live one first (`PUT /sdk-connections/{id}` with `archived: true`, or in a draft revision when the organization requires approvals for it), then delete it. A live connection deletes in one step only when the organization enables 'REST API always bypasses approval requirements'.",
      operationId: 'deleteSdkConnection',
    },
  })
  .get('/v1/sdk-connections/lookup/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.lookupSdkConnectionByKeyParams,
    response: { 200: V1Model.lookupSdkConnectionByKeyResponse200 },
    detail: {
      tags: ['sdk-connections'],
      summary: 'Find a single sdk connection by its key',
      operationId: 'lookupSdkConnectionByKey',
    },
  })
  .get('/v1/sdk-connections-revisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSdkConnectionRevisionsQuery,
    response: { 200: V1Model.listSdkConnectionRevisionsResponse200 },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'List SDK Connection revisions across the organization',
      description:
        'Returns revisions across every SDK Connection the caller can read, newest first. Use `status=open` to find the drafts waiting on a review or a publish.',
      operationId: 'listSdkConnectionRevisions',
    },
  })
  .get('/v1/sdk-connections-revisions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSdkConnectionRevisionsParams,
    query: V1Model.getSdkConnectionRevisionsQuery,
    response: { 200: V1Model.getSdkConnectionRevisionsResponse200 },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'List revisions for an SDK Connection',
      description:
        "Returns this SDK Connection's revisions, newest first: its drafts and its published history.",
      operationId: 'getSdkConnectionRevisions',
    },
  })
  .post('/v1/sdk-connections-revisions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionParams,
    body: V1Model.postSdkConnectionRevisionBody,
    response: { 200: V1Model.postSdkConnectionRevisionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Create a draft revision',
      description:
        'Creates an empty draft from the live SDK Connection. The edit endpoints also create one when called with `version: "new"`.',
      operationId: 'postSdkConnectionRevision',
    },
  })
  .get('/v1/sdk-connections-revisions/:id/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSdkConnectionRevisionLatestParams,
    query: V1Model.getSdkConnectionRevisionLatestQuery,
    response: { 200: V1Model.getSdkConnectionRevisionLatestResponse200 },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Get the most recent active draft revision',
      description:
        'Returns the most recently updated open (non-merged, non-discarded) revision. Returns 404 if there is none. Pass `mine=true` to restrict to drafts authored by the calling user.',
      operationId: 'getSdkConnectionRevisionLatest',
    },
  })
  .get('/v1/sdk-connections-revisions/:id/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSdkConnectionRevisionParams,
    response: { 200: V1Model.getSdkConnectionRevisionResponse200 },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Get a single SDK Connection revision',
      description:
        'Returns one revision: the settings and webhooks it started from, the ones it proposes, its reviews, and its activity.',
      operationId: 'getSdkConnectionRevision',
    },
  })
  .get('/v1/sdk-connections-revisions/:id/:version/merge-status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSdkConnectionRevisionMergeStatusParams,
    response: { 200: V1Model.getSdkConnectionRevisionMergeStatusResponse200 },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Get merge status for a draft revision',
      description:
        'Dry-runs a merge of the draft into the live SDK Connection and returns any conflicts. A draft whose base is out of date can be brought up to date with `rebase`.',
      operationId: 'getSdkConnectionRevisionMergeStatus',
    },
  })
  .put('/v1/sdk-connections-revisions/:id/:version/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSdkConnectionRevisionSettingsParams,
    body: V1Model.putSdkConnectionRevisionSettingsBody,
    response: { 200: V1Model.putSdkConnectionRevisionSettingsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Update SDK Connection settings in a draft revision',
      description:
        'Stages settings changes on the draft. Takes the same fields as `PUT /sdk-connections/{id}`, and only the fields sent are changed. Pass `version: "new"` to create the draft. Nothing changes on the live SDK Connection until the revision is published.',
      operationId: 'putSdkConnectionRevisionSettings',
    },
  })
  .put('/v1/sdk-connections-revisions/:id/:version/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSdkConnectionRevisionArchiveParams,
    body: V1Model.putSdkConnectionRevisionArchiveBody,
    response: { 200: V1Model.putSdkConnectionRevisionArchiveResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Stage an archive or restore in a draft revision',
      description:
        'Stages archiving (`true`) or restoring (`false`) the SDK Connection. Pass `version: "new"` to create the draft. An archived connection serves no payload, and can be deleted once the archive is published.',
      operationId: 'putSdkConnectionRevisionArchive',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionWebhookParams,
    body: V1Model.postSdkConnectionRevisionWebhookBody,
    response: { 200: V1Model.postSdkConnectionRevisionWebhookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Add a webhook in a draft revision',
      description:
        'Stages a new webhook on the draft. Its id is in the returned revision\'s `proposedSdkWebhooks`. Pass `version: "new"` to create the draft.',
      operationId: 'postSdkConnectionRevisionWebhook',
    },
  })
  .put('/v1/sdk-connections-revisions/:id/:version/webhooks/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSdkConnectionRevisionWebhookParams,
    body: V1Model.putSdkConnectionRevisionWebhookBody,
    response: { 200: V1Model.putSdkConnectionRevisionWebhookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Update a webhook in a draft revision',
      description:
        'Stages changes to one of the draft\'s webhooks. Only the fields sent are changed. Pass `version: "new"` to create the draft.',
      operationId: 'putSdkConnectionRevisionWebhook',
    },
  })
  .delete(
    '/v1/sdk-connections-revisions/:id/:version/webhooks/:webhookId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteSdkConnectionRevisionWebhookParams,
      body: V1Model.deleteSdkConnectionRevisionWebhookBody,
      response: {
        200: V1Model.deleteSdkConnectionRevisionWebhookResponse200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['sdk-connection-revisions'],
        summary: 'Remove a webhook in a draft revision',
        description:
          'Stages removing one of the SDK Connection\'s webhooks. Pass `version: "new"` to create the draft.',
        operationId: 'deleteSdkConnectionRevisionWebhook',
      },
    },
  )
  .post('/v1/sdk-connections-revisions/:id/:version/request-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionRequestReviewParams,
    body: V1Model.postSdkConnectionRevisionRequestReviewBody,
    response: {
      200: V1Model.postSdkConnectionRevisionRequestReviewResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Request review for a draft revision',
      description:
        'Moves the draft into `pending-review`. Set `autoPublishOnApproval` to publish it the moment it is approved; that needs the organization to allow it and the caller to be able to publish the change.',
      operationId: 'postSdkConnectionRevisionRequestReview',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/submit-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionSubmitReviewParams,
    body: V1Model.postSdkConnectionRevisionSubmitReviewBody,
    response: {
      200: V1Model.postSdkConnectionRevisionSubmitReviewResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Submit a review on a draft revision',
      description:
        'Submits an `approve`, `request-changes`, or `comment` review. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. When the approval publishes a revision set to publish on approval, the response has `autoPublished: true`; pass `skipAutoPublish: true` to approve without publishing.',
      operationId: 'postSdkConnectionRevisionSubmitReview',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/recall-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionRecallReviewParams,
    body: V1Model.postSdkConnectionRevisionRecallReviewBody,
    response: {
      200: V1Model.postSdkConnectionRevisionRecallReviewResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Recall a review request',
      description:
        'Returns a revision in review to `draft`, clearing its reviews and any publish-on-approval.',
      operationId: 'postSdkConnectionRevisionRecallReview',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/undo-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionUndoReviewParams,
    body: V1Model.postSdkConnectionRevisionUndoReviewBody,
    response: {
      200: V1Model.postSdkConnectionRevisionUndoReviewResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Retract your own review verdict',
      description:
        "Retracts the calling user's own `approve` or `request-changes` verdict. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created.",
      operationId: 'postSdkConnectionRevisionUndoReview',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/reopen', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionReopenParams,
    body: V1Model.postSdkConnectionRevisionReopenBody,
    response: { 200: V1Model.postSdkConnectionRevisionReopenResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Reopen a discarded revision',
      description: 'Returns a discarded revision to `draft`.',
      operationId: 'postSdkConnectionRevisionReopen',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/schedule-publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionSchedulePublishParams,
    body: V1Model.postSdkConnectionRevisionSchedulePublishBody,
    response: {
      200: V1Model.postSdkConnectionRevisionSchedulePublishResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Schedule (or cancel) a deferred publish',
      description:
        'Sets a revision to publish at a future time, or cancels that with `null`. Requires the `scheduled-revisions` commercial feature. A draft that still requires approval must request review first, unless the caller can bypass approval and passes `bypassApproval`.',
      operationId: 'postSdkConnectionRevisionSchedulePublish',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/rebase', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionRebaseParams,
    body: V1Model.postSdkConnectionRevisionRebaseBody,
    response: { 200: V1Model.postSdkConnectionRevisionRebaseResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Rebase a draft revision onto the live SDK Connection',
      description:
        "Moves the draft's base to the live state, keeping its changes on top. For each conflicting field (`sdkConnection` or `sdkWebhooks`), `conflictResolutions` picks `overwrite` (the draft's value) or `discard` (the live value).",
      operationId: 'postSdkConnectionRevisionRebase',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionPublishParams,
    body: V1Model.postSdkConnectionRevisionPublishBody,
    response: { 200: V1Model.postSdkConnectionRevisionPublishResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Publish a draft revision',
      description:
        "Applies the draft's changes to the live SDK Connection and its webhooks. When approval is required, the draft must be approved unless the caller has Bypass draft approvals access. A 422 response lists every blocking gate and how to resolve it.",
      operationId: 'postSdkConnectionRevisionPublish',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/discard', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionDiscardParams,
    body: V1Model.postSdkConnectionRevisionDiscardBody,
    response: { 200: V1Model.postSdkConnectionRevisionDiscardResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Discard a draft revision',
      description: 'Abandons an open draft. A published or already discarded revision is refused.',
      operationId: 'postSdkConnectionRevisionDiscard',
    },
  })
  .post('/v1/sdk-connections-revisions/:id/:version/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionRevisionRevertParams,
    body: V1Model.postSdkConnectionRevisionRevertBody,
    response: { 200: V1Model.postSdkConnectionRevisionRevertResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['sdk-connection-revisions'],
      summary: 'Revert the SDK Connection to a prior revision',
      description:
        'Restores the settings and webhooks a published revision left the SDK Connection with. Creates a draft by default, or applies it now with `strategy: "publish"`. Whether the connection is archived is not restored. A webhook the revert brings back is recreated with a new signing key. When the revert is applied at once, its id is listed in `recreatedWebhookIds`.',
      operationId: 'postSdkConnectionRevisionRevert',
    },
  })
  .get('/v1/data-sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listDataSourcesQuery,
    response: { 200: V1Model.listDataSourcesResponse200 },
    detail: {
      tags: ['data-sources'],
      summary: 'Get all data sources',
      operationId: 'listDataSources',
    },
  })
  .post('/v1/data-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postDataSourceBody,
    response: { 200: V1Model.postDataSourceResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['data-sources'],
      summary: 'Create a data source',
      description:
        'Tests the connection and validates each assignment query against the warehouse before saving. The Managed Warehouse, Google Analytics and Event Forwarders are set up in the app.',
      operationId: 'postDataSource',
    },
  })
  .get('/v1/data-sources/:dataSourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDataSourceParams,
    response: { 200: V1Model.getDataSourceResponse200 },
    detail: {
      tags: ['data-sources'],
      summary: 'Get a single data source',
      operationId: 'getDataSource',
    },
  })
  .post('/v1/data-sources/:dataSourceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDataSourceParams,
    body: V1Model.updateDataSourceBody,
    response: { 200: V1Model.updateDataSourceResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['data-sources'],
      summary: 'Update a data source',
      description:
        'Fields left out keep their current values. To clear one, send an explicit empty value (`[]`, `""` or `false`). Connection settings are changed in the app.',
      operationId: 'updateDataSource',
    },
  })
  .delete('/v1/data-sources/:dataSourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDataSourceParams,
    response: { 200: V1Model.deleteDataSourceResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['data-sources'],
      summary: 'Delete a data source',
      description:
        "Refused while it's the organization default, metrics, fact metrics, fact tables, segments or dimensions still use it, or it has an Event Forwarder.",
      operationId: 'deleteDataSource',
    },
  })
  .get('/v1/data-sources/:dataSourceId/information-schema', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInformationSchemaParams,
    response: { 200: V1Model.getInformationSchemaResponse200 },
    detail: {
      tags: ['data-sources'],
      summary: "Get a Data Source's Information Schema",
      description:
        'Returns cached database schema metadata for a data source, including databases, schemas, and tables. The information schema is automatically created when a SQL-based data source is added. Not all data source types support information schemas.',
      operationId: 'getInformationSchema',
    },
  })
  .post('/v1/data-sources/:dataSourceId/information-schema/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postDataSourceInformationSchemaRefreshParams,
    response: {
      200: V1Model.postDataSourceInformationSchemaRefreshResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['data-sources'],
      summary: "Refresh a data source's information schema",
      description:
        "Queues a background job that re-reads the warehouse's tables, creating the schema if there isn't one yet. A table already read before is only re-read when its column count changed; refresh it on its own to pick up renamed or retyped columns.",
      operationId: 'postDataSourceInformationSchemaRefresh',
    },
  })
  .post('/v1/data-sources/:dataSourceId/sql/search-tables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.searchWarehouseTablesParams,
    body: V1Model.searchWarehouseTablesBody,
    response: { 200: V1Model.searchWarehouseTablesResponse200 },
    detail: {
      tags: ['data-sources'],
      summary: 'Search warehouse tables',
      operationId: 'searchWarehouseTables',
    },
  })
  .post('/v1/data-sources/:dataSourceId/sql/table-schema', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWarehouseTableSchemaParams,
    body: V1Model.getWarehouseTableSchemaBody,
    response: { 200: V1Model.getWarehouseTableSchemaResponse200 },
    detail: {
      tags: ['data-sources'],
      summary: 'Get warehouse table schemas',
      operationId: 'getWarehouseTableSchema',
    },
  })
  .post('/v1/data-sources/:dataSourceId/sql/preview-values', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.previewWarehouseColumnValuesParams,
    body: V1Model.previewWarehouseColumnValuesBody,
    response: { 200: V1Model.previewWarehouseColumnValuesResponse200 },
    detail: {
      tags: ['data-sources'],
      summary: 'Preview distinct column values',
      operationId: 'previewWarehouseColumnValues',
    },
  })
  .post('/v1/data-sources/:dataSourceId/sql/run-query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.runSqlQueryParams,
    body: V1Model.runSqlQueryBody,
    response: { 200: V1Model.runSqlQueryResponse200 },
    detail: {
      tags: ['data-sources'],
      summary: 'Execute a read-only SQL query',
      operationId: 'runSqlQuery',
    },
  })
  .get('/v1/visual-changesets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVisualChangesetParams,
    query: V1Model.getVisualChangesetQuery,
    response: { 200: V1Model.getVisualChangesetResponse200 },
    detail: {
      tags: ['visual-changesets'],
      summary: 'Get a single visual changeset',
      operationId: 'getVisualChangeset',
    },
  })
  .put('/v1/visual-changesets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putVisualChangesetParams,
    body: V1Model.putVisualChangesetBody,
    response: { 200: V1Model.putVisualChangesetResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['visual-changesets'],
      summary: 'Update a visual changeset',
      operationId: 'putVisualChangeset',
    },
  })
  .post('/v1/visual-changesets/:id/visual-change', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postVisualChangeParams,
    body: V1Model.postVisualChangeBody,
    response: { 200: V1Model.postVisualChangeResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['visual-changesets'],
      summary: 'Create a visual change for a visual changeset',
      operationId: 'postVisualChange',
    },
  })
  .put('/v1/visual-changesets/:id/visual-change/:visualChangeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putVisualChangeParams,
    body: V1Model.putVisualChangeBody,
    response: { 200: V1Model.putVisualChangeResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['visual-changesets'],
      summary: 'Update a visual change for a visual changeset',
      operationId: 'putVisualChange',
    },
  })
  .get('/v1/saved-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSavedGroupsQuery,
    response: { 200: V1Model.listSavedGroupsResponse200 },
    detail: {
      tags: ['saved-groups'],
      summary: 'Get all saved group',
      operationId: 'listSavedGroups',
    },
  })
  .post('/v1/saved-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSavedGroupBody,
    response: { 200: V1Model.postSavedGroupResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Create a single saved group',
      operationId: 'postSavedGroup',
    },
  })
  .get('/v1/saved-groups-revisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSavedGroupRevisionsQuery,
    response: { 200: V1Model.listSavedGroupRevisionsResponse200 },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'List saved-group revisions across the organization',
      description:
        "Returns a paginated list of revisions across all saved groups in the organization, sorted newest-first. Optionally filtered by saved group, status, author, or the calling user's involvement.",
      operationId: 'listSavedGroupRevisions',
    },
  })
  .get('/v1/saved-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSavedGroupParams,
    response: { 200: V1Model.getSavedGroupResponse200 },
    detail: {
      tags: ['saved-groups'],
      summary: 'Get a single saved group',
      operationId: 'getSavedGroup',
    },
  })
  .post('/v1/saved-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateSavedGroupParams,
    body: V1Model.updateSavedGroupBody,
    response: { 200: V1Model.updateSavedGroupResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Partially update a single saved group',
      description:
        'Applies the change immediately and records it as a published revision, so it appears in history and fires revision webhooks. When the organization requires approvals, open a draft instead or pass `bypassApproval` with the bypass permission.',
      operationId: 'updateSavedGroup',
    },
  })
  .delete('/v1/saved-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSavedGroupParams,
    response: { 200: V1Model.deleteSavedGroupResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Deletes a single saved group',
      operationId: 'deleteSavedGroup',
    },
  })
  .post('/v1/saved-groups/:id/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveSavedGroupParams,
    body: V1Model.archiveSavedGroupBody,
    response: { 200: V1Model.archiveSavedGroupResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Archive a single saved group',
      description:
        'Archives a Saved Group. If it is still referenced by a Feature Flag, experiment, or another Saved Group, the API returns 422 with the affected references. Send `"ignoreWarnings": true` to acknowledge those references and continue. When approval is required, create and publish an archive revision instead, or use a caller with Bypass draft approvals access. A successful response lists any skipped gates in `bypassedGates`.',
      operationId: 'archiveSavedGroup',
    },
  })
  .post('/v1/saved-groups/:id/unarchive', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveSavedGroupParams,
    response: { 200: V1Model.unarchiveSavedGroupResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Unarchive a single saved group',
      description:
        'Unarchives a Saved Group. When approval is required, create and publish an unarchive revision instead, or use a caller with Bypass draft approvals access. A successful response lists any skipped gates in `bypassedGates`.',
      operationId: 'unarchiveSavedGroup',
    },
  })
  .get('/v1/saved-groups/:id/references', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSavedGroupReferencesParams,
    response: { 200: 'SavedGroupReferences' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Get features, experiments, and saved groups that reference this saved group',
      operationId: 'getSavedGroupReferences',
    },
  })
  .get('/v1/saved-groups/:id/uploads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listSavedGroupUploadsParams,
    query: V1Model.listSavedGroupUploadsQuery,
    response: { 200: V1Model.listSavedGroupUploadsResponse200 },
    detail: {
      tags: ['saved-groups'],
      summary: 'List the uploads of a remote saved group',
      description: 'Newest first.',
      operationId: 'listSavedGroupUploads',
    },
  })
  .post('/v1/saved-groups/:id/uploads', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupUploadParams,
    body: V1Model.postSavedGroupUploadBody,
    response: { 200: V1Model.postSavedGroupUploadResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: "Upload a new version of a remote saved group's IDs",
      description:
        "Records the next version of the group's IDs. The start and end of the file are checked for one ID per line, then the whole file in the background; loaders trim and deduplicate the IDs. Poll `GET /saved-groups/{id}/uploads/{version}` until it's valid, then set the group's `currentUploadVersion` with `PUT /saved-groups-revisions/{id}/{version}/upload-version` to use it. Loaders pick up the group's version from `currentUpload` and download it from `GET /saved-groups/{id}/uploads/{version}/file`, which redirects to a short-lived signed storage URL.",
      operationId: 'postSavedGroupUpload',
    },
  })
  .post('/v1/saved-groups/:id/upload-url', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupUploadUrlParams,
    response: { 200: V1Model.postSavedGroupUploadUrlResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Get a signed URL to upload a remote saved group CSV',
      description:
        'Upload a CSV with one ID per line to the returned URL with `Content-Type: text/csv`, then create an upload with the `fileKey`. A first line equal to the attribute name is a header. Needs S3 or Google Cloud Storage.',
      operationId: 'postSavedGroupUploadUrl',
    },
  })
  .post('/v1/saved-groups/:id/uploads/:version/loads', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupUploadLoadParams,
    body: V1Model.postSavedGroupUploadLoadBody,
    response: { 200: V1Model.postSavedGroupUploadLoadResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Report loading a remote saved group upload into a data store',
      description:
        'Called by remote saved group loaders. Each report replaces the previous one from the same `storeId`. Needs permission to publish the saved group.',
      operationId: 'postSavedGroupUploadLoad',
    },
  })
  .get('/v1/saved-groups/:id/uploads/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSavedGroupUploadParams,
    response: { 200: V1Model.getSavedGroupUploadResponse200 },
    detail: {
      tags: ['saved-groups'],
      summary: 'Get one upload of a remote saved group',
      description:
        'Returns an upload of any status. After creating an upload, poll this until `status.type` is `valid` or `invalid`.',
      operationId: 'getSavedGroupUpload',
    },
  })
  .delete('/v1/saved-groups/:id/uploads/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSavedGroupUploadParams,
    response: { 200: V1Model.deleteSavedGroupUploadResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-groups'],
      summary: 'Delete an upload of a remote saved group',
      description:
        "Deletes the upload and its file. The version the group uses, or one an open draft uses, can't be deleted. Version numbers aren't reused. Needs permission to publish the saved group.",
      operationId: 'deleteSavedGroupUpload',
    },
  })
  .get('/v1/saved-groups-revisions/:savedGroupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSavedGroupRevisionsParams,
    query: V1Model.getSavedGroupRevisionsQuery,
    response: { 200: V1Model.getSavedGroupRevisionsResponse200 },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'List revisions for a saved group',
      description:
        "Returns a paginated list of revisions for this saved group, sorted newest-first. Optionally filtered by status, author, or the calling user's involvement.",
      operationId: 'getSavedGroupRevisions',
    },
  })
  .post('/v1/saved-groups-revisions/:savedGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionParams,
    body: V1Model.postSavedGroupRevisionBody,
    response: { 200: V1Model.postSavedGroupRevisionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Create a draft revision',
      description:
        'Creates a new draft revision branched from the current live saved group. A saved group can have multiple concurrent drafts; use this to start an isolated line of edits.',
      operationId: 'postSavedGroupRevision',
    },
  })
  .get('/v1/saved-groups-revisions/:savedGroupId/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSavedGroupRevisionLatestParams,
    query: V1Model.getSavedGroupRevisionLatestQuery,
    response: { 200: V1Model.getSavedGroupRevisionLatestResponse200 },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Get the most recent active draft revision',
      description:
        "Returns the most recently updated open (non-merged, non-discarded) revision for the saved group. Returns 404 if there is no active draft. Pass `mine=true` to restrict to drafts authored by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role.",
      operationId: 'getSavedGroupRevisionLatest',
    },
  })
  .get('/v1/saved-groups-revisions/:savedGroupId/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSavedGroupRevisionParams,
    response: { 200: V1Model.getSavedGroupRevisionResponse200 },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Get a single saved group revision',
      description:
        'Returns the revision at the specified version for this saved group. Use `GET /saved-groups-revisions/{savedGroupId}/latest` for the most recent active draft.',
      operationId: 'getSavedGroupRevision',
    },
  })
  .put('/v1/saved-groups-revisions/:savedGroupId/:version/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSavedGroupRevisionMetadataParams,
    body: V1Model.putSavedGroupRevisionMetadataBody,
    response: { 200: V1Model.putSavedGroupRevisionMetadataResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Update saved group metadata in a draft revision',
      description:
        'Stages metadata changes (name, owner, description, projects) on the draft. Pass `version: "new"` to auto-create a draft. The change is only applied to the live saved group when the revision is merged.',
      operationId: 'putSavedGroupRevisionMetadata',
    },
  })
  .put('/v1/saved-groups-revisions/:savedGroupId/:version/condition', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSavedGroupRevisionConditionParams,
    body: V1Model.putSavedGroupRevisionConditionBody,
    response: { 200: V1Model.putSavedGroupRevisionConditionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Update the condition of a condition saved group draft revision',
      description:
        'Stages a new JSON-encoded condition for the draft. Only valid for `condition` saved groups. Pass `version: "new"` to auto-create a draft.',
      operationId: 'putSavedGroupRevisionCondition',
    },
  })
  .put('/v1/saved-groups-revisions/:savedGroupId/:version/values', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSavedGroupRevisionValuesParams,
    body: V1Model.putSavedGroupRevisionValuesBody,
    response: { 200: V1Model.putSavedGroupRevisionValuesResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Replace the values list in a list saved group draft revision',
      description:
        'Replaces the entire `values` array atomically. Only valid for `list` saved groups. For safe concurrent updates against a draft, prefer `POST .../items/add` and `POST .../items/remove`. Pass `version: "new"` to auto-create a draft.',
      operationId: 'putSavedGroupRevisionValues',
    },
  })
  .put(
    '/v1/saved-groups-revisions/:savedGroupId/:version/upload-version',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putSavedGroupRevisionUploadVersionParams,
      body: V1Model.putSavedGroupRevisionUploadVersionBody,
      response: {
        200: V1Model.putSavedGroupRevisionUploadVersionResponse200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['saved-group-revisions'],
        summary: 'Set the upload a remote saved group draft revision uses',
        description:
          'Stages which upload the group uses. Only valid for `remote` saved groups, and the upload must be valid. Pass `version: "new"` to auto-create a draft.',
        operationId: 'putSavedGroupRevisionUploadVersion',
      },
    },
  )
  .put('/v1/saved-groups-revisions/:savedGroupId/:version/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSavedGroupRevisionArchiveParams,
    body: V1Model.putSavedGroupRevisionArchiveBody,
    response: { 200: V1Model.putSavedGroupRevisionArchiveResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Stage an archive/unarchive in a draft revision',
      description:
        'Stages an archive or unarchive on the draft. Pass `version: "new"` to auto-create a draft. Archived saved groups can be permanently deleted via `DELETE /saved-groups/{id}` once the archive is published.',
      operationId: 'putSavedGroupRevisionArchive',
    },
  })
  .post('/v1/saved-groups-revisions/:savedGroupId/:version/items/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionItemsAddParams,
    body: V1Model.postSavedGroupRevisionItemsAddBody,
    response: { 200: V1Model.postSavedGroupRevisionItemsAddResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Append items to a list saved group draft revision',
      description:
        'Appends the provided items (deduplicated) to the draft\'s `values` array. Only valid for `list` saved groups. Pass `version: "new"` to auto-create a draft. Duplicate items are merged on top of any existing draft, so multiple successive add/remove calls accumulate.',
      operationId: 'postSavedGroupRevisionItemsAdd',
    },
  })
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/items/remove',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postSavedGroupRevisionItemsRemoveParams,
      body: V1Model.postSavedGroupRevisionItemsRemoveBody,
      response: {
        200: V1Model.postSavedGroupRevisionItemsRemoveResponse200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['saved-group-revisions'],
        summary: 'Remove items from a list saved group draft revision',
        description:
          'Removes the provided items from the draft\'s `values` array. Only valid for `list` saved groups. Pass `version: "new"` to auto-create a draft.',
        operationId: 'postSavedGroupRevisionItemsRemove',
      },
    },
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/request-review',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postSavedGroupRevisionRequestReviewParams,
      body: V1Model.postSavedGroupRevisionRequestReviewBody,
      response: {
        200: V1Model.postSavedGroupRevisionRequestReviewResponse200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['saved-group-revisions'],
        summary: 'Request review for a draft revision',
        description:
          "Moves the draft from `draft` into `pending-review`. Notifies reviewers per the org's approval-flow settings.\n\nSet `autoPublishOnApproval` to `true` to publish the revision automatically the moment it is approved (GitHub auto-merge model). This requires the org to have auto-publish-on-approval enabled and the caller to have publish permission on the saved group; the auto-publish then executes with the caller's authority.",
        operationId: 'postSavedGroupRevisionRequestReview',
      },
    },
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/submit-review',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postSavedGroupRevisionSubmitReviewParams,
      body: V1Model.postSavedGroupRevisionSubmitReviewBody,
      response: {
        200: V1Model.postSavedGroupRevisionSubmitReviewResponse200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['saved-group-revisions'],
        summary: 'Submit a review on a draft revision',
        description:
          'Submits an `approve`, `request-changes`, or `comment` review on the revision. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. Submitting `approve` or `request-changes` needs Review access. A `comment` is participation rather than a verdict, so it is also open to the Comments permission or draft authority on the entity. Authors and contributors cannot submit `approve` reviews on their own drafts when the org has `blockSelfApproval` enabled.\n\nWhen `decision` is `approve` and the revision has `autoPublishOnApproval` enabled, the revision is automatically published after approval. The response includes `autoPublished: true` when this happens. Pass `skipAutoPublish: true` to approve without triggering auto-publish.',
        operationId: 'postSavedGroupRevisionSubmitReview',
      },
    },
  )
  .post('/v1/saved-groups-revisions/:savedGroupId/:version/recall-review', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionRecallReviewParams,
    response: {
      200: V1Model.postSavedGroupRevisionRecallReviewResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Recall a review request',
      description:
        'Pulls a revision in review (`pending-review`, `changes-requested`, or `approved`) back to `draft`, clearing existing reviews and disarming any auto-publish-on-approval.',
      operationId: 'postSavedGroupRevisionRecallReview',
    },
  })
  .post('/v1/saved-groups-revisions/:savedGroupId/:version/reopen', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionReopenParams,
    response: { 200: V1Model.postSavedGroupRevisionReopenResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Reopen a discarded revision',
      description:
        'Returns a previously discarded revision to `draft` status so it can be edited and published again. Only discarded revisions can be reopened.',
      operationId: 'postSavedGroupRevisionReopen',
    },
  })
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/schedule-publish',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postSavedGroupRevisionSchedulePublishParams,
      body: V1Model.postSavedGroupRevisionSchedulePublishBody,
      response: {
        200: V1Model.postSavedGroupRevisionSchedulePublishResponse200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['saved-group-revisions'],
        summary: 'Schedule (or cancel) a deferred publish',
        description:
          'Arms a revision to publish automatically at a future time. Pass `scheduledPublishAt` as an RFC3339 timestamp in the future to arm, or `null` to cancel a pending schedule. Requires the `scheduled-revisions` commercial feature and publish permission on the Saved Group. A draft that still requires approval must request review first (or be armed with `bypassApproval` by a caller who can bypass).',
        operationId: 'postSavedGroupRevisionSchedulePublish',
      },
    },
  )
  .post('/v1/saved-groups-revisions/:savedGroupId/:version/undo-review', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionUndoReviewParams,
    response: { 200: V1Model.postSavedGroupRevisionUndoReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Retract your own review verdict',
      description:
        "Retracts the calling user's own active `approve` or `request-changes` verdict, returning the revision to `pending-review`. Review comments stay in the log. Retracting a `request-changes` can leave the revision approved by someone else, in which case an armed auto-publish fires. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created.",
      operationId: 'postSavedGroupRevisionUndoReview',
    },
  })
  .get('/v1/saved-groups-revisions/:savedGroupId/:version/merge-status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSavedGroupRevisionMergeStatusParams,
    response: { 200: V1Model.getSavedGroupRevisionMergeStatusResponse200 },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Get merge status for a draft revision',
      description:
        'Runs a dry-run merge of the draft against the current live saved group and returns any conflicts. Use this before publishing to preview changes and detect conflicting edits.',
      operationId: 'getSavedGroupRevisionMergeStatus',
    },
  })
  .post('/v1/saved-groups-revisions/:savedGroupId/:version/rebase', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionRebaseParams,
    body: V1Model.postSavedGroupRevisionRebaseBody,
    response: { 200: V1Model.postSavedGroupRevisionRebaseResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Rebase a draft revision onto the current live saved group',
      description:
        "Updates the draft's base snapshot to the current live state, applying the draft's changes on top. Supply `conflictResolutions` to resolve any conflicting fields. Strategies are `overwrite` (use the draft's value), `discard` (keep the live value), or `union` (merge arrays — use only on `values`). Optimistic locking is not enforced by this endpoint; callers who need strict locking should call `merge-status` before and after.",
      operationId: 'postSavedGroupRevisionRebase',
    },
  })
  .post('/v1/saved-groups-revisions/:savedGroupId/:version/publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionPublishParams,
    body: V1Model.postSavedGroupRevisionPublishBody,
    response: { 200: V1Model.postSavedGroupRevisionPublishResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Publish a draft revision',
      description:
        'Publishes the draft and applies its changes to the live Saved Group. The caller needs Publish access in every assigned Project. When approval is required, the draft must be approved unless the caller has Bypass draft approvals access. If the organization requires rebasing, an out-of-date draft must be rebased first; an authorized caller can instead send `ignoreWarnings: true` to force-publish it. A 422 response lists every blocking gate and the available resolution.',
      operationId: 'postSavedGroupRevisionPublish',
    },
  })
  .post('/v1/saved-groups-revisions/:savedGroupId/:version/discard', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionDiscardParams,
    body: V1Model.postSavedGroupRevisionDiscardBody,
    response: { 200: V1Model.postSavedGroupRevisionDiscardResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Discard a draft revision',
      description:
        'Permanently discards a draft revision. Only open revisions (not merged or already-discarded) can be discarded.',
      operationId: 'postSavedGroupRevisionDiscard',
    },
  })
  .post('/v1/saved-groups-revisions/:savedGroupId/:version/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSavedGroupRevisionRevertParams,
    body: V1Model.postSavedGroupRevisionRevertBody,
    response: { 200: V1Model.postSavedGroupRevisionRevertResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['saved-group-revisions'],
      summary: 'Revert the saved group to a prior revision',
      description:
        "Creates a new draft (or immediately publishes) whose content matches the specified historical revision. Defaults to creating a draft; when the org enables 'reverts bypass approval' it defaults to publishing immediately. Pass `strategy` to override.",
      operationId: 'postSavedGroupRevisionRevert',
    },
  })
  .get('/v1/constants', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listConstantsQuery,
    response: { 200: V1Model.listConstantsResponse200 },
    detail: { tags: ['constants'], summary: 'Get all constants', operationId: 'listConstants' },
  })
  .post('/v1/constants', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postConstantBody,
    response: { 200: V1Model.postConstantResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constants'],
      summary: 'Create a single constant',
      operationId: 'postConstant',
    },
  })
  .get('/v1/constants-revisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listConstantRevisionsQuery,
    response: { 200: V1Model.listConstantRevisionsResponse200 },
    detail: {
      tags: ['constant-revisions'],
      summary: 'List constant revisions across the organization',
      description:
        "Returns a paginated list of revisions across all constants in the organization, sorted newest-first. Optionally filtered by constant, status, author, or the calling user's involvement.",
      operationId: 'listConstantRevisions',
    },
  })
  .get('/v1/constants/:key/references', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConstantReferencesParams,
    response: { 200: 'ConstantReferences' },
    detail: {
      tags: ['constants'],
      summary: 'Get features and constants that reference this constant',
      operationId: 'getConstantReferences',
    },
  })
  .get('/v1/constants/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConstantParams,
    response: { 200: V1Model.getConstantResponse200 },
    detail: { tags: ['constants'], summary: 'Get a single constant', operationId: 'getConstant' },
  })
  .post('/v1/constants/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateConstantParams,
    body: V1Model.updateConstantBody,
    response: { 200: V1Model.updateConstantResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constants'],
      summary: 'Partially update a single constant',
      description:
        'Applies the change immediately and records it as a published revision, so it appears in history and fires revision webhooks. When the organization requires approvals, open a draft instead or pass `bypassApproval` with the bypass permission.',
      operationId: 'updateConstant',
    },
  })
  .delete('/v1/constants/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConstantParams,
    response: { 200: V1Model.deleteConstantResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constants'],
      summary: 'Delete a single constant',
      operationId: 'deleteConstant',
    },
  })
  .post('/v1/constants/:key/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveConstantParams,
    body: V1Model.archiveConstantBody,
    response: { 200: V1Model.archiveConstantResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constants'],
      summary: 'Archive a single constant',
      operationId: 'archiveConstant',
    },
  })
  .post('/v1/constants/:key/unarchive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveConstantParams,
    body: V1Model.unarchiveConstantBody,
    response: { 200: V1Model.unarchiveConstantResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constants'],
      summary: 'Unarchive a single constant',
      operationId: 'unarchiveConstant',
    },
  })
  .get('/v1/constants-revisions/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConstantRevisionsParams,
    query: V1Model.getConstantRevisionsQuery,
    response: { 200: V1Model.getConstantRevisionsResponse200 },
    detail: {
      tags: ['constant-revisions'],
      summary: 'List revisions for a constant',
      description:
        "Returns a paginated list of revisions for this constant, sorted newest-first. Optionally filtered by status, author, or the calling user's involvement.",
      operationId: 'getConstantRevisions',
    },
  })
  .post('/v1/constants-revisions/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionParams,
    body: V1Model.postConstantRevisionBody,
    response: { 200: V1Model.postConstantRevisionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Create a draft revision',
      description:
        'Creates a new draft revision branched from the current live constant. A constant can have multiple concurrent drafts; use this to start an isolated line of edits.',
      operationId: 'postConstantRevision',
    },
  })
  .get('/v1/constants-revisions/:key/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConstantRevisionLatestParams,
    query: V1Model.getConstantRevisionLatestQuery,
    response: { 200: V1Model.getConstantRevisionLatestResponse200 },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Get the most recent active draft revision',
      description:
        "Returns the most recently updated open (non-merged, non-discarded) revision for the constant. Returns 404 if there is no active draft. Pass `mine=true` to restrict to drafts authored by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role.",
      operationId: 'getConstantRevisionLatest',
    },
  })
  .get('/v1/constants-revisions/:key/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConstantRevisionParams,
    response: { 200: V1Model.getConstantRevisionResponse200 },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Get a single constant revision',
      description:
        'Returns the revision at the specified version for this constant. Use `GET /constants-revisions/{key}/latest` for the most recent active draft.',
      operationId: 'getConstantRevision',
    },
  })
  .put('/v1/constants-revisions/:key/:version/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConstantRevisionMetadataParams,
    body: V1Model.putConstantRevisionMetadataBody,
    response: { 200: V1Model.putConstantRevisionMetadataResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Update constant metadata in a draft revision',
      description:
        'Stages metadata changes (name, owner, description, project) on the draft. Pass `version: "new"` to auto-create a draft. The change is only applied to the live constant when the revision is merged.',
      operationId: 'putConstantRevisionMetadata',
    },
  })
  .put('/v1/constants-revisions/:key/:version/value', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConstantRevisionValueParams,
    body: V1Model.putConstantRevisionValueBody,
    response: { 200: V1Model.putConstantRevisionValueResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Update the value of a constant draft revision',
      description:
        'Stages a new default `value` and/or per-environment `environmentValues` on the draft. At least one must be supplied. Pass `version: "new"` to auto-create a draft. The value must match the constant\'s type (valid JSON for `json` constants).',
      operationId: 'putConstantRevisionValue',
    },
  })
  .put('/v1/constants-revisions/:key/:version/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConstantRevisionArchiveParams,
    body: V1Model.putConstantRevisionArchiveBody,
    response: { 200: V1Model.putConstantRevisionArchiveResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Stage an archive/unarchive in a draft revision',
      description:
        'Stages an archive or unarchive on the draft. Pass `version: "new"` to auto-create a draft. Archived constants can be permanently deleted via `DELETE /constants/{key}` once the archive is published.',
      operationId: 'putConstantRevisionArchive',
    },
  })
  .post('/v1/constants-revisions/:key/:version/request-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionRequestReviewParams,
    body: V1Model.postConstantRevisionRequestReviewBody,
    response: {
      200: V1Model.postConstantRevisionRequestReviewResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Request review for a draft revision',
      description:
        "Moves the draft from `draft` into `pending-review`. Notifies reviewers per the org's approval-flow settings.\n\nSet `autoPublishOnApproval` to `true` to publish the revision automatically the moment it is approved. This requires the org to have auto-publish-on-approval enabled and the caller to have publish permission on the constant.",
      operationId: 'postConstantRevisionRequestReview',
    },
  })
  .post('/v1/constants-revisions/:key/:version/submit-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionSubmitReviewParams,
    body: V1Model.postConstantRevisionSubmitReviewBody,
    response: { 200: V1Model.postConstantRevisionSubmitReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Submit a review on a draft revision',
      description:
        'Submits an `approve`, `request-changes`, or `comment` review on the revision. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. Submitting `approve` or `request-changes` needs Review access. A `comment` is participation rather than a verdict, so it is also open to the Comments permission or draft authority on the entity. Authors and contributors cannot submit `approve` reviews on their own drafts when the org has `blockSelfApproval` enabled.\n\nWhen `decision` is `approve` and the revision has `autoPublishOnApproval` enabled, the revision is automatically published after approval. The response includes `autoPublished: true` when this happens. Pass `skipAutoPublish: true` to approve without triggering auto-publish.',
      operationId: 'postConstantRevisionSubmitReview',
    },
  })
  .post('/v1/constants-revisions/:key/:version/recall-review', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionRecallReviewParams,
    response: { 200: V1Model.postConstantRevisionRecallReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Recall a review request',
      description:
        'Pulls a revision in review (`pending-review`, `changes-requested`, or `approved`) back to `draft`, clearing existing reviews and disarming any auto-publish-on-approval.',
      operationId: 'postConstantRevisionRecallReview',
    },
  })
  .post('/v1/constants-revisions/:key/:version/reopen', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionReopenParams,
    response: { 200: V1Model.postConstantRevisionReopenResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Reopen a discarded revision',
      description:
        'Returns a previously discarded revision to `draft` status so it can be edited and published again. Only discarded revisions can be reopened.',
      operationId: 'postConstantRevisionReopen',
    },
  })
  .post('/v1/constants-revisions/:key/:version/schedule-publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionSchedulePublishParams,
    body: V1Model.postConstantRevisionSchedulePublishBody,
    response: {
      200: V1Model.postConstantRevisionSchedulePublishResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Schedule (or cancel) a deferred publish',
      description:
        'Arms a revision to publish automatically at a future time. Pass `scheduledPublishAt` as an RFC3339 timestamp in the future to arm, or `null` to cancel a pending schedule. Requires the `scheduled-revisions` commercial feature and publish permission on the Constant. A draft that still requires approval must request review first (or be armed with `bypassApproval` by a caller who can bypass).',
      operationId: 'postConstantRevisionSchedulePublish',
    },
  })
  .post('/v1/constants-revisions/:key/:version/undo-review', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionUndoReviewParams,
    response: { 200: V1Model.postConstantRevisionUndoReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Retract your own review verdict',
      description:
        "Retracts the calling user's own active `approve` or `request-changes` verdict, returning the revision to `pending-review`. Review comments stay in the log. Retracting a `request-changes` can leave the revision approved by someone else, in which case an armed auto-publish fires. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created.",
      operationId: 'postConstantRevisionUndoReview',
    },
  })
  .get('/v1/constants-revisions/:key/:version/merge-status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConstantRevisionMergeStatusParams,
    response: { 200: V1Model.getConstantRevisionMergeStatusResponse200 },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Get merge status for a draft revision',
      description:
        'Runs a dry-run merge of the draft against the current live constant and returns any conflicts. Use this before publishing to preview changes and detect conflicting edits.',
      operationId: 'getConstantRevisionMergeStatus',
    },
  })
  .post('/v1/constants-revisions/:key/:version/rebase', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionRebaseParams,
    body: V1Model.postConstantRevisionRebaseBody,
    response: { 200: V1Model.postConstantRevisionRebaseResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Rebase a draft revision onto the current live constant',
      description:
        "Updates the draft's base snapshot to the current live state, applying the draft's changes on top. Supply `conflictResolutions` to resolve any conflicting fields. Strategies are `overwrite` (use the draft's value) or `discard` (keep the live value).",
      operationId: 'postConstantRevisionRebase',
    },
  })
  .post('/v1/constants-revisions/:key/:version/publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionPublishParams,
    body: V1Model.postConstantRevisionPublishBody,
    response: { 200: V1Model.postConstantRevisionPublishResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Publish a draft revision',
      description:
        'Publishes the draft and makes its changes live. The caller needs Publish access for the affected environments. When approval is required, the draft must be approved unless the caller has Bypass draft approvals access. If the organization requires rebasing, an out-of-date draft must be rebased first; an authorized caller can instead send `ignoreWarnings: true` to force-publish it. A 422 response lists every blocking gate and the available resolution.',
      operationId: 'postConstantRevisionPublish',
    },
  })
  .post('/v1/constants-revisions/:key/:version/discard', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionDiscardParams,
    body: V1Model.postConstantRevisionDiscardBody,
    response: { 200: V1Model.postConstantRevisionDiscardResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Discard a draft revision',
      description:
        'Permanently discards a draft revision. Only open revisions (not merged or already-discarded) can be discarded.',
      operationId: 'postConstantRevisionDiscard',
    },
  })
  .post('/v1/constants-revisions/:key/:version/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConstantRevisionRevertParams,
    body: V1Model.postConstantRevisionRevertBody,
    response: { 200: V1Model.postConstantRevisionRevertResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['constant-revisions'],
      summary: 'Revert the constant to a prior revision',
      description:
        "Creates a new draft (or immediately publishes) whose content matches the specified historical revision. Defaults to creating a draft; when the org enables 'reverts bypass approval' it defaults to publishing immediately. Pass `strategy` to override.",
      operationId: 'postConstantRevisionRevert',
    },
  })
  .get('/v1/configs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listConfigsQuery,
    response: { 200: V1Model.listConfigsResponse200 },
    detail: { tags: ['configs'], summary: 'Get all configs', operationId: 'listConfigs' },
  })
  .post('/v1/configs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postConfigQuery,
    body: V1Model.postConfigBody,
    response: { 200: V1Model.postConfigResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['configs'], summary: 'Create a single config', operationId: 'postConfig' },
  })
  .get('/v1/configs-revisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listConfigRevisionsQuery,
    response: { 200: V1Model.listConfigRevisionsResponse200 },
    detail: {
      tags: ['config-revisions'],
      summary: 'List config revisions across the organization',
      description:
        "Returns a paginated list of revisions across all configs in the organization, sorted newest-first. Optionally filtered by config, status, author, or the calling user's involvement.",
      operationId: 'listConfigRevisions',
    },
  })
  .get('/v1/configs/:key/references', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigReferencesParams,
    response: { 200: 'ConfigReferences' },
    detail: {
      tags: ['configs'],
      summary: 'Get features and configs that reference this config',
      operationId: 'getConfigReferences',
    },
  })
  .get('/v1/configs/:key/key-usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigKeyUsageParams,
    response: { 200: 'ConfigKeyUsage' },
    detail: {
      tags: ['configs'],
      summary: 'Get the feature rules and default values implementing each key',
      description:
        "Lists every feature rule and default value that overrides a key of this config's lineage family, so you can see which keys are implemented and where.",
      operationId: 'getConfigKeyUsage',
    },
  })
  .get('/v1/configs/:key/lineage', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigLineageParams,
    response: { 200: 'ConfigLineage' },
    detail: {
      tags: ['configs'],
      summary: 'Get the full lineage (family tree) for a config',
      operationId: 'getConfigLineage',
    },
  })
  .post('/v1/configs/:key/schema/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.verifyConfigSchemaParams,
    body: V1Model.verifyConfigSchemaBody,
    response: { 200: 'ConfigSchemaVerify' },
    detail: {
      tags: ['configs'],
      summary: "Verify a config's schema against a source (drift check)",
      operationId: 'verifyConfigSchema',
    },
  })
  .get('/v1/configs/:key/schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigSchemaParams,
    query: V1Model.getConfigSchemaQuery,
    response: { 200: 'ConfigSchemaExport' },
    detail: {
      tags: ['configs'],
      summary: "Export a config's schema",
      operationId: 'getConfigSchema',
    },
  })
  .get('/v1/configs/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigParams,
    response: { 200: V1Model.getConfigResponse200 },
    detail: { tags: ['configs'], summary: 'Get a single config', operationId: 'getConfig' },
  })
  .post('/v1/configs/:key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateConfigParams,
    query: V1Model.updateConfigQuery,
    body: V1Model.updateConfigBody,
    response: { 200: V1Model.updateConfigResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['configs'],
      summary: 'Partially update a single config',
      description:
        'Applies the change immediately and records it as a published revision, so it appears in history and fires revision webhooks. When the organization requires approvals, open a draft instead or pass `bypassApproval` with the bypass permission.',
      operationId: 'updateConfig',
    },
  })
  .delete('/v1/configs/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConfigParams,
    response: { 200: V1Model.deleteConfigResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['configs'], summary: 'Delete a single config', operationId: 'deleteConfig' },
  })
  .post('/v1/configs/:key/archive', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveConfigParams,
    query: V1Model.archiveConfigQuery,
    body: V1Model.archiveConfigBody,
    response: { 200: V1Model.archiveConfigResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['configs'],
      summary: 'Archive a single config',
      description:
        'Archives a config. A child config (including an environment/project override) is archived outright when its live value is an empty patch or nothing serves it. When archiving would strip a value that live features or other configs still consume, the request returns a 422 listing the blocking gates — re-submit with `"ignoreWarnings": true` in the request body to acknowledge and proceed. A locked config, or one whose org requires approval, returns its own gate (unlock or route the change through a draft revision).',
      operationId: 'archiveConfig',
    },
  })
  .post('/v1/configs/:key/unarchive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveConfigParams,
    body: V1Model.unarchiveConfigBody,
    response: { 200: V1Model.unarchiveConfigResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['configs'],
      summary: 'Unarchive a single config',
      operationId: 'unarchiveConfig',
    },
  })
  .post('/v1/configs/:key/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.lockConfigParams,
    body: V1Model.lockConfigBody,
    response: { 200: V1Model.lockConfigResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['configs'],
      summary: 'Lock a config at its current published revision',
      description:
        'Locks the Config to its current published revision. Drafts can still be created and edited, but direct updates, publishes, scheduled publishes, reverts, and archives are blocked. The response returns the pinned revision in `lockedRevision`. Unlocking requires Bypass draft approvals access.',
      operationId: 'lockConfig',
    },
  })
  .post('/v1/configs/:key/unlock', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unlockConfigParams,
    response: { 200: V1Model.unlockConfigResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['configs'],
      summary: 'Unlock a config',
      description:
        "Removes the Config lock so changes can be published again. The caller must have Bypass draft approvals access in the Config's Project.",
      operationId: 'unlockConfig',
    },
  })
  .get('/v1/configs-revisions/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigRevisionsParams,
    query: V1Model.getConfigRevisionsQuery,
    response: { 200: V1Model.getConfigRevisionsResponse200 },
    detail: {
      tags: ['config-revisions'],
      summary: 'List revisions for a config',
      description:
        "Returns a paginated list of revisions for this config, sorted newest-first. Optionally filtered by status, author, or the calling user's involvement.",
      operationId: 'getConfigRevisions',
    },
  })
  .post('/v1/configs-revisions/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionParams,
    body: V1Model.postConfigRevisionBody,
    response: { 200: V1Model.postConfigRevisionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Create a draft revision',
      description:
        'Creates a new draft revision branched from the current live config. A config can have multiple concurrent drafts; use this to start an isolated line of edits.',
      operationId: 'postConfigRevision',
    },
  })
  .get('/v1/configs-revisions/:key/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigRevisionLatestParams,
    query: V1Model.getConfigRevisionLatestQuery,
    response: { 200: V1Model.getConfigRevisionLatestResponse200 },
    detail: {
      tags: ['config-revisions'],
      summary: 'Get the most recent active draft revision',
      description:
        "Returns the most recently updated open (non-merged, non-discarded) revision for the config. Returns 404 if there is no active draft. Pass `mine=true` to restrict to drafts authored by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role.",
      operationId: 'getConfigRevisionLatest',
    },
  })
  .get('/v1/configs-revisions/:key/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigRevisionParams,
    response: { 200: V1Model.getConfigRevisionResponse200 },
    detail: {
      tags: ['config-revisions'],
      summary: 'Get a single config revision',
      description:
        'Returns the revision at the specified version for this config. Use `GET /configs-revisions/{key}/latest` for the most recent active draft.',
      operationId: 'getConfigRevision',
    },
  })
  .put('/v1/configs-revisions/:key/:version/metadata', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConfigRevisionMetadataParams,
    query: V1Model.putConfigRevisionMetadataQuery,
    body: V1Model.putConfigRevisionMetadataBody,
    response: { 200: V1Model.putConfigRevisionMetadataResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Update config metadata in a draft revision',
      description:
        'Stages metadata changes (name, owner, description, project, lineage parent, extensibility) on the draft. Pass `version: "new"` to auto-create a draft. The change is only applied to the live config when the revision is merged.',
      operationId: 'putConfigRevisionMetadata',
    },
  })
  .put('/v1/configs-revisions/:key/:version/value', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConfigRevisionValueParams,
    query: V1Model.putConfigRevisionValueQuery,
    body: V1Model.putConfigRevisionValueBody,
    response: { 200: V1Model.putConfigRevisionValueResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Update the value of a config draft revision',
      description:
        'Stages a new `value` (this config\'s own JSON object) on the draft. Pass `version: "new"` to auto-create a draft. A `@config:` inheritance entry in the value is rejected — express lineage via the `parent`/`extends` metadata fields instead. Configs are environment-agnostic: there is no per-environment override (use a Constant for that).\n\nInheritance is a deep (targeted) patch: this value is merged onto the resolved parent recursively, key by key — restate only the leaves you want to change and the rest are inherited. Arrays and scalars replace wholesale, `null` is a value (it does not delete a key), and a value composed from a constant via `$extends` is applied whole.\n\nSet `inferSchemaIfMissing: true` to derive and stage a field schema from the value when the config has none yet.',
      operationId: 'putConfigRevisionValue',
    },
  })
  .put('/v1/configs-revisions/:key/:version/property', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConfigRevisionPropertyParams,
    query: V1Model.putConfigRevisionPropertyQuery,
    body: V1Model.putConfigRevisionPropertyBody,
    response: { 200: V1Model.putConfigRevisionPropertyResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: "Set one property of a config draft revision's value",
      description:
        'Stages a single property of this config\'s own value on the draft, leaving every other property untouched. Prefer this over `PUT .../value` when changing one field: a whole-value write from a stale read silently drops properties someone else added in the meantime.\n\n`null` is a value (it does not remove the property) — use `DELETE .../property` to remove one. Pass `version: "new"` to auto-create a draft.',
      operationId: 'putConfigRevisionProperty',
    },
  })
  .delete('/v1/configs-revisions/:key/:version/property', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConfigRevisionPropertyParams,
    query: V1Model.deleteConfigRevisionPropertyQuery,
    response: { 200: V1Model.deleteConfigRevisionPropertyResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: "Remove one property from a config draft revision's value",
      description:
        'Stages removal of a single property from this config\'s own value on the draft; the config then inherits that property from its parent (if any). Every other property is untouched. Pass `version: "new"` to auto-create a draft.',
      operationId: 'deleteConfigRevisionProperty',
    },
  })
  .put('/v1/configs-revisions/:key/:version/schema', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConfigRevisionSchemaParams,
    query: V1Model.putConfigRevisionSchemaQuery,
    body: V1Model.putConfigRevisionSchemaBody,
    response: { 200: V1Model.putConfigRevisionSchemaResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Update or import the schema of a config draft revision',
      description:
        'Stages this config\'s field schema on the draft. Provide exactly ONE source:\n- `schema`: a schema document — `{ type: "json-schema", value }` (a JSON Schema object) or `{ type: "typescript", value }` (TypeScript source). **JSON Schema is the recommended ("happy path") format** — it is the canonical pivot, preserves nested objects/arrays, and resolves local `$ref`/`$defs` (so generator output with referenced types works). `typescript` is a best-effort convenience parser. All conversions are lossy-by-design and degrade exotic constructs to permissive types WITH warnings (returned in `warnings`).\n- `infer: true`: derive the schema from the draft\'s value.\n\nFields whose key a published ancestor already owns follow "base wins": an identical re-declaration is stripped with a `redundant-declaration` warning; one with a differing definition is rejected. Pass `version: "new"` to auto-create a draft.',
      operationId: 'putConfigRevisionSchema',
    },
  })
  .put('/v1/configs-revisions/:key/:version/projection', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConfigRevisionProjectionParams,
    query: V1Model.putConfigRevisionProjectionQuery,
    body: V1Model.putConfigRevisionProjectionBody,
    response: { 200: V1Model.putConfigRevisionProjectionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: "Set (or update) a config's per-source render projection on a draft",
      description:
        'Stages a per-source render projection on the draft, AND the schema it implies. Provide a named `schema` source (`{ type: "typescript" | "protobuf" | "python" | "go" | "rust" | "json-schema", value }`) for the consuming codebase identified by `source`: GrowthBook derives the config\'s canonical schema from it (so the change projects into the Config) and captures that source\'s named-type structure under `renderProjections[source]`. Both are staged on the draft and published through the normal flow. Pass `version: "new"` to auto-create a draft. Lossy conversions degrade with `warnings`.',
      operationId: 'putConfigRevisionProjection',
    },
  })
  .delete('/v1/configs-revisions/:key/:version/projection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConfigRevisionProjectionParams,
    query: V1Model.deleteConfigRevisionProjectionQuery,
    response: { 200: V1Model.deleteConfigRevisionProjectionResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: "Remove a config's per-source render projection on a draft",
      description:
        'Stages removal of the `source` projection from `renderProjections` on the draft (the canonical schema is unchanged). Published through the normal flow. Pass `version: "new"` to auto-create a draft.',
      operationId: 'deleteConfigRevisionProjection',
    },
  })
  .put('/v1/configs-revisions/:key/:version/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putConfigRevisionArchiveParams,
    body: V1Model.putConfigRevisionArchiveBody,
    response: { 200: V1Model.putConfigRevisionArchiveResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Stage an archive/unarchive in a draft revision',
      description:
        'Stages an archive or unarchive on the draft. Pass `version: "new"` to auto-create a draft. Archived configs can be permanently deleted via `DELETE /configs/{key}` once the archive is published.',
      operationId: 'putConfigRevisionArchive',
    },
  })
  .post('/v1/configs-revisions/:key/:version/request-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionRequestReviewParams,
    body: V1Model.postConfigRevisionRequestReviewBody,
    response: { 200: V1Model.postConfigRevisionRequestReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Request review for a draft revision',
      description:
        "Moves the draft from `draft` into `pending-review`. Notifies reviewers per the org's approval-flow settings.\n\nSet `autoPublishOnApproval` to `true` to publish the revision automatically the moment it is approved. This requires the org to have auto-publish-on-approval enabled and the caller to have publish permission on the config.",
      operationId: 'postConfigRevisionRequestReview',
    },
  })
  .post('/v1/configs-revisions/:key/:version/submit-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionSubmitReviewParams,
    body: V1Model.postConfigRevisionSubmitReviewBody,
    response: { 200: V1Model.postConfigRevisionSubmitReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Submit a review on a draft revision',
      description:
        'Submits an `approve`, `request-changes`, or `comment` review on the revision. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. Submitting `approve` or `request-changes` needs Review access. A `comment` is participation rather than a verdict, so it is also open to the Comments permission or draft authority on the entity. Authors and contributors cannot submit `approve` reviews on their own drafts when the org has `blockSelfApproval` enabled.\n\nWhen `decision` is `approve` and the revision has `autoPublishOnApproval` enabled, the revision is automatically published after approval. The response includes `autoPublished: true` when this happens. Pass `skipAutoPublish: true` to approve without triggering auto-publish.',
      operationId: 'postConfigRevisionSubmitReview',
    },
  })
  .post('/v1/configs-revisions/:key/:version/undo-review', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionUndoReviewParams,
    response: { 200: V1Model.postConfigRevisionUndoReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Retract your own review verdict',
      description:
        "Retracts the calling user's own active `approve` or `request-changes` verdict, returning the revision to `pending-review`. Review comments stay in the log. Retracting a `request-changes` can leave the revision approved by someone else, in which case an armed auto-publish fires. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created.",
      operationId: 'postConfigRevisionUndoReview',
    },
  })
  .post('/v1/configs-revisions/:key/:version/recall-review', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionRecallReviewParams,
    response: { 200: V1Model.postConfigRevisionRecallReviewResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Recall a review request',
      description:
        'Pulls a revision in review (`pending-review`, `changes-requested`, or `approved`) back to `draft`, clearing existing reviews and disarming any auto-publish-on-approval.',
      operationId: 'postConfigRevisionRecallReview',
    },
  })
  .post('/v1/configs-revisions/:key/:version/reopen', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionReopenParams,
    response: { 200: V1Model.postConfigRevisionReopenResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Reopen a discarded revision',
      description:
        'Returns a previously discarded revision to `draft` status so it can be edited and published again. Only discarded revisions can be reopened.',
      operationId: 'postConfigRevisionReopen',
    },
  })
  .post('/v1/configs-revisions/:key/:version/schedule-publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionSchedulePublishParams,
    body: V1Model.postConfigRevisionSchedulePublishBody,
    response: {
      200: V1Model.postConfigRevisionSchedulePublishResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['config-revisions'],
      summary: 'Schedule (or cancel) a deferred publish',
      description:
        'Arms a revision to publish automatically at a future time. Pass `scheduledPublishAt` as an RFC3339 timestamp in the future to arm, or `null` to cancel a pending schedule. Requires the `scheduled-revisions` commercial feature and publish permission on the config. A draft that still requires approval must request review first (or be armed with `bypassApproval` by a caller who can bypass).',
      operationId: 'postConfigRevisionSchedulePublish',
    },
  })
  .get('/v1/configs-revisions/:key/:version/merge-status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigRevisionMergeStatusParams,
    response: { 200: V1Model.getConfigRevisionMergeStatusResponse200 },
    detail: {
      tags: ['config-revisions'],
      summary: 'Get merge status for a draft revision',
      description:
        'Runs a dry-run merge of the draft against the current live config and returns any conflicts. Use this before publishing to preview changes and detect conflicting edits.',
      operationId: 'getConfigRevisionMergeStatus',
    },
  })
  .post('/v1/configs-revisions/:key/:version/rebase', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionRebaseParams,
    body: V1Model.postConfigRevisionRebaseBody,
    response: { 200: V1Model.postConfigRevisionRebaseResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Rebase a draft revision onto the current live config',
      description:
        "Updates the draft's base snapshot to the current live state, applying the draft's changes on top. Supply `conflictResolutions` to resolve any conflicting fields. Strategies are `overwrite` (use the draft's value), `discard` (keep the live value), or `union` (merge arrays without duplicates — for array fields like `extends`; pass a `customValues` entry to supply the resolved array yourself).",
      operationId: 'postConfigRevisionRebase',
    },
  })
  .post('/v1/configs-revisions/:key/:version/publish', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionPublishParams,
    query: V1Model.postConfigRevisionPublishQuery,
    body: V1Model.postConfigRevisionPublishBody,
    response: { 200: V1Model.postConfigRevisionPublishResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Publish a draft revision',
      description:
        'Publishes the draft and makes its changes live. The caller needs Publish access for the affected environments. When approval is required, the draft must be approved unless the caller has Bypass draft approvals access. If the organization requires rebasing, an out-of-date draft must be rebased first; an authorized caller can instead send `ignoreWarnings: true` to force-publish it. A locked Config cannot be published. A 422 response lists every blocking gate and the available resolution. Publishing a schema change also normalizes descendant Configs according to their inheritance rules.',
      operationId: 'postConfigRevisionPublish',
    },
  })
  .post('/v1/configs-revisions/:key/:version/discard', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionDiscardParams,
    body: V1Model.postConfigRevisionDiscardBody,
    response: { 200: V1Model.postConfigRevisionDiscardResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Discard a draft revision',
      description:
        'Permanently discards a draft revision. Only open revisions (not merged or already-discarded) can be discarded.',
      operationId: 'postConfigRevisionDiscard',
    },
  })
  .post('/v1/configs-revisions/:key/:version/revert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConfigRevisionRevertParams,
    query: V1Model.postConfigRevisionRevertQuery,
    body: V1Model.postConfigRevisionRevertBody,
    response: { 200: V1Model.postConfigRevisionRevertResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['config-revisions'],
      summary: 'Revert the config to a prior revision',
      description:
        "Creates a new draft (or immediately publishes) whose content matches the specified historical revision. Defaults to creating a draft; when the org enables 'reverts bypass approval' it defaults to publishing immediately. Pass `strategy` to override.",
      operationId: 'postConfigRevisionRevert',
    },
  })
  .post('/v1/releases/publish-revisions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postReleasePublishRevisionsBody,
    response: { 200: V1Model.postReleasePublishRevisionsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['releases'],
      summary: 'Atomically publish revisions across multiple entities',
      description:
        "Publishes a set of revisions — at most one per entity — across Feature Flags, Saved Groups, Configs, Constants, and SDK Connections as a single all-or-nothing operation.\n\nValidation, guards, and custom hooks run against the combined end-state of the whole set, so interdependent changes (e.g. a config schema change plus the values that depend on it) publish together even when the in-between states would be invalid.\n\nA blocked publish returns one 422 listing every gate across every item and the flag that clears each. A concurrent change to any target aborts with a 409 and nothing publishes. A failure after the commit starts rolls everything back, including an SDK Connection's webhooks, and emits `revision.publishFailed` for each revision in the set that has revision events. SDK payloads refresh once per request, and a webhook an SDK Connection revision edits is sent only once the release has landed. Pass `dryRun: true` for the full gate report with zero writes.\n\nRequires the `releases` commercial feature.",
      operationId: 'postReleasePublishRevisions',
    },
  })
  .get('/v1/custom-hooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listCustomHooksQuery,
    response: { 200: V1Model.listCustomHooksResponse200 },
    detail: {
      tags: ['custom-hooks'],
      summary: 'Get all custom hooks',
      operationId: 'listCustomHooks',
    },
  })
  .post('/v1/custom-hooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postCustomHookBody,
    response: { 200: V1Model.postCustomHookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['custom-hooks'],
      summary: 'Create a single custom hook',
      operationId: 'postCustomHook',
    },
  })
  .post('/v1/custom-hooks/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.testCustomHookBody,
    response: { 200: V1Model.testCustomHookResponse200 },
    detail: {
      tags: ['custom-hooks'],
      summary: 'Dry-run hook code in the sandbox',
      operationId: 'testCustomHook',
    },
  })
  .get('/v1/custom-hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCustomHookParams,
    response: { 200: V1Model.getCustomHookResponse200 },
    detail: {
      tags: ['custom-hooks'],
      summary: 'Get a single custom hook',
      operationId: 'getCustomHook',
    },
  })
  .post('/v1/custom-hooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateCustomHookParams,
    body: V1Model.updateCustomHookBody,
    response: { 200: V1Model.updateCustomHookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['custom-hooks'],
      summary: 'Partially update a single custom hook',
      operationId: 'updateCustomHook',
    },
  })
  .delete('/v1/custom-hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteCustomHookParams,
    response: { 200: V1Model.deleteCustomHookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['custom-hooks'],
      summary: 'Delete a single custom hook',
      operationId: 'deleteCustomHook',
    },
  })
  .get('/v1/custom-hooks/:id/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listCustomHookHistoryParams,
    query: V1Model.listCustomHookHistoryQuery,
    response: { 200: V1Model.listCustomHookHistoryResponse200 },
    detail: {
      tags: ['custom-hooks'],
      summary: "List a custom hook's version history",
      operationId: 'listCustomHookHistory',
    },
  })
  .post('/v1/custom-hooks/:id/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.revertCustomHookParams,
    body: V1Model.revertCustomHookBody,
    response: { 200: V1Model.revertCustomHookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['custom-hooks'],
      summary: 'Revert a custom hook to a previous version',
      operationId: 'revertCustomHook',
    },
  })
  .get('/v1/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listOrganizationsQuery,
    response: { 200: V1Model.listOrganizationsResponse200 },
    detail: {
      tags: ['organizations'],
      summary: 'Get all organizations (only for super admins on multi-org Enterprise Plan only)',
      operationId: 'listOrganizations',
    },
  })
  .post('/v1/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postOrganizationBody,
    response: { 200: V1Model.postOrganizationResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['organizations'],
      summary:
        'Create a single organization (only for super admins on multi-org Enterprise Plan only)',
      operationId: 'postOrganization',
    },
  })
  .put('/v1/organizations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putOrganizationParams,
    body: V1Model.putOrganizationBody,
    response: { 200: V1Model.putOrganizationResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['organizations'],
      summary:
        'Edit a single organization (only for super admins on multi-org Enterprise Plan only)',
      operationId: 'putOrganization',
    },
  })
  .get('/v1/sdk-payload/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSdkPayloadParams,
    response: { 200: V1Model.getSdkPayloadResponse200 },
    detail: { tags: [], summary: 'Get a SDK payload', operationId: 'getSdkPayload' },
  })
  .get('/v1/fact-tables', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listFactTablesQuery,
    response: { 200: V1Model.listFactTablesResponse200 },
    detail: {
      tags: ['fact-tables'],
      summary: 'Get all fact tables',
      operationId: 'listFactTables',
    },
  })
  .post('/v1/fact-tables', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postFactTableBody,
    response: { 200: V1Model.postFactTableResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Create a single fact table',
      operationId: 'postFactTable',
    },
  })
  .get('/v1/fact-tables/:factTableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFactTableParams,
    response: { 200: V1Model.getFactTableResponse200 },
    detail: {
      tags: ['fact-tables'],
      summary: 'Get a single fact table',
      operationId: 'getFactTable',
    },
  })
  .post('/v1/fact-tables/:factTableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFactTableParams,
    body: V1Model.updateFactTableBody,
    response: { 200: V1Model.updateFactTableResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Update a single fact table',
      operationId: 'updateFactTable',
    },
  })
  .delete('/v1/fact-tables/:factTableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFactTableParams,
    response: { 200: V1Model.deleteFactTableResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Deletes a single fact table',
      operationId: 'deleteFactTable',
    },
  })
  .get('/v1/fact-tables/:factTableId/filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listFactTableFiltersParams,
    query: V1Model.listFactTableFiltersQuery,
    response: { 200: V1Model.listFactTableFiltersResponse200 },
    detail: {
      tags: ['fact-tables'],
      summary: 'Get all filters for a fact table',
      operationId: 'listFactTableFilters',
    },
  })
  .post('/v1/fact-tables/:factTableId/filters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFactTableFilterParams,
    body: V1Model.postFactTableFilterBody,
    response: { 200: V1Model.postFactTableFilterResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Create a single fact table filter',
      operationId: 'postFactTableFilter',
    },
  })
  .get('/v1/fact-tables/:factTableId/filters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFactTableFilterParams,
    response: { 200: V1Model.getFactTableFilterResponse200 },
    detail: {
      tags: ['fact-tables'],
      summary: 'Get a single fact filter',
      operationId: 'getFactTableFilter',
    },
  })
  .post('/v1/fact-tables/:factTableId/filters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFactTableFilterParams,
    body: V1Model.updateFactTableFilterBody,
    response: { 200: V1Model.updateFactTableFilterResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Update a single fact table filter',
      operationId: 'updateFactTableFilter',
    },
  })
  .delete('/v1/fact-tables/:factTableId/filters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFactTableFilterParams,
    response: { 200: V1Model.deleteFactTableFilterResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Deletes a single fact table filter',
      operationId: 'deleteFactTableFilter',
    },
  })
  .post('/v1/fact-tables/:factTableId/virtual-columns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFactTableVirtualColumnParams,
    body: V1Model.postFactTableVirtualColumnBody,
    response: { 200: V1Model.postFactTableVirtualColumnResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Create a virtual (computed) column on a fact table',
      operationId: 'postFactTableVirtualColumn',
    },
  })
  .post('/v1/fact-tables/:factTableId/virtual-columns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFactTableVirtualColumnParams,
    body: V1Model.updateFactTableVirtualColumnBody,
    response: { 200: V1Model.updateFactTableVirtualColumnResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Update a virtual (computed) column on a fact table',
      operationId: 'updateFactTableVirtualColumn',
    },
  })
  .delete('/v1/fact-tables/:factTableId/virtual-columns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFactTableVirtualColumnParams,
    response: { 200: V1Model.deleteFactTableVirtualColumnResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Delete a virtual (computed) column from a fact table',
      operationId: 'deleteFactTableVirtualColumn',
    },
  })
  .get('/v1/fact-tables/:factTableId/aggregated-tables', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAggregatedFactTablesParams,
    response: { 200: V1Model.getAggregatedFactTablesResponse200 },
    detail: {
      tags: ['fact-tables'],
      summary: "Get the materialization status of a fact table's shared daily aggregated tables",
      operationId: 'getAggregatedFactTables',
    },
  })
  .post('/v1/fact-tables/:factTableId/aggregated-tables/refresh', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.refreshAggregatedFactTableParams,
    body: V1Model.refreshAggregatedFactTableBody,
    response: { 200: V1Model.refreshAggregatedFactTableResponse200 },
    detail: {
      tags: ['fact-tables'],
      summary: "Force a refresh or full restate of a fact table's shared daily aggregated tables",
      operationId: 'refreshAggregatedFactTable',
    },
  })
  .get('/v1/fact-tables/:factTableId/aggregated-tables/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listAggregatedTableRunsParams,
    query: V1Model.listAggregatedTableRunsQuery,
    response: { 200: V1Model.listAggregatedTableRunsResponse200 },
    detail: {
      tags: ['fact-tables'],
      summary: 'List aggregated table runs',
      operationId: 'listAggregatedTableRuns',
    },
  })
  .get('/v1/fact-tables/:factTableId/aggregated-tables/runs/:runId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAggregatedTableRunParams,
    response: { 200: V1Model.getAggregatedTableRunResponse200 },
    detail: {
      tags: ['fact-tables'],
      summary: 'Get a single aggregated table run',
      operationId: 'getAggregatedTableRun',
    },
  })
  .get('/v1/fact-metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listFactMetricsQuery,
    response: { 200: V1Model.listFactMetricsResponse200 },
    detail: {
      tags: ['fact-metrics'],
      summary: 'Get all fact metrics',
      operationId: 'listFactMetrics',
    },
  })
  .post('/v1/fact-metrics', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postFactMetricBody,
    response: { 200: V1Model.postFactMetricResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-metrics'],
      summary: 'Create a single fact metric',
      operationId: 'postFactMetric',
    },
  })
  .get('/v1/fact-metrics/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFactMetricParams,
    response: { 200: V1Model.getFactMetricResponse200 },
    detail: {
      tags: ['fact-metrics'],
      summary: 'Get a single fact metric',
      operationId: 'getFactMetric',
    },
  })
  .post('/v1/fact-metrics/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFactMetricParams,
    body: V1Model.updateFactMetricBody,
    response: { 200: V1Model.updateFactMetricResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-metrics'],
      summary: 'Update a single fact metric',
      operationId: 'updateFactMetric',
    },
  })
  .delete('/v1/fact-metrics/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFactMetricParams,
    response: { 200: V1Model.deleteFactMetricResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-metrics'],
      summary: 'Deletes a single fact metric',
      operationId: 'deleteFactMetric',
    },
  })
  .post('/v1/fact-metrics/:id/analysis', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postFactMetricAnalysisParams,
    body: V1Model.postFactMetricAnalysisBody,
    response: { 200: V1Model.postFactMetricAnalysisResponse200 },
    detail: {
      tags: ['fact-metrics'],
      summary: 'Create a fact metric analysis',
      operationId: 'postFactMetricAnalysis',
    },
  })
  .post('/v1/bulk-import/facts', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postBulkImportFactsBody,
    response: { 200: V1Model.postBulkImportFactsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['fact-tables'],
      summary: 'Bulk import fact tables, filters, and metrics',
      description:
        'Creates or updates Fact Tables, Fact Table filters, and Fact Metrics. Resources upsert by `id`. Pass `dryRun: true` to validate with zero writes. Not transactional: a live mid-loop failure returns HTTP 400 (403 for a permission failure) with write counts and `errors`.',
      operationId: 'postBulkImportFacts',
    },
  })
  .get('/v1/code-refs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listCodeRefsQuery,
    response: { 200: V1Model.listCodeRefsResponse200 },
    detail: {
      tags: ['code-references'],
      summary: 'Get list of all code references for the current organization',
      operationId: 'listCodeRefs',
    },
  })
  .post('/v1/code-refs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postCodeRefsQuery,
    body: V1Model.postCodeRefsBody,
    response: { 200: V1Model.postCodeRefsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['code-references'],
      summary: 'Submit list of code references',
      operationId: 'postCodeRefs',
    },
  })
  .get('/v1/code-refs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCodeRefsParams,
    response: { 200: V1Model.getCodeRefsResponse200 },
    detail: {
      tags: ['code-references'],
      summary: 'Get list of code references for a single feature id',
      operationId: 'getCodeRefs',
    },
  })
  .get('/v1/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listMembersQuery,
    response: { 200: V1Model.listMembersResponse200 },
    detail: {
      tags: ['members'],
      summary: 'Get all organization members',
      operationId: 'listMembers',
    },
  })
  .post('/v1/members/:id/role', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateMemberRoleParams,
    body: V1Model.updateMemberRoleBody,
    response: { 200: V1Model.updateMemberRoleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['members'],
      summary: "Update a member's role",
      description:
        "Update a member's global role (including any environment restrictions, if applicable). Can also update a member's project roles if your plan supports it.",
      operationId: 'updateMemberRole',
    },
  })
  .delete('/v1/members/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteMemberParams,
    response: { 200: V1Model.deleteMemberResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['members'],
      summary: 'Removes a single user from an organization',
      operationId: 'deleteMember',
    },
  })
  .get('/v1/queries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getQueryParams,
    response: { 200: V1Model.getQueryResponse200 },
    detail: { tags: ['queries'], summary: 'Get a single query', operationId: 'getQuery' },
  })
  .get('/v1/data-sources/:dataSourceId/queries', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listDataSourceQueriesParams,
    response: { 200: V1Model.listDataSourceQueriesResponse200 },
    detail: {
      tags: ['queries'],
      summary: "Get a data source's 50 most recent queries",
      operationId: 'listDataSourceQueries',
    },
  })
  .post('/v1/queries/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postQueryCancelParams,
    response: { 200: V1Model.postQueryCancelResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['queries'],
      summary: 'Cancel a running query',
      description:
        'Also asks the warehouse to stop it where the integration supports that. Needs permission to run queries on the data source.',
      operationId: 'postQueryCancel',
    },
  })
  .get('/v1/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getSettingsResponse200 },
    detail: {
      tags: ['settings'],
      summary: 'Get organization settings',
      operationId: 'getSettings',
    },
  })
  .put('/v1/settings/approvals', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.putApprovalSettingsBody,
    response: { 200: V1Model.putApprovalSettingsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['settings'],
      summary: 'Update approval settings',
      description:
        'Replace the approval requirements for feature flags, configs and constants, for saved groups, for SDK connections, and the Targeting Projects review mode. Each family is replaced wholesale when supplied; omit one to leave it unchanged.',
      operationId: 'putApprovalSettings',
    },
  })
  .get('/v1/version', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getVersionResponse200 },
    detail: {
      tags: ['meta'],
      summary: 'Get the GrowthBook server version and build info',
      operationId: 'getVersion',
    },
  })
  .get('/v1/confirmations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listConfirmationsQuery,
    response: { 200: V1Model.listConfirmationsResponse200 },
    detail: {
      tags: ['meta'],
      summary: 'List confirmations',
      description:
        'Lists the held requests made by this API key, or by any token of the same person, newest first. Returns pending ones unless `status` is set.',
      operationId: 'listConfirmations',
    },
  })
  .get('/v1/confirmations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfirmationParams,
    query: V1Model.getConfirmationQuery,
    response: { 200: V1Model.getConfirmationResponse200 },
    detail: {
      tags: ['meta'],
      summary: 'Get a confirmation',
      description:
        'Poll a held request until a person confirms or rejects it in GrowthBook. Pass `wait` (seconds, max 30) to hold the request open until the status changes.',
      operationId: 'getConfirmation',
    },
  })
  .get('/v1/information-schema-tables/:tableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInformationSchemaTableParams,
    response: { 200: V1Model.getInformationSchemaTableResponse200 },
    detail: {
      tags: ['data-sources'],
      summary: 'Get a single Information Schema Table by id',
      description:
        'Returns cached metadata for a specific table in the Data Source, including columns and their data types. The first request for a table listed in the information schema reads its columns from the warehouse, which needs permission to run queries. Not all data source types support information schemas.',
      operationId: 'getInformationSchemaTable',
    },
  })
  .post('/v1/information-schema-tables/:tableId/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postInformationSchemaTableRefreshParams,
    response: {
      200: V1Model.postInformationSchemaTableRefreshResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['information-schema-tables'],
      summary: "Refresh one table's columns",
      description:
        "Re-reads the table's columns from the warehouse and returns the updated table. A failed read returns an error and leaves the stored columns as they were.",
      operationId: 'postInformationSchemaTableRefresh',
    },
  })
  .get('/v1/ramp-schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listRampSchedulesQuery,
    response: { 200: V1Model.listRampSchedulesResponse200 },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Get all rampSchedules',
      description: 'Returns all ramp schedules for the organization, with optional filters.\n',
      operationId: 'listRampSchedules',
    },
  })
  .post('/v1/ramp-schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postRampScheduleBody,
    response: { 200: V1Model.postRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Create a ramp schedule',
      description:
        'Creates a ramp schedule, optionally attached to a published feature rule by passing `featureId` and `ruleId` together (the target is then injected into every action). Attaching on creation skips the revision review flow, so when the organization requires review anywhere it is limited to credentials that may bypass approval. The reviewed way to attach a plan is `PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule` followed by a publish. Without a target the schedule is a free-standing skeleton in `pending` status. Requires a Pro plan or above.',
      operationId: 'postRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.startRampScheduleParams,
    response: { 200: V1Model.startRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Start a ramp schedule',
      description:
        'Transitions the schedule from `ready` to `running`. The schedule must have\nat least one target rule attached — a schedule created without targets starts\nin `pending` and moves to `ready` automatically when the first target is\nattached via `/actions/add-target`.\n\nThe first step is processed immediately: interval-free steps advance right\naway; interval-based steps arm a timer. Once started, use `/actions/pause`\nto halt, `/actions/advance` to skip steps, or `/actions/rollback` to revert.\n',
      operationId: 'startRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.pauseRampScheduleParams,
    response: { 200: V1Model.pauseRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Pause a ramp schedule',
      description:
        'Pauses a `running` schedule. Traffic percentages are frozen at their current\nvalues; no step advancement happens while paused. Records `pausedAt` so that\ninterval timing can be correctly offset when the schedule resumes.\n\nUse `/actions/resume` to continue from the same step, or `/actions/rollback`\nto revert all rule effects entirely.\n',
      operationId: 'pauseRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.resumeRampScheduleParams,
    response: { 200: V1Model.resumeRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Resume a paused ramp schedule',
      description:
        'Resumes a `paused` schedule without moving the current step. Timing anchors\n(`phaseStartedAt`, `startedAt`) are shifted forward by the pause duration so\nthat interval-based steps continue from where they left off rather than\nrestarting their clock.\n\nDoes **not** advance to the next step — use `/actions/advance` if you also\nwant to skip the remainder of the current step.\n',
      operationId: 'resumeRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.retryRampScheduleParams,
    response: { 200: V1Model.retryRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: "Retry a ramp schedule's failed step",
      description:
        'When a step fails for a reason that may clear on its own, such as a\ndatabase timeout or a concurrent edit, the schedule holds at its current step\nand retries on a backoff: 5s, 10s, 30s, 1m, then doubling up to 30m. After 10\nfailed attempts it pauses. `stepFailure` on the schedule shows the attempt\ncount, the last error and when the next attempt is due.\n\nThis runs the next attempt now instead of waiting. It applies the same hold\nconditions the scheduler would — use `/actions/advance` to bypass them. A\nfailed attempt counts toward the limit and returns its error.\n',
      operationId: 'retryRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/rollback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.rollbackRampScheduleParams,
    body: V1Model.rollbackRampScheduleBody,
    response: { 200: V1Model.rollbackRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Roll back a ramp schedule',
      description:
        'Rewinds all ramp effects (rule coverage, targeting, etc.) to the starting\nposition and lands in terminal `rolled-back` status. The reason is persisted\nas `lastRollbackReason` (prefixed with `Manual: `) and surfaced in the UI.\n\nThis is also the correct response to a monitoring alert — when the\n`/status` endpoint returns `decision: "rollback"` or signals include\n`guardrail-failing`, call this endpoint with a descriptive `reason`.\n\nFrom this terminal state the schedule can be brought back to `ready` via\n`/actions/restart`, after which `/actions/start` will run it again.\n',
      operationId: 'rollbackRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/restart', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.restartRampScheduleParams,
    response: { 200: V1Model.restartRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Restart a terminal ramp schedule',
      description:
        'Brings a `rolled-back` (or `completed`) schedule back into `running` in a\nsingle call. Any prior start-on-date delays are cleared (`startedAt`,\n`phaseStartedAt`, etc. are reset), `currentStepIndex` is normalised to\n`-1`, then the same logic as `/actions/start` runs to apply start actions\nand advance through immediately-eligible steps.\n\nThe rollback that preceded this already rewound rule effects to the\nstarting position; this endpoint does **not** re-execute that rewind for\n`rolled-back` schedules. `completed` schedules are defensively rewound\nfirst.\n',
      operationId: 'restartRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/jump', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.jumpRampScheduleParams,
    body: V1Model.jumpRampScheduleBody,
    response: { 200: V1Model.jumpRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Jump to a specific step',
      description:
        "Teleports the schedule to `targetStepIndex` (forward or backward) and leaves\nit `paused`. Resets timing anchors so the destination step's interval starts\nfresh when the schedule is next resumed or started.\n\nPass `-1` to return to the pre-start position without applying rollback rule\npatches — useful for resetting a non-started schedule. For a full traffic\nrevert, use `/actions/rollback` instead.\n\nAccepts any non-terminal schedule status.\n",
      operationId: 'jumpRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/complete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.completeRampScheduleParams,
    body: V1Model.completeRampScheduleBody,
    response: { 200: V1Model.completeRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Complete a ramp schedule immediately',
      description:
        "Immediately applies the schedule's end-state rule patches (the equivalent\nof what would happen after the last step advances normally) and marks the\nschedule as `completed`, skipping any remaining steps.\n\nPass `disableRule: true` to also disable the linked rule (equivalent to\nthe cutoff-date-driven completion).\n",
      operationId: 'completeRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/approve-step', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.approveStepRampScheduleParams,
    response: { 200: V1Model.approveStepRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Approve the pending approval gate',
      description:
        'Clears whichever approval gate is currently pending on the schedule:\n\n- **Start gate** — a schedule created with `requiresStartApproval` sits in `ready` at step -1 with its rule disabled (zero traffic). Approving starts the ramp (or, if a future `startDate` is set, arms it to start on that date).\n- **Step gate** — the `holdConditions.requiresApproval` gate on the current step of a `running` schedule.\n\nFor a step gate, approval is the **final** gate: it can only be granted once every other hold has cleared. This endpoint rejects the request (`400`) if the step is not yet ready — while the interval timer is still counting down, or (for monitored steps) before fresh analysis is available or while a guardrail/health signal is failing. Poll `/status` and call this once it reports awaiting approval.\n\n**Non-monitored steps**: once the interval has elapsed, approving clears the last hold and advances immediately, chaining through subsequent instant steps.\n\n**Monitored steps**: approving clears the last hold and the agenda advances on its next tick (re-checking analysis first).\n\nDifferent from `/actions/advance`: `approve-step` works within the normal evaluation flow and refuses to skip ahead of the interval or any other unmet gate. Use `/actions/advance` to bypass all remaining holds.\n\nRequires update + publish (start gate) or review (step gate) permissions for the associated feature.\n',
      operationId: 'approveStepRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/add-target', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addTargetRampScheduleParams,
    body: V1Model.addTargetRampScheduleBody,
    response: { 200: V1Model.addTargetRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Add a target rule to a ramp schedule',
      description:
        'Attaches an additional feature rule to this ramp schedule. The `ruleId`\nmust identify a rule that is already published and must not already be\ncontrolled by another schedule. `environment` is accepted for backward\ncompatibility with pre-v2 ramps but is deprecated and no longer required.\n\nThis skips the revision review flow, so when the organization requires review\nanywhere it is limited to credentials that may bypass approval. The reviewed way\nto attach a plan is `PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule`\nfollowed by a publish.\n',
      operationId: 'addTargetRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/eject-target', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.ejectTargetRampScheduleParams,
    body: V1Model.ejectTargetRampScheduleBody,
    response: { 200: V1Model.ejectTargetRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Remove a target rule from a ramp schedule',
      description:
        'Detaches a target rule from this ramp schedule. Identify the target either\nby its `targetId` or by the `[ruleId, environment]` pair.\n\nIf this is the last target on the schedule, the schedule is deleted entirely\nand the response contains `deleted: true` instead of `rampSchedule`.\n',
      operationId: 'ejectTargetRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/advance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apiAdvanceRampScheduleParams,
    body: V1Model.apiAdvanceRampScheduleBody,
    response: { 200: V1Model.apiAdvanceRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Advance to the next step, overriding any holds',
      description:
        'Moves the schedule to the next step, bypassing **all** hold conditions —\ninterval, min sample size, and monitoring signal holds. Accepts `running`\nor `paused` status; if paused, the schedule is implicitly resumed (timing\nanchors recalculated) before the step moves.\n\n**Approval gate**: if the current step has an unsatisfied\n`holdConditions.requiresApproval` gate, this endpoint returns **409** by\ndefault. Either call `/actions/approve-step` first (recommended), or pass\n`force: true` to override the approval gate. `force: true` requires\n`FlagsBypassApprovals` permission and is logged in the audit trail.\n\n**Two common uses:**\n- **Post-interval monitoring hold** (`decision: "hold"`, interval elapsed): the\n  step timer has completed but a signal or guardrail is flagging concern. Use\n  this after reviewing the `/status` health summary and deciding to accept the\n  risk and proceed.\n- **Hard override**: skip a step regardless of where it is in its interval or\n  hold conditions (CI gate, external deployment pipeline).\n\nWhen to use other actions instead:\n- **`/actions/resume`** — restores a paused schedule without moving the step.\n- **`/actions/approve-step`** — clears only the approval gate; other conditions\n  still resolve naturally.\n- **`/actions/rollback`** — preferred response when `decision: "rollback"` or\n  signals include `guardrail-failing`.\n',
      operationId: 'apiAdvanceRampSchedule',
    },
  })
  .get('/v1/ramp-schedules/:id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRampScheduleStatusParams,
    response: { 200: V1Model.getRampScheduleStatusResponse200 },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Get ramp schedule status summary',
      description:
        'Returns a real-time status summary for a ramp schedule: current step, overall health decision, traffic quality, and per-metric effect sizes. Designed for CI pipeline integrations and monitoring dashboards that need a single call to determine whether it is safe to advance.',
      operationId: 'getRampScheduleStatus',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/set-monitoring-mode', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setMonitoringModeRampScheduleParams,
    body: V1Model.setMonitoringModeRampScheduleBody,
    response: { 200: 'RampSchedule', 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Set ramp monitoring mode',
      description:
        'Sets the user preference for ramp monitoring updates. In `manual` mode, automatic snapshot scheduling is disabled and operators must click Update manually. In `auto` mode, snapshots run automatically when the current step is monitored and the ramp is running.\n',
      operationId: 'setMonitoringModeRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/set-auto-update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setAutoUpdateRampScheduleParams,
    body: V1Model.setAutoUpdateRampScheduleBody,
    response: { 200: 'RampSchedule', 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Toggle automatic monitoring updates',
      description:
        'Deprecated alias for setting monitoring mode. Prefer `/actions/set-monitoring-mode`.\n',
      operationId: 'setAutoUpdateRampSchedule',
    },
  })
  .put('/v1/ramp-schedules/:id/monitoring', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRampScheduleMonitoringParams,
    body: V1Model.updateRampScheduleMonitoringBody,
    response: { 200: 'RampSchedule', 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Update ramp monitoring configuration',
      description:
        'Replaces the monitoring configuration. Health-action thresholds (`srmAction`, `noTrafficAction`, etc.) can be updated at any time.\n\nOnce a linked SafeRollout has started, `datasourceId`, `exposureQueryId`, the metric IDs and the snapshot cadence are all locked — stop and recreate the schedule to change the data source.\n\nChanges to guardrail or signal metric IDs take effect on the next analysis run.\n',
      operationId: 'updateRampScheduleMonitoring',
    },
  })
  .put('/v1/ramp-schedules/:id/lockdown', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRampScheduleLockdownParams,
    body: V1Model.updateRampScheduleLockdownBody,
    response: { 200: 'RampSchedule', 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Update ramp lockdown configuration',
      description:
        "Sets the lockdown mode. `locked` prevents other users from publishing unrelated changes to the parent feature while the ramp is running — useful when you want to ensure no external edits interfere with a live rollout. It does **not** affect the ramp's own auto-advancement or monitoring behavior; use `actions/pause` to halt the ramp itself. `none` removes the publishing restriction.\n",
      operationId: 'updateRampScheduleLockdown',
    },
  })
  .put('/v1/ramp-schedules/:id/steps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRampScheduleStepsParams,
    body: V1Model.updateRampScheduleStepsBody,
    response: { 200: V1Model.updateRampScheduleStepsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Update ramp schedule steps',
      description:
        'Fully replaces the steps array for a ramp schedule. Only allowed when the schedule is in a non-running, non-terminal state (`ready`, `pending`, or `paused`). Pause a running schedule first; restart a terminal schedule first.\n\nOn a schedule attached to a rule this skips the revision review flow, so when the organization requires review anywhere it is limited to credentials that may bypass approval.\n\n**Step actions** (coverage/targeting patches) are not accepted here — they change the SDK payload and must go through a feature revision draft. Existing step actions are preserved for each position. Use `PUT /v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule` to modify coverage/targeting.\n',
      operationId: 'updateRampScheduleSteps',
    },
  })
  .post('/v1/ramp-schedules/:id/actions/refresh-monitoring', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.refreshMonitoringRampScheduleParams,
    response: { 200: V1Model.refreshMonitoringRampScheduleResponse200 },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Trigger a manual monitoring update',
      description:
        "Queues a new analysis snapshot for the schedule's monitoring experiment.\nThe snapshot runs asynchronously — poll `GET /ramp-schedules/:id/status`\nuntil `snapshotAt` advances to confirm results are ready.\n\nOnly available when the schedule is within its monitored step window:\n- Not in a terminal state (`completed` or `rolled-back`).\n- Has at least one step with `monitored: true`.\n- `currentStepIndex` is within `[firstMonitoredStepIndex, lastMonitoredStepIndex]`.\n\nViolating any condition returns **409 Conflict** with a descriptive message.\n\nRequires the `runQueries` permission on the configured datasource (enforced via `canRunExperimentQueries`).\n",
      operationId: 'refreshMonitoringRampSchedule',
    },
  })
  .post('/v1/ramp-schedules/actions/rollback', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.rollbackMatchingRampSchedulesQuery,
    body: V1Model.rollbackMatchingRampSchedulesBody,
    response: { 200: V1Model.rollbackMatchingRampSchedulesResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Roll back matching ramp schedules',
      description:
        "Rolls back every `running` or `paused` ramp schedule that matches the query\nfilters. Built for an alerting tool's webhook, such as a Datadog monitor.\n\nEach filter takes comma-separated values and matches any of them; different\nfilters must all match. At least one filter is required.\n\nReturns each matched schedule and whether the rollback was applied or skipped,\nfor example because the API key can't publish its Feature Flag. Unknown body\nfields are ignored, so a tool can send its own payload.\n",
      operationId: 'rollbackMatchingRampSchedules',
    },
  })
  .post('/v1/ramp-schedules/actions/pause', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.pauseMatchingRampSchedulesQuery,
    body: V1Model.pauseMatchingRampSchedulesBody,
    response: { 200: V1Model.pauseMatchingRampSchedulesResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Pause matching ramp schedules',
      description:
        "Pauses every `running` ramp schedule that matches the query filters. Built\nfor an alerting tool's webhook, such as a Datadog monitor. Each schedule stays\npaused until someone calls `/actions/resume` on it.\n\nEach filter takes comma-separated values and matches any of them; different\nfilters must all match. With no filters, every running schedule is paused,\nfor example during a site-wide outage.\n\nReturns each matched schedule and whether the pause was applied or skipped,\nfor example because the API key can't publish its Feature Flag. Unknown body\nfields are ignored, so a tool can send its own payload.\n",
      operationId: 'pauseMatchingRampSchedules',
    },
  })
  .get('/v1/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listReportsQuery,
    response: { 200: V1Model.listReportsResponse200 },
    detail: { tags: ['reports'], summary: 'Get all reports', operationId: 'listReports' },
  })
  .post('/v1/reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postReportBody,
    response: { 200: V1Model.postReportResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['reports'], summary: 'Create a new report', operationId: 'postReport' },
  })
  .get('/v1/reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReportParams,
    response: { 200: V1Model.getReportResponse200 },
    detail: { tags: ['reports'], summary: 'Get a single report', operationId: 'getReport' },
  })
  .post('/v1/reports/:id/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postReportRefreshParams,
    response: { 200: V1Model.postReportRefreshResponse200 },
    detail: {
      tags: ['reports'],
      summary: 'Refresh a report by re-running its analysis',
      operationId: 'postReportRefresh',
    },
  })
  .put('/v1/reports/:id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putReportMetadataParams,
    body: V1Model.putReportMetadataBody,
    response: { 200: V1Model.putReportMetadataResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['reports'],
      summary: 'Update report metadata (title, description, visibility)',
      operationId: 'putReportMetadata',
    },
  })
  .put('/v1/reports/:id/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putReportSettingsParams,
    body: V1Model.putReportSettingsBody,
    response: { 200: V1Model.putReportSettingsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['reports'],
      summary: 'Update report analysis settings',
      description:
        'Updates the analysis settings for an existing report. Changes are staged and do not take effect until you call `POST /reports/:id/refresh`.',
      operationId: 'putReportSettings',
    },
  })
  .get('/v1/namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listNamespacesQuery,
    response: { 200: V1Model.listNamespacesResponse200 },
    detail: { tags: ['namespaces'], summary: 'Get all namespaces', operationId: 'listNamespaces' },
  })
  .post('/v1/namespaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postNamespaceBody,
    response: { 200: V1Model.postNamespaceResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['namespaces'], summary: 'Create a namespace', operationId: 'postNamespace' },
  })
  .get('/v1/namespaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getNamespaceParams,
    response: { 200: V1Model.getNamespaceResponse200 },
    detail: {
      tags: ['namespaces'],
      summary: 'Get a single namespace',
      operationId: 'getNamespace',
    },
  })
  .put('/v1/namespaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putNamespaceParams,
    body: V1Model.putNamespaceBody,
    response: { 200: V1Model.putNamespaceResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['namespaces'], summary: 'Update a namespace', operationId: 'putNamespace' },
  })
  .delete('/v1/namespaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteNamespaceParams,
    response: { 200: V1Model.deleteNamespaceResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['namespaces'],
      summary: 'Delete a namespace',
      description:
        'Permanently removes a namespace from the organization. Returns a 409 error if any active experiments currently reference this namespace — disable or remove those references first.',
      operationId: 'deleteNamespace',
    },
  })
  .get('/v1/namespaces/:id/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getNamespaceMembershipsParams,
    query: V1Model.getNamespaceMembershipsQuery,
    response: { 200: V1Model.getNamespaceMembershipsResponse200 },
    detail: {
      tags: ['namespaces'],
      summary: 'Get namespace membership',
      operationId: 'getNamespaceMemberships',
    },
  })
  .post('/v1/namespaces/:id/rotateSeed', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postNamespaceRotateSeedParams,
    body: V1Model.postNamespaceRotateSeedBody,
    response: { 200: V1Model.postNamespaceRotateSeedResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['namespaces'],
      summary: 'Rotate namespace seed',
      description:
        "⚠️ Dangerous: sets a new seed for a multiRange namespace. Every user's bucket position within the namespace is re-computed immediately, which re-randomizes traffic eligibility for **all** experiments currently using this namespace. Only do this if you intentionally want to reshuffle all allocations across experiments. This could be useful when re-using a namespace for a new set of experiments.",
      operationId: 'postNamespaceRotateSeed',
    },
  })
  .get('/v1/event-webhooks', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listEventWebhooksResponse200 },
    detail: {
      tags: ['event-webhooks'],
      summary: 'Get all event webhooks',
      operationId: 'listEventWebhooks',
    },
  })
  .post('/v1/event-webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postEventWebhookBody,
    response: { 200: V1Model.postEventWebhookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['event-webhooks'],
      summary: 'Create an event webhook',
      description:
        'The URL and header values can reference webhook secrets as `{{ KEY }}`, which are filled in at send time. A `datadog` webhook must use `POST` and send its API key in a `DD-API-KEY` header; see [Send changes to Datadog](https://docs.growthbook.io/integrations/datadog#send-changes-to-datadog).',
      operationId: 'postEventWebhook',
    },
  })
  .get('/v1/event-webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEventWebhookParams,
    response: { 200: V1Model.getEventWebhookResponse200 },
    detail: {
      tags: ['event-webhooks'],
      summary: 'Get a single event webhook',
      operationId: 'getEventWebhook',
    },
  })
  .put('/v1/event-webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putEventWebhookParams,
    body: V1Model.putEventWebhookBody,
    response: { 200: V1Model.putEventWebhookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['event-webhooks'],
      summary: 'Update an event webhook',
      operationId: 'putEventWebhook',
    },
  })
  .delete('/v1/event-webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteEventWebhookParams,
    response: { 200: V1Model.deleteEventWebhookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['event-webhooks'],
      summary: 'Delete an event webhook',
      operationId: 'deleteEventWebhook',
    },
  })
  .get('/v1/event-webhooks/:id/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listEventWebhookLogsParams,
    response: { 200: V1Model.listEventWebhookLogsResponse200 },
    detail: {
      tags: ['event-webhooks'],
      summary: 'Get the 50 most recent deliveries for an event webhook',
      operationId: 'listEventWebhookLogs',
    },
  })
  .post('/v1/event-webhooks/:id/test', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postEventWebhookTestParams,
    response: { 200: V1Model.postEventWebhookTestResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['event-webhooks'],
      summary: 'Send a test event to an event webhook',
      description: "Delivery is asynchronous; check the webhook's logs for the result.",
      operationId: 'postEventWebhookTest',
    },
  })
  .get('/v1/audits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAuditsQuery,
    response: { 200: V1Model.listAuditsResponse200 },
    detail: {
      tags: ['audits'],
      summary: 'Get audit history for an entity or entity type',
      description:
        "Includes changes to child entities (e.g. a feature's revisions). Newest first. Requires permission to view audit logs.",
      operationId: 'listAudits',
    },
  })
  .get('/v1/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listEventsQuery,
    response: { 200: V1Model.listEventsResponse200 },
    detail: {
      tags: ['audits'],
      summary: "Get the organization's event log",
      description:
        'The events that drive event webhooks and notifications. Newest first. Requires permission to view audit logs.',
      operationId: 'listEvents',
    },
  })
  .get('/v1/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEventParams,
    response: { 200: V1Model.getEventResponse200 },
    detail: { tags: ['audits'], summary: 'Get a single event', operationId: 'getEvent' },
  })
  .post('/v1/transform-copy', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postCopyTransformBody,
    response: { 200: V1Model.postCopyTransformResponse200 },
    detail: { tags: [], operationId: 'postCopyTransform' },
  })
  .get('/v1/dashboards/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDashboardParams,
    response: { 200: V1Model.getDashboardResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get a single dashboard',
      operationId: 'getDashboard',
    },
  })
  .put('/v1/dashboards/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDashboardParams,
    body: V1Model.updateDashboardBody,
    response: { 200: V1Model.updateDashboardResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Update a single dashboard',
      operationId: 'updateDashboard',
    },
  })
  .delete('/v1/dashboards/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDashboardParams,
    response: { 200: V1Model.deleteDashboardResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Delete a single dashboard',
      operationId: 'deleteDashboard',
    },
  })
  .get('/v1/dashboards', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listDashboardsResponse200 },
    detail: { tags: ['Dashboards'], summary: 'Get all dashboards', operationId: 'listDashboards' },
  })
  .post('/v1/dashboards', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createDashboardBody,
    response: { 200: V1Model.createDashboardResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Create a single dashboard',
      description:
        '**Deprecated.** Use [POST /v2/dashboards](#operation/createDashboardV2) instead.\n\nThis endpoint does not accept an `owner` and always assigns the dashboard to the authenticated user. A dashboard created with an organization secret API key, which has no associated user, therefore has no owner. The v2 endpoint accepts an `owner` (userId or email) and requires one when authenticating with an organization secret API key.',
      operationId: 'createDashboard',
    },
  })
  .get('/v1/dashboards/by-experiment/:experimentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDashboardsForExperimentParams,
    response: { 200: V1Model.getDashboardsForExperimentResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get all dashboards for an experiment',
      operationId: 'getDashboardsForExperiment',
    },
  })
  .get('/v1/contextual-bandits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContextualBanditParams,
    response: { 200: V1Model.getContextualBanditResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Get a single contextualBandit',
      operationId: 'getContextualBandit',
    },
  })
  .put('/v1/contextual-bandits/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateContextualBanditParams,
    body: V1Model.updateContextualBanditBody,
    response: { 200: V1Model.updateContextualBanditResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Update a single contextualBandit',
      operationId: 'updateContextualBandit',
    },
  })
  .delete('/v1/contextual-bandits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteContextualBanditParams,
    response: { 200: V1Model.deleteContextualBanditResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Delete a single contextualBandit',
      operationId: 'deleteContextualBandit',
    },
  })
  .get('/v1/contextual-bandits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listContextualBanditsQuery,
    response: { 200: V1Model.listContextualBanditsResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Get all contextualBandits',
      operationId: 'listContextualBandits',
    },
  })
  .post('/v1/contextual-bandits', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createContextualBanditBody,
    response: { 200: V1Model.createContextualBanditResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Create a single contextualBandit',
      operationId: 'createContextualBandit',
    },
  })
  .post('/v1/contextual-bandits/:id/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.startContextualBanditParams,
    response: { 200: V1Model.startContextualBanditResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Start a Contextual Bandit',
      operationId: 'startContextualBandit',
    },
  })
  .post('/v1/contextual-bandits/:id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.stopContextualBanditParams,
    response: { 200: V1Model.stopContextualBanditResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Stop a Contextual Bandit',
      operationId: 'stopContextualBandit',
    },
  })
  .post('/v1/contextual-bandits/:id/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.refreshContextualBanditParams,
    response: { 200: V1Model.refreshContextualBanditResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Trigger a Contextual Bandit snapshot refresh',
      operationId: 'refreshContextualBandit',
    },
  })
  .post('/v1/contextual-bandits/:id/variations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateContextualBanditVariationsParams,
    body: V1Model.updateContextualBanditVariationsBody,
    response: { 200: V1Model.updateContextualBanditVariationsResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Add or remove Contextual Bandit variations',
      description:
        "Adds and/or removes variations on a Contextual Bandit. Send `addVariations` and `removeVariationIds` independently; both are optional. New arms must carry a `values` entry for each linked feature. Running CBs publish the linked-feature updates; draft CBs stage them until start. Under an approval flow, unapproved drafts leave the added arm `pending` (zero weight, filtered from the SDK) until every linked feature's draft is live. Removed arms are tombstoned; their ids can never be re-added. Weights are reconciled server-side.",
      operationId: 'updateContextualBanditVariations',
    },
  })
  .post('/v1/contextual-bandits/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelContextualBanditParams,
    response: { 200: V1Model.cancelContextualBanditResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Cancel a running Contextual Bandit snapshot refresh',
      operationId: 'cancelContextualBandit',
    },
  })
  .get('/v1/contextual-bandits/:id/visual-changesets', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listContextualBanditVisualChangesetsParams,
    response: { 200: V1Model.listContextualBanditVisualChangesetsResponse200 },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'List visual changesets for a Contextual Bandit',
      operationId: 'listContextualBanditVisualChangesets',
    },
  })
  .post('/v1/contextual-bandits/:id/visual-changesets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postContextualBanditVisualChangesetsParams,
    body: V1Model.postContextualBanditVisualChangesetsBody,
    response: {
      200: V1Model.postContextualBanditVisualChangesetsResponse200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['ContextualBandits'],
      summary: 'Create a visual changeset for a Contextual Bandit',
      operationId: 'postContextualBanditVisualChangesets',
    },
  })
  .get('/v1/contextual-bandit-queries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContextualBanditQueryParams,
    response: { 200: V1Model.getContextualBanditQueryResponse200 },
    detail: {
      tags: ['ContextualBanditQueries'],
      summary: 'Get a single contextualBanditQuery',
      operationId: 'getContextualBanditQuery',
    },
  })
  .put('/v1/contextual-bandit-queries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateContextualBanditQueryParams,
    body: V1Model.updateContextualBanditQueryBody,
    response: { 200: V1Model.updateContextualBanditQueryResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBanditQueries'],
      summary: 'Update a single contextualBanditQuery',
      operationId: 'updateContextualBanditQuery',
    },
  })
  .delete('/v1/contextual-bandit-queries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteContextualBanditQueryParams,
    response: { 200: V1Model.deleteContextualBanditQueryResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBanditQueries'],
      summary: 'Delete a single contextualBanditQuery',
      operationId: 'deleteContextualBanditQuery',
    },
  })
  .get('/v1/contextual-bandit-queries', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listContextualBanditQueriesQuery,
    response: { 200: V1Model.listContextualBanditQueriesResponse200 },
    detail: {
      tags: ['ContextualBanditQueries'],
      summary: 'Get all contextualBanditQueries',
      operationId: 'listContextualBanditQueries',
    },
  })
  .post('/v1/contextual-bandit-queries', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createContextualBanditQueryBody,
    response: { 200: V1Model.createContextualBanditQueryResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ContextualBanditQueries'],
      summary: 'Create a single contextualBanditQuery',
      operationId: 'createContextualBanditQuery',
    },
  })
  .get('/v1/interleaving-exposure-queries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInterleavingExposureQueryParams,
    response: { 200: V1Model.getInterleavingExposureQueryResponse200 },
    detail: {
      tags: ['InterleavingExposureQueries'],
      summary: 'Get a single interleavingExposureQuery',
      operationId: 'getInterleavingExposureQuery',
    },
  })
  .put('/v1/interleaving-exposure-queries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateInterleavingExposureQueryParams,
    body: V1Model.updateInterleavingExposureQueryBody,
    response: { 200: V1Model.updateInterleavingExposureQueryResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['InterleavingExposureQueries'],
      summary: 'Update a single interleavingExposureQuery',
      operationId: 'updateInterleavingExposureQuery',
    },
  })
  .delete('/v1/interleaving-exposure-queries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteInterleavingExposureQueryParams,
    response: { 200: V1Model.deleteInterleavingExposureQueryResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['InterleavingExposureQueries'],
      summary: 'Delete a single interleavingExposureQuery',
      operationId: 'deleteInterleavingExposureQuery',
    },
  })
  .get('/v1/interleaving-exposure-queries', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listInterleavingExposureQueriesQuery,
    response: { 200: V1Model.listInterleavingExposureQueriesResponse200 },
    detail: {
      tags: ['InterleavingExposureQueries'],
      summary: 'Get all interleavingExposureQueries',
      operationId: 'listInterleavingExposureQueries',
    },
  })
  .post('/v1/interleaving-exposure-queries', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createInterleavingExposureQueryBody,
    response: { 200: V1Model.createInterleavingExposureQueryResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['InterleavingExposureQueries'],
      summary: 'Create a single interleavingExposureQuery',
      operationId: 'createInterleavingExposureQuery',
    },
  })
  .get('/v1/interleavings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInterleavingParams,
    response: { 200: V1Model.getInterleavingResponse200 },
    detail: {
      tags: ['Interleavings'],
      summary: 'Get a single interleaving',
      operationId: 'getInterleaving',
    },
  })
  .put('/v1/interleavings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateInterleavingParams,
    body: V1Model.updateInterleavingBody,
    response: { 200: V1Model.updateInterleavingResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Interleavings'],
      summary: 'Update a single interleaving',
      description:
        'Archive an interleaving experiment by setting `archived`. Use the start and stop endpoints to change its status.',
      operationId: 'updateInterleaving',
    },
  })
  .delete('/v1/interleavings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteInterleavingParams,
    response: { 200: V1Model.deleteInterleavingResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Interleavings'],
      summary: 'Delete a single interleaving',
      description:
        'Permanently deletes an interleaving experiment and its results snapshots. Archive instead to keep the results.',
      operationId: 'deleteInterleaving',
    },
  })
  .get('/v1/interleavings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listInterleavingsQuery,
    response: { 200: V1Model.listInterleavingsResponse200 },
    detail: {
      tags: ['Interleavings'],
      summary: 'Get all interleavings',
      operationId: 'listInterleavings',
    },
  })
  .post('/v1/interleavings', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createInterleavingBody,
    response: { 200: V1Model.createInterleavingResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Interleavings'],
      summary: 'Create a single interleaving',
      operationId: 'createInterleaving',
    },
  })
  .post('/v1/interleavings/:id/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.startInterleavingParams,
    response: { 200: V1Model.startInterleavingResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Interleavings'],
      summary: 'Start an interleaving experiment',
      description:
        'Starts serving the interleaving to SDKs in its enabled environments. A stopped interleaving can be started again; its start date is kept.',
      operationId: 'startInterleaving',
    },
  })
  .post('/v1/interleavings/:id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.stopInterleavingParams,
    response: { 200: V1Model.stopInterleavingResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Interleavings'],
      summary: 'Stop an interleaving experiment',
      description:
        'Removes the interleaving from SDK payloads, so `interleave()` falls back to `fallbackConfig`.',
      operationId: 'stopInterleaving',
    },
  })
  .post('/v1/interleavings/:id/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.refreshInterleavingParams,
    response: { 200: V1Model.refreshInterleavingResponse200 },
    detail: {
      tags: ['Interleavings'],
      summary: 'Refresh interleaving experiment results',
      description:
        'Creates a results snapshot and starts its metric queries against the Data Source. The experiment must have been started and have at least one metric. Queries run asynchronously; poll the snapshot until its `status` is `success` or `error`.',
      operationId: 'refreshInterleaving',
    },
  })
  .get('/v1/interleavings/:id/results', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInterleavingResultsParams,
    response: { 200: V1Model.getInterleavingResultsResponse200 },
    detail: {
      tags: ['Interleavings'],
      summary: 'Get the latest interleaving experiment results',
      description:
        'Returns the most recent successful `snapshot` and the status-only `latest` run. Poll `latest` while a refresh is in progress; `snapshot` remains null until a run succeeds.',
      operationId: 'getInterleavingResults',
    },
  })
  .get('/v1/interleavings/:id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInterleavingStatusParams,
    response: { 200: V1Model.getInterleavingStatusResponse200 },
    detail: {
      tags: ['Interleavings'],
      summary: 'Get interleaving experiment run status',
      description:
        'Just the status of the most recent results run (id, status, queries, timestamps). A lightweight alternative to the full results endpoint, intended for polling while a run is in progress.',
      operationId: 'getInterleavingStatus',
    },
  })
  .get('/v1/interleavings/:id/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listInterleavingSnapshotsParams,
    query: V1Model.listInterleavingSnapshotsQuery,
    response: { 200: V1Model.listInterleavingSnapshotsResponse200 },
    detail: {
      tags: ['Interleavings'],
      summary: 'List interleaving experiment results snapshots',
      description: 'Newest snapshot first, regardless of status.',
      operationId: 'listInterleavingSnapshots',
    },
  })
  .get('/v1/interleavings/:id/snapshots/:snapshotId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInterleavingSnapshotParams,
    response: { 200: V1Model.getInterleavingSnapshotResponse200 },
    detail: {
      tags: ['Interleavings'],
      summary: 'Get an interleaving experiment results snapshot',
      operationId: 'getInterleavingSnapshot',
    },
  })
  .get('/v1/custom-fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listCustomFieldsQuery,
    response: { 200: V1Model.listCustomFieldsResponse200 },
    detail: {
      tags: ['CustomFields'],
      summary: 'Get all custom fields',
      operationId: 'listCustomFields',
    },
  })
  .post('/v1/custom-fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createCustomFieldBody,
    response: { 200: V1Model.createCustomFieldResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['CustomFields'],
      summary: 'Create a single customField',
      operationId: 'createCustomField',
    },
  })
  .get('/v1/custom-fields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCustomFieldParams,
    response: { 200: V1Model.getCustomFieldResponse200 },
    detail: {
      tags: ['CustomFields'],
      summary: 'Get a single customField',
      operationId: 'getCustomField',
    },
  })
  .put('/v1/custom-fields/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateCustomFieldParams,
    body: V1Model.updateCustomFieldBody,
    response: { 200: V1Model.updateCustomFieldResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['CustomFields'],
      summary: 'Update a single customField',
      operationId: 'updateCustomField',
    },
  })
  .delete('/v1/custom-fields/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteCustomFieldParams,
    query: V1Model.deleteCustomFieldQuery,
    response: { 200: V1Model.deleteCustomFieldResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['CustomFields'],
      summary: 'Delete a single customField',
      operationId: 'deleteCustomField',
    },
  })
  .get('/v1/metric-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMetricGroupParams,
    response: { 200: V1Model.getMetricGroupResponse200 },
    detail: {
      tags: ['MetricGroups'],
      summary: 'Get a single metricGroup',
      operationId: 'getMetricGroup',
    },
  })
  .put('/v1/metric-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateMetricGroupParams,
    body: V1Model.updateMetricGroupBody,
    response: { 200: V1Model.updateMetricGroupResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['MetricGroups'],
      summary: 'Update a single metricGroup',
      operationId: 'updateMetricGroup',
    },
  })
  .delete('/v1/metric-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteMetricGroupParams,
    response: { 200: V1Model.deleteMetricGroupResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['MetricGroups'],
      summary: 'Delete a single metricGroup',
      operationId: 'deleteMetricGroup',
    },
  })
  .get('/v1/metric-groups', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listMetricGroupsResponse200 },
    detail: {
      tags: ['MetricGroups'],
      summary: 'Get all metricGroups',
      operationId: 'listMetricGroups',
    },
  })
  .post('/v1/metric-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createMetricGroupBody,
    response: { 200: V1Model.createMetricGroupResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['MetricGroups'],
      summary: 'Create a single metricGroup',
      operationId: 'createMetricGroup',
    },
  })
  .get('/v1/teams/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTeamParams,
    response: { 200: V1Model.getTeamResponse200 },
    detail: { tags: ['Teams'], summary: 'Get a single team', operationId: 'getTeam' },
  })
  .put('/v1/teams/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTeamParams,
    body: V1Model.updateTeamBody,
    response: { 200: V1Model.updateTeamResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['Teams'], summary: 'Update a single team', operationId: 'updateTeam' },
  })
  .delete('/v1/teams/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTeamParams,
    query: V1Model.deleteTeamQuery,
    response: { 200: V1Model.deleteTeamResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['Teams'], summary: 'Delete a single team', operationId: 'deleteTeam' },
  })
  .get('/v1/teams', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listTeamsResponse200 },
    detail: { tags: ['Teams'], summary: 'Get all teams', operationId: 'listTeams' },
  })
  .post('/v1/teams', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createTeamBody,
    response: { 200: V1Model.createTeamResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['Teams'], summary: 'Create a single team', operationId: 'createTeam' },
  })
  .post('/v1/teams/:id/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addTeamMembersParams,
    body: V1Model.addTeamMembersBody,
    response: { 200: V1Model.addTeamMembersResponse200, 202: 'ConfirmationHeld' },
    detail: { tags: ['Teams'], summary: 'Add members to team', operationId: 'addTeamMembers' },
  })
  .delete('/v1/teams/:id/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeTeamMemberParams,
    body: V1Model.removeTeamMemberBody,
    response: { 200: V1Model.removeTeamMemberResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Teams'],
      summary: 'Remove members from team',
      operationId: 'removeTeamMember',
    },
  })
  .get('/v1/experiment-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentTemplateParams,
    response: { 200: V1Model.getExperimentTemplateResponse200 },
    detail: {
      tags: ['ExperimentTemplates'],
      summary: 'Get a single experimentTemplate',
      operationId: 'getExperimentTemplate',
    },
  })
  .put('/v1/experiment-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateExperimentTemplateParams,
    body: V1Model.updateExperimentTemplateBody,
    response: { 200: V1Model.updateExperimentTemplateResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ExperimentTemplates'],
      summary: 'Update a single experimentTemplate',
      operationId: 'updateExperimentTemplate',
    },
  })
  .delete('/v1/experiment-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteExperimentTemplateParams,
    response: { 200: V1Model.deleteExperimentTemplateResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ExperimentTemplates'],
      summary: 'Delete a single experimentTemplate',
      operationId: 'deleteExperimentTemplate',
    },
  })
  .get('/v1/experiment-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listExperimentTemplatesQuery,
    response: { 200: V1Model.listExperimentTemplatesResponse200 },
    detail: {
      tags: ['ExperimentTemplates'],
      summary: 'Get all experimentTemplates',
      operationId: 'listExperimentTemplates',
    },
  })
  .post('/v1/experiment-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createExperimentTemplateBody,
    response: { 200: V1Model.createExperimentTemplateResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ExperimentTemplates'],
      summary: 'Create a single experimentTemplate',
      operationId: 'createExperimentTemplate',
    },
  })
  .post('/v1/experiment-templates/bulk-import', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.bulkImportExperimentTemplatesBody,
    response: { 200: V1Model.bulkImportExperimentTemplatesResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ExperimentTemplates'],
      summary: 'Bulk create or update experiment templates',
      operationId: 'bulkImportExperimentTemplates',
    },
  })
  .post('/v1/product-analytics/metric-exploration', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postMetricExplorationQuery,
    body: V1Model.postMetricExplorationBody,
    response: { 200: V1Model.postMetricExplorationResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Create a Metric based visualization',
      operationId: 'postMetricExploration',
    },
  })
  .post('/v1/product-analytics/fact-table-exploration', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postFactTableExplorationQuery,
    body: V1Model.postFactTableExplorationBody,
    response: { 200: V1Model.postFactTableExplorationResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Run a Fact Table based visualization',
      operationId: 'postFactTableExploration',
    },
  })
  .post('/v1/product-analytics/data-source-exploration', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postDataSourceExplorationQuery,
    body: V1Model.postDataSourceExplorationBody,
    response: { 200: V1Model.postDataSourceExplorationResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Create a Data Source based visualization',
      operationId: 'postDataSourceExploration',
    },
  })
  .post('/v1/product-analytics/sql-exploration', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postSqlExplorationQuery,
    body: V1Model.postSqlExplorationBody,
    response: { 200: V1Model.postSqlExplorationResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Create a SQL based visualization',
      operationId: 'postSqlExploration',
    },
  })
  .post('/v1/product-analytics/funnel-exploration', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postFunnelExplorationQuery,
    body: V1Model.postFunnelExplorationBody,
    response: { 200: V1Model.postFunnelExplorationResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Run a Funnel based visualization',
      operationId: 'postFunnelExploration',
    },
  })
  .post('/v1/product-analytics/journey-exploration', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postJourneyExplorationQuery,
    body: V1Model.postJourneyExplorationBody,
    response: { 200: V1Model.postJourneyExplorationResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Run a User Journey based visualization',
      operationId: 'postJourneyExploration',
    },
  })
  .get('/v1/product-analytics/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchProductAnalyticsResourcesQuery,
    response: { 200: V1Model.searchProductAnalyticsResourcesResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Search Product Analytics resources',
      operationId: 'searchProductAnalyticsResources',
    },
  })
  .get('/v1/product-analytics/columns', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getProductAnalyticsColumnsQuery,
    response: { 200: V1Model.getProductAnalyticsColumnsResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'List columns available to a Product Analytics exploration',
      operationId: 'getProductAnalyticsColumns',
    },
  })
  .post('/v1/product-analytics/column-values', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.getProductAnalyticsColumnValuesBody,
    response: { 200: V1Model.getProductAnalyticsColumnValuesResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Fetch values for Product Analytics string columns',
      operationId: 'getProductAnalyticsColumnValues',
    },
  })
  .get('/v1/product-analytics/explorations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProductAnalyticsExplorationParams,
    response: { 200: V1Model.getProductAnalyticsExplorationResponse200 },
    detail: {
      tags: ['AnalyticsExplorations'],
      summary: 'Get a Product Analytics exploration',
      operationId: 'getProductAnalyticsExploration',
    },
  })
  .get('/v1/ramp-schedule-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRampScheduleTemplateParams,
    response: { 200: V1Model.getRampScheduleTemplateResponse200 },
    detail: {
      tags: ['RampScheduleTemplates'],
      summary: 'Get a single rampScheduleTemplate',
      operationId: 'getRampScheduleTemplate',
    },
  })
  .put('/v1/ramp-schedule-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRampScheduleTemplateParams,
    body: V1Model.updateRampScheduleTemplateBody,
    response: { 200: V1Model.updateRampScheduleTemplateResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['RampScheduleTemplates'],
      summary: 'Update a single rampScheduleTemplate',
      operationId: 'updateRampScheduleTemplate',
    },
  })
  .delete('/v1/ramp-schedule-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteRampScheduleTemplateParams,
    response: { 200: V1Model.deleteRampScheduleTemplateResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['RampScheduleTemplates'],
      summary: 'Delete a single rampScheduleTemplate',
      operationId: 'deleteRampScheduleTemplate',
    },
  })
  .get('/v1/ramp-schedule-templates', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listRampScheduleTemplatesResponse200 },
    detail: {
      tags: ['RampScheduleTemplates'],
      summary: 'Get all rampScheduleTemplates',
      operationId: 'listRampScheduleTemplates',
    },
  })
  .post('/v1/ramp-schedule-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createRampScheduleTemplateBody,
    response: { 200: V1Model.createRampScheduleTemplateResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['RampScheduleTemplates'],
      summary: 'Create a single rampScheduleTemplate',
      operationId: 'createRampScheduleTemplate',
    },
  })
  .get('/v1/ramp-schedules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRampScheduleParams,
    response: { 200: V1Model.getRampScheduleResponse200 },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Get a single rampSchedule',
      operationId: 'getRampSchedule',
    },
  })
  .put('/v1/ramp-schedules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRampScheduleParams,
    body: V1Model.updateRampScheduleBody,
    response: { 200: V1Model.updateRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Update a single rampSchedule',
      description:
        'Updates the name, steps, endActions, startDate, or cutoffDate of a ramp schedule.\n\nOnly allowed when the schedule is in `pending`, `ready`, or `paused` status.\n\nChanging `steps`, `startActions`, `endActions`, `startDate`, or `cutoffDate` on a\nschedule that is attached to a rule skips the revision review flow, so when the\norganization requires review anywhere it is limited to credentials that may\nbypass approval. Otherwise stage a new plan on a draft revision and publish it.\n\n**targetId shorthand**: When providing `steps` or `endActions`, you may omit `targetId`\n(or pass `"t1"`) in each action. If the schedule has exactly one active target, the server\nwill resolve it automatically. For schedules with multiple targets, provide the explicit\ntarget UUID from `targets[].id`.\n\n**Coverage on monitored steps**: See the create endpoint description for details\non how `coverage` is interpreted for monitored steps (total enrollment, not\nvariation-1 exposure).\n',
      operationId: 'updateRampSchedule',
    },
  })
  .delete('/v1/ramp-schedules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteRampScheduleParams,
    response: { 200: V1Model.deleteRampScheduleResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['ramp-schedules'],
      summary: 'Delete a single rampSchedule',
      description:
        'Permanently deletes a ramp schedule. This does not undo any rule patches that\nwere already applied by completed steps.\n',
      operationId: 'deleteRampSchedule',
    },
  })
  .get('/v1/learnings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getLearningParams,
    response: { 200: V1Model.getLearningResponse200 },
    detail: { tags: ['Learnings'], summary: 'Get a single learning', operationId: 'getLearning' },
  })
  .put('/v1/learnings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateLearningParams,
    body: V1Model.updateLearningBody,
    response: { 200: V1Model.updateLearningResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Learnings'],
      summary: 'Update a single learning',
      operationId: 'updateLearning',
    },
  })
  .delete('/v1/learnings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteLearningParams,
    response: { 200: V1Model.deleteLearningResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Learnings'],
      summary: 'Delete a single learning',
      operationId: 'deleteLearning',
    },
  })
  .get('/v1/learnings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listLearningsQuery,
    response: { 200: V1Model.listLearningsResponse200 },
    detail: { tags: ['Learnings'], summary: 'Get all learnings', operationId: 'listLearnings' },
  })
  .post('/v1/learnings', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createLearningBody,
    response: { 200: V1Model.createLearningResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Learnings'],
      summary: 'Create a single learning',
      operationId: 'createLearning',
    },
  })
  .post('/v1/learnings/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.searchLearningsBody,
    response: { 200: V1Model.searchLearningsResponse200 },
    detail: {
      tags: ['Learnings'],
      summary: 'Search saved Learnings by meaning rather than keyword',
      operationId: 'searchLearnings',
    },
  })
  .get('/v1/holdouts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getHoldoutParams,
    response: { 200: V1Model.getHoldoutResponse200 },
    detail: { tags: ['Holdouts'], summary: 'Get a single holdout', operationId: 'getHoldout' },
  })
  .put('/v1/holdouts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateHoldoutParams,
    body: V1Model.updateHoldoutBody,
    response: { 200: V1Model.updateHoldoutResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Holdouts'],
      summary: 'Update a single holdout',
      description:
        'Updates a Holdout. Use the start, start-analysis, and stop endpoints to move it through its lifecycle.',
      operationId: 'updateHoldout',
    },
  })
  .get('/v1/holdouts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listHoldoutsQuery,
    response: { 200: V1Model.listHoldoutsResponse200 },
    detail: { tags: ['Holdouts'], summary: 'Get all holdouts', operationId: 'listHoldouts' },
  })
  .post('/v1/holdouts', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createHoldoutBody,
    response: { 200: V1Model.createHoldoutResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Holdouts'],
      summary: 'Create a single holdout',
      description:
        'Creates a Holdout. The Holdout starts in the `draft` stage. Use the start endpoint to start it.',
      operationId: 'createHoldout',
    },
  })
  .post('/v1/holdouts/:id/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.startHoldoutParams,
    response: {
      200: V1Model.startHoldoutResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.startHoldoutResponse409,
    },
    detail: {
      tags: ['Holdouts'],
      summary: "Start the Holdout's Active Period",
      description:
        'Feature Flags and Experiments can be added during this period while the Holdout measures their cumulative impact.',
      operationId: 'startHoldout',
    },
  })
  .post('/v1/holdouts/:id/start-analysis', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.startHoldoutAnalysisParams,
    response: {
      200: V1Model.startHoldoutAnalysisResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.startHoldoutAnalysisResponse409,
    },
    detail: {
      tags: ['Holdouts'],
      summary: "Start the Holdout's Analysis Period",
      description:
        'Move the holdout into an analysis phase. New Feature Flags and Experiments can no longer be added, but existing traffic splits remain active for existing and new traffic. Results exclude data from before the analysis period so you can measure the cumulative impact after changes are frozen.',
      operationId: 'startHoldoutAnalysis',
    },
  })
  .post('/v1/holdouts/:id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.stopHoldoutParams,
    response: {
      200: V1Model.stopHoldoutResponse200,
      202: 'ConfirmationHeld',
      409: V1Model.stopHoldoutResponse409,
    },
    detail: { tags: ['Holdouts'], summary: 'Stop a Holdout', operationId: 'stopHoldout' },
  })
  .get('/v1/auto-runs', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listAutoRunsResponse200 },
    detail: { tags: ['AutoRuns'], summary: 'Get all autoRuns', operationId: 'listAutoRuns' },
  })
  .post('/v1/auto-runs', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createAutoRunBody,
    response: { 200: V1Model.createAutoRunResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['AutoRuns'],
      summary: 'Create a single autoRun',
      operationId: 'createAutoRun',
    },
  })
  .get('/v1/auto-runs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAutoRunParams,
    response: { 200: V1Model.getAutoRunResponse200 },
    detail: { tags: ['AutoRuns'], summary: 'Get a single autoRun', operationId: 'getAutoRun' },
  })
  .put('/v1/auto-runs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAutoRunParams,
    body: V1Model.updateAutoRunBody,
    response: { 200: V1Model.updateAutoRunResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['AutoRuns'],
      summary: 'Update a single autoRun',
      operationId: 'updateAutoRun',
    },
  })
  .post('/v1/auto-runs/:id/artifacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appendAutoRunArtifactParams,
    body: V1Model.appendAutoRunArtifactBody,
    response: { 200: 'AutoRun', 202: 'ConfirmationHeld' },
    detail: {
      tags: ['AutoRuns'],
      summary: 'Record something an auto run created',
      operationId: 'appendAutoRunArtifact',
    },
  })
  .get('/v1/populations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listPopulationsQuery,
    response: { 200: V1Model.listPopulationsResponse200 },
    detail: {
      tags: ['Populations'],
      summary: 'Get all populations',
      operationId: 'listPopulations',
    },
  })
  .post('/v1/populations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createPopulationBody,
    response: { 200: V1Model.createPopulationResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Populations'],
      summary: 'Create a single population',
      operationId: 'createPopulation',
    },
  })
  .get('/v1/populations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPopulationParams,
    response: { 200: V1Model.getPopulationResponse200 },
    detail: {
      tags: ['Populations'],
      summary: 'Get a single population',
      operationId: 'getPopulation',
    },
  })
  .put('/v1/populations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updatePopulationParams,
    body: V1Model.updatePopulationBody,
    response: { 200: V1Model.updatePopulationResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Populations'],
      summary: 'Update a single population',
      operationId: 'updatePopulation',
    },
  })
  .delete('/v1/populations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletePopulationParams,
    response: { 200: V1Model.deletePopulationResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Populations'],
      summary: 'Delete a single population',
      operationId: 'deletePopulation',
    },
  })
  .get('/v1/webhook-secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWebhookSecretParams,
    response: { 200: V1Model.getWebhookSecretResponse200 },
    detail: {
      tags: ['WebhookSecrets'],
      summary: 'Get a single webhookSecret',
      operationId: 'getWebhookSecret',
    },
  })
  .delete('/v1/webhook-secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteWebhookSecretParams,
    response: { 200: V1Model.deleteWebhookSecretResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['WebhookSecrets'],
      summary: 'Delete a single webhookSecret',
      operationId: 'deleteWebhookSecret',
    },
  })
  .get('/v1/webhook-secrets', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listWebhookSecretsResponse200 },
    detail: {
      tags: ['WebhookSecrets'],
      summary: 'Get all webhookSecrets',
      operationId: 'listWebhookSecrets',
    },
  })
  .get('/v1/sdk-connections/:id/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listSdkConnectionWebhooksParams,
    response: { 200: V1Model.listSdkConnectionWebhooksResponse200 },
    detail: {
      tags: ['SdkWebhooks'],
      summary: 'Get the webhooks for an SDK Connection',
      operationId: 'listSdkConnectionWebhooks',
    },
  })
  .post('/v1/sdk-connections/:id/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkConnectionWebhookParams,
    body: V1Model.postSdkConnectionWebhookBody,
    response: { 200: V1Model.postSdkConnectionWebhookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['SdkWebhooks'],
      summary: 'Add a webhook to an SDK Connection',
      description:
        "Called whenever the connection's payload changes. `httpMethod` defaults to POST. More than one webhook per organization requires a paid plan. The change is recorded as a published revision of the connection. When the organization requires approvals for the connection, add it in a draft revision instead (`POST /sdk-connections-revisions/{id}/new/webhooks`), or pass `bypassApproval`.",
      operationId: 'postSdkConnectionWebhook',
    },
  })
  .put('/v1/sdk-webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putSdkWebhookParams,
    body: V1Model.putSdkWebhookBody,
    response: { 200: V1Model.putSdkWebhookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['SdkWebhooks'],
      summary: 'Update an SDK webhook',
      description:
        "The webhook fires once after an update, and the change is recorded as a published revision of each connection it fires for. Webhooks managed by the Vercel integration can't be changed. When the organization requires approvals for a connection the webhook fires for, change it in a draft revision instead (`PUT /sdk-connections-revisions/{id}/new/webhooks/{webhookId}`), or pass `bypassApproval`.",
      operationId: 'putSdkWebhook',
    },
  })
  .delete('/v1/sdk-webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSdkWebhookParams,
    body: V1Model.deleteSdkWebhookBody,
    response: { 200: V1Model.deleteSdkWebhookResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['SdkWebhooks'],
      summary: 'Delete an SDK webhook',
      description:
        "The removal is recorded as a published revision of each connection the webhook fired for. Webhooks managed by the Vercel integration can't be deleted here. When the organization requires approvals for a connection the webhook fires for, remove it in a draft revision instead (`DELETE /sdk-connections-revisions/{id}/new/webhooks/{webhookId}`), or pass `bypassApproval`.",
      operationId: 'deleteSdkWebhook',
    },
  })
  .post('/v1/sdk-webhooks/:id/test', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSdkWebhookTestParams,
    response: { 200: V1Model.postSdkWebhookTestResponse200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['SdkWebhooks'],
      summary: 'Fire an SDK webhook now',
      description: 'Returns the webhook with the outcome in `error` / `lastSuccess`.',
      operationId: 'postSdkWebhookTest',
    },
  })
