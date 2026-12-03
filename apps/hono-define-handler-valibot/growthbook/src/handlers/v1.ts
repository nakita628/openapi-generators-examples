import { Hono } from 'hono'
import {
  getV1FeaturesHandler,
  postV1FeaturesHandler,
  getV1FeaturesIdHandler,
  postV1FeaturesIdHandler,
  deleteV1FeaturesIdHandler,
  postV1FeaturesIdToggleHandler,
  postV1FeaturesIdRevertHandler,
  getV1FeatureKeysHandler,
  getV1StaleFeaturesHandler,
  getV1RevisionsHandler,
  getV1FeaturesIdRevisionsHandler,
  postV1FeaturesIdRevisionsHandler,
  getV1FeaturesIdRevisionsLatestHandler,
  getV1FeaturesIdRevisionsVersionHandler,
  putV1FeaturesIdRevisionsVersionMetadataHandler,
  putV1FeaturesIdRevisionsVersionDefaultValueHandler,
  putV1FeaturesIdRevisionsVersionPrerequisitesHandler,
  putV1FeaturesIdRevisionsVersionHoldoutHandler,
  putV1FeaturesIdRevisionsVersionArchiveHandler,
  postV1FeaturesIdRevisionsVersionToggleHandler,
  postV1FeaturesIdRevisionsVersionRulesHandler,
  putV1FeaturesIdRevisionsVersionRulesRuleIdHandler,
  deleteV1FeaturesIdRevisionsVersionRulesRuleIdHandler,
  postV1FeaturesIdRevisionsVersionRulesReorderHandler,
  putV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleHandler,
  deleteV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleHandler,
  postV1FeaturesIdRevisionsVersionRequestReviewHandler,
  postV1FeaturesIdRevisionsVersionSubmitReviewHandler,
  getV1FeaturesIdRevisionsVersionMergeStatusHandler,
  postV1FeaturesIdRevisionsVersionRebaseHandler,
  postV1FeaturesIdRevisionsVersionPublishHandler,
  postV1FeaturesIdRevisionsVersionDiscardHandler,
  postV1FeaturesIdRevisionsVersionRevertHandler,
  getV1ArchetypesHandler,
  postV1ArchetypesHandler,
  getV1ArchetypesIdHandler,
  putV1ArchetypesIdHandler,
  deleteV1ArchetypesIdHandler,
  getV1ExperimentsHandler,
  postV1ExperimentsHandler,
  getV1ExperimentsResultsHandler,
  getV1ExperimentsIdHandler,
  postV1ExperimentsIdHandler,
  deleteV1ExperimentsIdHandler,
  getV1ExperimentsIdStartChecklistHandler,
  getV1ExperimentsIdResultsHandler,
  postV1ExperimentsIdArchiveHandler,
  postV1ExperimentsIdUnarchiveHandler,
  postV1ExperimentsIdStartHandler,
  postV1ExperimentsIdStartChecklistManualCompleteHandler,
  postV1ExperimentsIdStopHandler,
  putV1ExperimentsIdScheduleHandler,
  postV1ExperimentsIdModifyTemporaryRolloutHandler,
  postV1ExperimentsIdSnapshotHandler,
  postV1ExperimentsIdVariationVariationIdScreenshotUploadHandler,
  deleteV1ExperimentsIdVariationVariationIdScreenshotHandler,
  getV1ExperimentNamesHandler,
  postV1ExperimentsIdCommentHandler,
  getV1ExperimentsIdVisualChangesetsHandler,
  postV1ExperimentsIdVisualChangesetsHandler,
  getV1ContextualBanditsIdCurrentHandler,
  getV1ContextualBanditsIdSnapshotsHandler,
  getV1ContextualBanditsIdSnapshotsSnapshotIdHandler,
  getV1ContextualBanditsIdEventsHandler,
  getV1ContextualBanditsIdEventsEventIdHandler,
  getV1ContextualBanditsIdResultsHandler,
  getV1ContextualBanditsIdStatusHandler,
  getV1ContextualBanditsIdLinkedFeaturesHandler,
  putV1ContextualBanditsIdLinkedFeatureFeatureIdHandler,
  postV1ContextualBanditsIdLinkedFeatureFeatureIdHandler,
  deleteV1ContextualBanditsIdLinkedFeatureFeatureIdHandler,
  getV1SnapshotsIdHandler,
  getV1MetricsHandler,
  postV1MetricsHandler,
  getV1MetricsIdHandler,
  putV1MetricsIdHandler,
  deleteV1MetricsIdHandler,
  getV1MetricsIdExperimentsHandler,
  getV1UsageMetricsHandler,
  getV1SegmentsHandler,
  postV1SegmentsHandler,
  getV1SegmentsIdHandler,
  postV1SegmentsIdHandler,
  deleteV1SegmentsIdHandler,
  getV1DimensionsHandler,
  postV1DimensionsHandler,
  getV1DimensionsIdHandler,
  postV1DimensionsIdHandler,
  deleteV1DimensionsIdHandler,
  getV1ProjectsHandler,
  postV1ProjectsHandler,
  getV1ProjectsIdHandler,
  putV1ProjectsIdHandler,
  deleteV1ProjectsIdHandler,
  getV1EnvironmentsHandler,
  postV1EnvironmentsHandler,
  putV1EnvironmentsIdHandler,
  deleteV1EnvironmentsIdHandler,
  getV1AttributesHandler,
  postV1AttributesHandler,
  putV1AttributesPropertyHandler,
  deleteV1AttributesPropertyHandler,
  getV1SdkConnectionsHandler,
  postV1SdkConnectionsHandler,
  getV1SdkConnectionsIdHandler,
  putV1SdkConnectionsIdHandler,
  deleteV1SdkConnectionsIdHandler,
  getV1SdkConnectionsLookupKeyHandler,
  getV1SdkConnectionsRevisionsHandler,
  getV1SdkConnectionsRevisionsIdHandler,
  postV1SdkConnectionsRevisionsIdHandler,
  getV1SdkConnectionsRevisionsIdLatestHandler,
  getV1SdkConnectionsRevisionsIdVersionHandler,
  getV1SdkConnectionsRevisionsIdVersionMergeStatusHandler,
  putV1SdkConnectionsRevisionsIdVersionSettingsHandler,
  putV1SdkConnectionsRevisionsIdVersionArchiveHandler,
  postV1SdkConnectionsRevisionsIdVersionWebhooksHandler,
  putV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdHandler,
  deleteV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdHandler,
  postV1SdkConnectionsRevisionsIdVersionRequestReviewHandler,
  postV1SdkConnectionsRevisionsIdVersionSubmitReviewHandler,
  postV1SdkConnectionsRevisionsIdVersionRecallReviewHandler,
  postV1SdkConnectionsRevisionsIdVersionUndoReviewHandler,
  postV1SdkConnectionsRevisionsIdVersionReopenHandler,
  postV1SdkConnectionsRevisionsIdVersionSchedulePublishHandler,
  postV1SdkConnectionsRevisionsIdVersionRebaseHandler,
  postV1SdkConnectionsRevisionsIdVersionPublishHandler,
  postV1SdkConnectionsRevisionsIdVersionDiscardHandler,
  postV1SdkConnectionsRevisionsIdVersionRevertHandler,
  getV1DataSourcesHandler,
  postV1DataSourcesHandler,
  getV1DataSourcesIdHandler,
  postV1DataSourcesIdHandler,
  deleteV1DataSourcesIdHandler,
  getV1DataSourcesDataSourceIdInformationSchemaHandler,
  postV1DataSourcesIdInformationSchemaRefreshHandler,
  postV1DataSourcesIdSqlSearchTablesHandler,
  postV1DataSourcesIdSqlTableSchemaHandler,
  postV1DataSourcesIdSqlPreviewValuesHandler,
  postV1DataSourcesIdSqlRunQueryHandler,
  getV1VisualChangesetsIdHandler,
  putV1VisualChangesetsIdHandler,
  postV1VisualChangesetsIdVisualChangeHandler,
  putV1VisualChangesetsIdVisualChangeVisualChangeIdHandler,
  getV1SavedGroupsHandler,
  postV1SavedGroupsHandler,
  getV1SavedGroupsRevisionsHandler,
  getV1SavedGroupsIdHandler,
  postV1SavedGroupsIdHandler,
  deleteV1SavedGroupsIdHandler,
  postV1SavedGroupsIdArchiveHandler,
  postV1SavedGroupsIdUnarchiveHandler,
  getV1SavedGroupsIdReferencesHandler,
  getV1SavedGroupsIdUploadsHandler,
  postV1SavedGroupsIdUploadsHandler,
  postV1SavedGroupsIdUploadUrlHandler,
  postV1SavedGroupsIdUploadsVersionLoadsHandler,
  getV1SavedGroupsIdUploadsVersionHandler,
  deleteV1SavedGroupsIdUploadsVersionHandler,
  getV1SavedGroupsRevisionsSavedGroupIdHandler,
  postV1SavedGroupsRevisionsSavedGroupIdHandler,
  getV1SavedGroupsRevisionsSavedGroupIdLatestHandler,
  getV1SavedGroupsRevisionsSavedGroupIdVersionHandler,
  putV1SavedGroupsRevisionsSavedGroupIdVersionMetadataHandler,
  putV1SavedGroupsRevisionsSavedGroupIdVersionConditionHandler,
  putV1SavedGroupsRevisionsSavedGroupIdVersionValuesHandler,
  putV1SavedGroupsRevisionsSavedGroupIdVersionUploadVersionHandler,
  putV1SavedGroupsRevisionsSavedGroupIdVersionArchiveHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionItemsAddHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionItemsRemoveHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionRequestReviewHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionSubmitReviewHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionRecallReviewHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionReopenHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionSchedulePublishHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionUndoReviewHandler,
  getV1SavedGroupsRevisionsSavedGroupIdVersionMergeStatusHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionRebaseHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionPublishHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionDiscardHandler,
  postV1SavedGroupsRevisionsSavedGroupIdVersionRevertHandler,
  getV1ConstantsHandler,
  postV1ConstantsHandler,
  getV1ConstantsRevisionsHandler,
  getV1ConstantsKeyReferencesHandler,
  getV1ConstantsKeyHandler,
  postV1ConstantsKeyHandler,
  deleteV1ConstantsKeyHandler,
  postV1ConstantsKeyArchiveHandler,
  postV1ConstantsKeyUnarchiveHandler,
  getV1ConstantsRevisionsKeyHandler,
  postV1ConstantsRevisionsKeyHandler,
  getV1ConstantsRevisionsKeyLatestHandler,
  getV1ConstantsRevisionsKeyVersionHandler,
  putV1ConstantsRevisionsKeyVersionMetadataHandler,
  putV1ConstantsRevisionsKeyVersionValueHandler,
  putV1ConstantsRevisionsKeyVersionArchiveHandler,
  postV1ConstantsRevisionsKeyVersionRequestReviewHandler,
  postV1ConstantsRevisionsKeyVersionSubmitReviewHandler,
  postV1ConstantsRevisionsKeyVersionRecallReviewHandler,
  postV1ConstantsRevisionsKeyVersionReopenHandler,
  postV1ConstantsRevisionsKeyVersionSchedulePublishHandler,
  postV1ConstantsRevisionsKeyVersionUndoReviewHandler,
  getV1ConstantsRevisionsKeyVersionMergeStatusHandler,
  postV1ConstantsRevisionsKeyVersionRebaseHandler,
  postV1ConstantsRevisionsKeyVersionPublishHandler,
  postV1ConstantsRevisionsKeyVersionDiscardHandler,
  postV1ConstantsRevisionsKeyVersionRevertHandler,
  getV1ConfigsHandler,
  postV1ConfigsHandler,
  getV1ConfigsRevisionsHandler,
  getV1ConfigsKeyReferencesHandler,
  getV1ConfigsKeyKeyUsageHandler,
  getV1ConfigsKeyLineageHandler,
  postV1ConfigsKeySchemaVerifyHandler,
  getV1ConfigsKeySchemaHandler,
  getV1ConfigsKeyHandler,
  postV1ConfigsKeyHandler,
  deleteV1ConfigsKeyHandler,
  postV1ConfigsKeyArchiveHandler,
  postV1ConfigsKeyUnarchiveHandler,
  postV1ConfigsKeyLockHandler,
  postV1ConfigsKeyUnlockHandler,
  getV1ConfigsRevisionsKeyHandler,
  postV1ConfigsRevisionsKeyHandler,
  getV1ConfigsRevisionsKeyLatestHandler,
  getV1ConfigsRevisionsKeyVersionHandler,
  putV1ConfigsRevisionsKeyVersionMetadataHandler,
  putV1ConfigsRevisionsKeyVersionValueHandler,
  putV1ConfigsRevisionsKeyVersionPropertyHandler,
  deleteV1ConfigsRevisionsKeyVersionPropertyHandler,
  putV1ConfigsRevisionsKeyVersionSchemaHandler,
  putV1ConfigsRevisionsKeyVersionProjectionHandler,
  deleteV1ConfigsRevisionsKeyVersionProjectionHandler,
  putV1ConfigsRevisionsKeyVersionArchiveHandler,
  postV1ConfigsRevisionsKeyVersionRequestReviewHandler,
  postV1ConfigsRevisionsKeyVersionSubmitReviewHandler,
  postV1ConfigsRevisionsKeyVersionUndoReviewHandler,
  postV1ConfigsRevisionsKeyVersionRecallReviewHandler,
  postV1ConfigsRevisionsKeyVersionReopenHandler,
  postV1ConfigsRevisionsKeyVersionSchedulePublishHandler,
  getV1ConfigsRevisionsKeyVersionMergeStatusHandler,
  postV1ConfigsRevisionsKeyVersionRebaseHandler,
  postV1ConfigsRevisionsKeyVersionPublishHandler,
  postV1ConfigsRevisionsKeyVersionDiscardHandler,
  postV1ConfigsRevisionsKeyVersionRevertHandler,
  postV1ReleasesPublishRevisionsHandler,
  getV1CustomHooksHandler,
  postV1CustomHooksHandler,
  postV1CustomHooksTestHandler,
  getV1CustomHooksIdHandler,
  postV1CustomHooksIdHandler,
  deleteV1CustomHooksIdHandler,
  getV1CustomHooksIdHistoryHandler,
  postV1CustomHooksIdRevertHandler,
  getV1OrganizationsHandler,
  postV1OrganizationsHandler,
  putV1OrganizationsIdHandler,
  getV1SdkPayloadKeyHandler,
  getV1FactTablesHandler,
  postV1FactTablesHandler,
  getV1FactTablesIdHandler,
  postV1FactTablesIdHandler,
  deleteV1FactTablesIdHandler,
  getV1FactTablesFactTableIdFiltersHandler,
  postV1FactTablesFactTableIdFiltersHandler,
  getV1FactTablesFactTableIdFiltersIdHandler,
  postV1FactTablesFactTableIdFiltersIdHandler,
  deleteV1FactTablesFactTableIdFiltersIdHandler,
  postV1FactTablesFactTableIdVirtualColumnsHandler,
  postV1FactTablesFactTableIdVirtualColumnsIdHandler,
  deleteV1FactTablesFactTableIdVirtualColumnsIdHandler,
  getV1FactTablesIdAggregatedTablesHandler,
  postV1FactTablesIdAggregatedTablesRefreshHandler,
  getV1FactTablesIdAggregatedTablesRunsHandler,
  getV1FactTablesIdAggregatedTablesRunsRunIdHandler,
  getV1FactMetricsHandler,
  postV1FactMetricsHandler,
  getV1FactMetricsIdHandler,
  postV1FactMetricsIdHandler,
  deleteV1FactMetricsIdHandler,
  postV1FactMetricsIdAnalysisHandler,
  postV1BulkImportFactsHandler,
  getV1CodeRefsHandler,
  postV1CodeRefsHandler,
  getV1CodeRefsIdHandler,
  getV1MembersHandler,
  postV1MembersIdRoleHandler,
  deleteV1MembersIdHandler,
  getV1QueriesIdHandler,
  getV1DataSourcesIdQueriesHandler,
  postV1QueriesIdCancelHandler,
  getV1SettingsHandler,
  putV1SettingsApprovalsHandler,
  getV1VersionHandler,
  getV1ConfirmationsHandler,
  getV1ConfirmationsIdHandler,
  getV1InformationSchemaTablesTableIdHandler,
  postV1InformationSchemaTablesTableIdRefreshHandler,
  getV1RampSchedulesHandler,
  postV1RampSchedulesHandler,
  postV1RampSchedulesIdActionsStartHandler,
  postV1RampSchedulesIdActionsPauseHandler,
  postV1RampSchedulesIdActionsResumeHandler,
  postV1RampSchedulesIdActionsRetryHandler,
  postV1RampSchedulesIdActionsRollbackHandler,
  postV1RampSchedulesIdActionsRestartHandler,
  postV1RampSchedulesIdActionsJumpHandler,
  postV1RampSchedulesIdActionsCompleteHandler,
  postV1RampSchedulesIdActionsApproveStepHandler,
  postV1RampSchedulesIdActionsAddTargetHandler,
  postV1RampSchedulesIdActionsEjectTargetHandler,
  postV1RampSchedulesIdActionsAdvanceHandler,
  getV1RampSchedulesIdStatusHandler,
  postV1RampSchedulesIdActionsSetMonitoringModeHandler,
  postV1RampSchedulesIdActionsSetAutoUpdateHandler,
  putV1RampSchedulesIdMonitoringHandler,
  putV1RampSchedulesIdLockdownHandler,
  putV1RampSchedulesIdStepsHandler,
  postV1RampSchedulesIdActionsRefreshMonitoringHandler,
  postV1RampSchedulesActionsRollbackHandler,
  postV1RampSchedulesActionsPauseHandler,
  getV1ReportsHandler,
  postV1ReportsHandler,
  getV1ReportsIdHandler,
  postV1ReportsIdRefreshHandler,
  putV1ReportsIdMetadataHandler,
  putV1ReportsIdSettingsHandler,
  getV1NamespacesHandler,
  postV1NamespacesHandler,
  getV1NamespacesIdHandler,
  putV1NamespacesIdHandler,
  deleteV1NamespacesIdHandler,
  getV1NamespacesIdMembershipsHandler,
  postV1NamespacesIdRotateSeedHandler,
  getV1EventWebhooksHandler,
  postV1EventWebhooksHandler,
  getV1EventWebhooksIdHandler,
  putV1EventWebhooksIdHandler,
  deleteV1EventWebhooksIdHandler,
  getV1EventWebhooksIdLogsHandler,
  postV1EventWebhooksIdTestHandler,
  getV1AuditsHandler,
  getV1EventsHandler,
  getV1EventsIdHandler,
  postV1TransformCopyHandler,
  getV1DashboardsIdHandler,
  putV1DashboardsIdHandler,
  deleteV1DashboardsIdHandler,
  getV1DashboardsHandler,
  postV1DashboardsHandler,
  getV1DashboardsByExperimentExperimentIdHandler,
  getV1ContextualBanditsIdHandler,
  putV1ContextualBanditsIdHandler,
  deleteV1ContextualBanditsIdHandler,
  getV1ContextualBanditsHandler,
  postV1ContextualBanditsHandler,
  postV1ContextualBanditsIdStartHandler,
  postV1ContextualBanditsIdStopHandler,
  postV1ContextualBanditsIdRefreshHandler,
  postV1ContextualBanditsIdVariationsHandler,
  postV1ContextualBanditsIdCancelHandler,
  getV1ContextualBanditsIdVisualChangesetsHandler,
  postV1ContextualBanditsIdVisualChangesetsHandler,
  getV1ContextualBanditQueriesIdHandler,
  putV1ContextualBanditQueriesIdHandler,
  deleteV1ContextualBanditQueriesIdHandler,
  getV1ContextualBanditQueriesHandler,
  postV1ContextualBanditQueriesHandler,
  getV1InterleavingExposureQueriesIdHandler,
  putV1InterleavingExposureQueriesIdHandler,
  deleteV1InterleavingExposureQueriesIdHandler,
  getV1InterleavingExposureQueriesHandler,
  postV1InterleavingExposureQueriesHandler,
  getV1InterleavingsIdHandler,
  putV1InterleavingsIdHandler,
  deleteV1InterleavingsIdHandler,
  getV1InterleavingsHandler,
  postV1InterleavingsHandler,
  postV1InterleavingsIdStartHandler,
  postV1InterleavingsIdStopHandler,
  postV1InterleavingsIdRefreshHandler,
  getV1InterleavingsIdResultsHandler,
  getV1InterleavingsIdStatusHandler,
  getV1InterleavingsIdSnapshotsHandler,
  getV1InterleavingsIdSnapshotsSnapshotIdHandler,
  getV1CustomFieldsHandler,
  postV1CustomFieldsHandler,
  getV1CustomFieldsIdHandler,
  putV1CustomFieldsIdHandler,
  deleteV1CustomFieldsIdHandler,
  getV1MetricGroupsIdHandler,
  putV1MetricGroupsIdHandler,
  deleteV1MetricGroupsIdHandler,
  getV1MetricGroupsHandler,
  postV1MetricGroupsHandler,
  getV1TeamsIdHandler,
  putV1TeamsIdHandler,
  deleteV1TeamsIdHandler,
  getV1TeamsHandler,
  postV1TeamsHandler,
  postV1TeamsIdMembersHandler,
  deleteV1TeamsIdMembersHandler,
  getV1ExperimentTemplatesIdHandler,
  putV1ExperimentTemplatesIdHandler,
  deleteV1ExperimentTemplatesIdHandler,
  getV1ExperimentTemplatesHandler,
  postV1ExperimentTemplatesHandler,
  postV1ExperimentTemplatesBulkImportHandler,
  postV1ProductAnalyticsMetricExplorationHandler,
  postV1ProductAnalyticsFactTableExplorationHandler,
  postV1ProductAnalyticsDataSourceExplorationHandler,
  postV1ProductAnalyticsSqlExplorationHandler,
  postV1ProductAnalyticsFunnelExplorationHandler,
  postV1ProductAnalyticsJourneyExplorationHandler,
  getV1ProductAnalyticsSearchHandler,
  getV1ProductAnalyticsColumnsHandler,
  postV1ProductAnalyticsColumnValuesHandler,
  getV1ProductAnalyticsExplorationsIdHandler,
  getV1RampScheduleTemplatesIdHandler,
  putV1RampScheduleTemplatesIdHandler,
  deleteV1RampScheduleTemplatesIdHandler,
  getV1RampScheduleTemplatesHandler,
  postV1RampScheduleTemplatesHandler,
  getV1RampSchedulesIdHandler,
  putV1RampSchedulesIdHandler,
  deleteV1RampSchedulesIdHandler,
  getV1LearningsIdHandler,
  putV1LearningsIdHandler,
  deleteV1LearningsIdHandler,
  getV1LearningsHandler,
  postV1LearningsHandler,
  postV1LearningsSearchHandler,
  getV1HoldoutsIdHandler,
  putV1HoldoutsIdHandler,
  getV1HoldoutsHandler,
  postV1HoldoutsHandler,
  postV1HoldoutsIdStartHandler,
  postV1HoldoutsIdStartAnalysisHandler,
  postV1HoldoutsIdStopHandler,
  getV1AutoRunsHandler,
  postV1AutoRunsHandler,
  getV1AutoRunsIdHandler,
  putV1AutoRunsIdHandler,
  postV1AutoRunsIdArtifactsHandler,
  getV1PopulationsHandler,
  postV1PopulationsHandler,
  getV1PopulationsIdHandler,
  putV1PopulationsIdHandler,
  deleteV1PopulationsIdHandler,
  getV1WebhookSecretsIdHandler,
  deleteV1WebhookSecretsIdHandler,
  getV1WebhookSecretsHandler,
  getV1SdkConnectionsIdWebhooksHandler,
  postV1SdkConnectionsIdWebhooksHandler,
  putV1SdkWebhooksIdHandler,
  deleteV1SdkWebhooksIdHandler,
  postV1SdkWebhooksIdTestHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/features',
    getV1FeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features',
    postV1FeaturesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/features/:id',
    getV1FeaturesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id',
    postV1FeaturesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/features/:id',
    deleteV1FeaturesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/toggle',
    postV1FeaturesIdToggleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revert',
    postV1FeaturesIdRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/feature-keys',
    getV1FeatureKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stale-features',
    getV1StaleFeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/revisions',
    getV1RevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/features/:id/revisions',
    getV1FeaturesIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions',
    postV1FeaturesIdRevisionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/features/:id/revisions/latest',
    getV1FeaturesIdRevisionsLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/features/:id/revisions/:version',
    getV1FeaturesIdRevisionsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/features/:id/revisions/:version/metadata',
    putV1FeaturesIdRevisionsVersionMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/features/:id/revisions/:version/default-value',
    putV1FeaturesIdRevisionsVersionDefaultValueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/features/:id/revisions/:version/prerequisites',
    putV1FeaturesIdRevisionsVersionPrerequisitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/features/:id/revisions/:version/holdout',
    putV1FeaturesIdRevisionsVersionHoldoutHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/features/:id/revisions/:version/archive',
    putV1FeaturesIdRevisionsVersionArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions/:version/toggle',
    postV1FeaturesIdRevisionsVersionToggleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions/:version/rules',
    postV1FeaturesIdRevisionsVersionRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/features/:id/revisions/:version/rules/:ruleId',
    putV1FeaturesIdRevisionsVersionRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/features/:id/revisions/:version/rules/:ruleId',
    deleteV1FeaturesIdRevisionsVersionRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions/:version/rules/reorder',
    postV1FeaturesIdRevisionsVersionRulesReorderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    putV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    deleteV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/features/:id/revisions/:version/request-review',
    postV1FeaturesIdRevisionsVersionRequestReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions/:version/submit-review',
    postV1FeaturesIdRevisionsVersionSubmitReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/features/:id/revisions/:version/merge-status',
    getV1FeaturesIdRevisionsVersionMergeStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions/:version/rebase',
    postV1FeaturesIdRevisionsVersionRebaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions/:version/publish',
    postV1FeaturesIdRevisionsVersionPublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions/:version/discard',
    postV1FeaturesIdRevisionsVersionDiscardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/features/:id/revisions/:version/revert',
    postV1FeaturesIdRevisionsVersionRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/archetypes',
    getV1ArchetypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/archetypes',
    postV1ArchetypesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/archetypes/:id',
    getV1ArchetypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/archetypes/:id',
    putV1ArchetypesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/archetypes/:id',
    deleteV1ArchetypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments',
    getV1ExperimentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments',
    postV1ExperimentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/results',
    getV1ExperimentsResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:id',
    getV1ExperimentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id',
    postV1ExperimentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/experiments/:id',
    deleteV1ExperimentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:id/start-checklist',
    getV1ExperimentsIdStartChecklistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:id/results',
    getV1ExperimentsIdResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/archive',
    postV1ExperimentsIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/unarchive',
    postV1ExperimentsIdUnarchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/start',
    postV1ExperimentsIdStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/start-checklist/manual/complete',
    postV1ExperimentsIdStartChecklistManualCompleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/stop',
    postV1ExperimentsIdStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/experiments/:id/schedule',
    putV1ExperimentsIdScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/modify-temporary-rollout',
    postV1ExperimentsIdModifyTemporaryRolloutHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/snapshot',
    postV1ExperimentsIdSnapshotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/variation/:variationId/screenshot/upload',
    postV1ExperimentsIdVariationVariationIdScreenshotUploadHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/experiments/:id/variation/:variationId/screenshot',
    deleteV1ExperimentsIdVariationVariationIdScreenshotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiment-names',
    getV1ExperimentNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/comment',
    postV1ExperimentsIdCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiments/:id/visual-changesets',
    getV1ExperimentsIdVisualChangesetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiments/:id/visual-changesets',
    postV1ExperimentsIdVisualChangesetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/current',
    getV1ContextualBanditsIdCurrentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/snapshots',
    getV1ContextualBanditsIdSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/snapshots/:snapshotId',
    getV1ContextualBanditsIdSnapshotsSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/events',
    getV1ContextualBanditsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/events/:eventId',
    getV1ContextualBanditsIdEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/results',
    getV1ContextualBanditsIdResultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/status',
    getV1ContextualBanditsIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/linked-features',
    getV1ContextualBanditsIdLinkedFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/contextual-bandits/:id/linked-feature/:featureId',
    putV1ContextualBanditsIdLinkedFeatureFeatureIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandits/:id/linked-feature/:featureId',
    postV1ContextualBanditsIdLinkedFeatureFeatureIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/contextual-bandits/:id/linked-feature/:featureId',
    deleteV1ContextualBanditsIdLinkedFeatureFeatureIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/snapshots/:id',
    getV1SnapshotsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/metrics',
    getV1MetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/metrics',
    postV1MetricsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/metrics/:id',
    getV1MetricsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/metrics/:id',
    putV1MetricsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/metrics/:id',
    deleteV1MetricsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/metrics/:id/experiments',
    getV1MetricsIdExperimentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/usage/metrics',
    getV1UsageMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/segments',
    getV1SegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/segments',
    postV1SegmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/segments/:id',
    getV1SegmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/segments/:id',
    postV1SegmentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/segments/:id',
    deleteV1SegmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dimensions',
    getV1DimensionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dimensions',
    postV1DimensionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dimensions/:id',
    getV1DimensionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dimensions/:id',
    postV1DimensionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/dimensions/:id',
    deleteV1DimensionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects',
    getV1ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects',
    postV1ProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:id',
    getV1ProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:id',
    putV1ProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:id',
    deleteV1ProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/environments',
    getV1EnvironmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/environments',
    postV1EnvironmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/environments/:id',
    putV1EnvironmentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/environments/:id',
    deleteV1EnvironmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/attributes',
    getV1AttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attributes',
    postV1AttributesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/attributes/:property',
    putV1AttributesPropertyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/attributes/:property',
    deleteV1AttributesPropertyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections',
    getV1SdkConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections',
    postV1SdkConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections/:id',
    getV1SdkConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/sdk-connections/:id',
    putV1SdkConnectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/sdk-connections/:id',
    deleteV1SdkConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections/lookup/:key',
    getV1SdkConnectionsLookupKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections-revisions',
    getV1SdkConnectionsRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections-revisions/:id',
    getV1SdkConnectionsRevisionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id',
    postV1SdkConnectionsRevisionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections-revisions/:id/latest',
    getV1SdkConnectionsRevisionsIdLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections-revisions/:id/:version',
    getV1SdkConnectionsRevisionsIdVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections-revisions/:id/:version/merge-status',
    getV1SdkConnectionsRevisionsIdVersionMergeStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/sdk-connections-revisions/:id/:version/settings',
    putV1SdkConnectionsRevisionsIdVersionSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/sdk-connections-revisions/:id/:version/archive',
    putV1SdkConnectionsRevisionsIdVersionArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/webhooks',
    postV1SdkConnectionsRevisionsIdVersionWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/sdk-connections-revisions/:id/:version/webhooks/:webhookId',
    putV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/sdk-connections-revisions/:id/:version/webhooks/:webhookId',
    deleteV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/request-review',
    postV1SdkConnectionsRevisionsIdVersionRequestReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/submit-review',
    postV1SdkConnectionsRevisionsIdVersionSubmitReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/recall-review',
    postV1SdkConnectionsRevisionsIdVersionRecallReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/undo-review',
    postV1SdkConnectionsRevisionsIdVersionUndoReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/reopen',
    postV1SdkConnectionsRevisionsIdVersionReopenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/schedule-publish',
    postV1SdkConnectionsRevisionsIdVersionSchedulePublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/rebase',
    postV1SdkConnectionsRevisionsIdVersionRebaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/publish',
    postV1SdkConnectionsRevisionsIdVersionPublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/discard',
    postV1SdkConnectionsRevisionsIdVersionDiscardHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections-revisions/:id/:version/revert',
    postV1SdkConnectionsRevisionsIdVersionRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sources',
    getV1DataSourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sources',
    postV1DataSourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sources/:id',
    getV1DataSourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sources/:id',
    postV1DataSourcesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/data-sources/:id',
    deleteV1DataSourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sources/:dataSourceId/information-schema',
    getV1DataSourcesDataSourceIdInformationSchemaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sources/:id/information-schema/refresh',
    postV1DataSourcesIdInformationSchemaRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sources/:id/sql/search-tables',
    postV1DataSourcesIdSqlSearchTablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sources/:id/sql/table-schema',
    postV1DataSourcesIdSqlTableSchemaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sources/:id/sql/preview-values',
    postV1DataSourcesIdSqlPreviewValuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sources/:id/sql/run-query',
    postV1DataSourcesIdSqlRunQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/visual-changesets/:id',
    getV1VisualChangesetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/visual-changesets/:id',
    putV1VisualChangesetsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/visual-changesets/:id/visual-change',
    postV1VisualChangesetsIdVisualChangeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/visual-changesets/:id/visual-change/:visualChangeId',
    putV1VisualChangesetsIdVisualChangeVisualChangeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups',
    getV1SavedGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups',
    postV1SavedGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups-revisions',
    getV1SavedGroupsRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups/:id',
    getV1SavedGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups/:id',
    postV1SavedGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/saved-groups/:id',
    deleteV1SavedGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups/:id/archive',
    postV1SavedGroupsIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups/:id/unarchive',
    postV1SavedGroupsIdUnarchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups/:id/references',
    getV1SavedGroupsIdReferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups/:id/uploads',
    getV1SavedGroupsIdUploadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups/:id/uploads',
    postV1SavedGroupsIdUploadsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups/:id/upload-url',
    postV1SavedGroupsIdUploadUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups/:id/uploads/:version/loads',
    postV1SavedGroupsIdUploadsVersionLoadsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups/:id/uploads/:version',
    getV1SavedGroupsIdUploadsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/saved-groups/:id/uploads/:version',
    deleteV1SavedGroupsIdUploadsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups-revisions/:savedGroupId',
    getV1SavedGroupsRevisionsSavedGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId',
    postV1SavedGroupsRevisionsSavedGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups-revisions/:savedGroupId/latest',
    getV1SavedGroupsRevisionsSavedGroupIdLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups-revisions/:savedGroupId/:version',
    getV1SavedGroupsRevisionsSavedGroupIdVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/saved-groups-revisions/:savedGroupId/:version/metadata',
    putV1SavedGroupsRevisionsSavedGroupIdVersionMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/saved-groups-revisions/:savedGroupId/:version/condition',
    putV1SavedGroupsRevisionsSavedGroupIdVersionConditionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/saved-groups-revisions/:savedGroupId/:version/values',
    putV1SavedGroupsRevisionsSavedGroupIdVersionValuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/saved-groups-revisions/:savedGroupId/:version/upload-version',
    putV1SavedGroupsRevisionsSavedGroupIdVersionUploadVersionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/saved-groups-revisions/:savedGroupId/:version/archive',
    putV1SavedGroupsRevisionsSavedGroupIdVersionArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/items/add',
    postV1SavedGroupsRevisionsSavedGroupIdVersionItemsAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/items/remove',
    postV1SavedGroupsRevisionsSavedGroupIdVersionItemsRemoveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/request-review',
    postV1SavedGroupsRevisionsSavedGroupIdVersionRequestReviewHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/submit-review',
    postV1SavedGroupsRevisionsSavedGroupIdVersionSubmitReviewHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/recall-review',
    postV1SavedGroupsRevisionsSavedGroupIdVersionRecallReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/reopen',
    postV1SavedGroupsRevisionsSavedGroupIdVersionReopenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/schedule-publish',
    postV1SavedGroupsRevisionsSavedGroupIdVersionSchedulePublishHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/undo-review',
    postV1SavedGroupsRevisionsSavedGroupIdVersionUndoReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/saved-groups-revisions/:savedGroupId/:version/merge-status',
    getV1SavedGroupsRevisionsSavedGroupIdVersionMergeStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/rebase',
    postV1SavedGroupsRevisionsSavedGroupIdVersionRebaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/publish',
    postV1SavedGroupsRevisionsSavedGroupIdVersionPublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/discard',
    postV1SavedGroupsRevisionsSavedGroupIdVersionDiscardHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/saved-groups-revisions/:savedGroupId/:version/revert',
    postV1SavedGroupsRevisionsSavedGroupIdVersionRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/constants',
    getV1ConstantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants',
    postV1ConstantsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/constants-revisions',
    getV1ConstantsRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/constants/:key/references',
    getV1ConstantsKeyReferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/constants/:key',
    getV1ConstantsKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants/:key',
    postV1ConstantsKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/constants/:key',
    deleteV1ConstantsKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants/:key/archive',
    postV1ConstantsKeyArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants/:key/unarchive',
    postV1ConstantsKeyUnarchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/constants-revisions/:key',
    getV1ConstantsRevisionsKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key',
    postV1ConstantsRevisionsKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/constants-revisions/:key/latest',
    getV1ConstantsRevisionsKeyLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/constants-revisions/:key/:version',
    getV1ConstantsRevisionsKeyVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/constants-revisions/:key/:version/metadata',
    putV1ConstantsRevisionsKeyVersionMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/constants-revisions/:key/:version/value',
    putV1ConstantsRevisionsKeyVersionValueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/constants-revisions/:key/:version/archive',
    putV1ConstantsRevisionsKeyVersionArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/request-review',
    postV1ConstantsRevisionsKeyVersionRequestReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/submit-review',
    postV1ConstantsRevisionsKeyVersionSubmitReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/recall-review',
    postV1ConstantsRevisionsKeyVersionRecallReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/reopen',
    postV1ConstantsRevisionsKeyVersionReopenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/schedule-publish',
    postV1ConstantsRevisionsKeyVersionSchedulePublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/undo-review',
    postV1ConstantsRevisionsKeyVersionUndoReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/constants-revisions/:key/:version/merge-status',
    getV1ConstantsRevisionsKeyVersionMergeStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/rebase',
    postV1ConstantsRevisionsKeyVersionRebaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/publish',
    postV1ConstantsRevisionsKeyVersionPublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/discard',
    postV1ConstantsRevisionsKeyVersionDiscardHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/constants-revisions/:key/:version/revert',
    postV1ConstantsRevisionsKeyVersionRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs',
    getV1ConfigsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs',
    postV1ConfigsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs-revisions',
    getV1ConfigsRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:key/references',
    getV1ConfigsKeyReferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:key/key-usage',
    getV1ConfigsKeyKeyUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:key/lineage',
    getV1ConfigsKeyLineageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs/:key/schema/verify',
    postV1ConfigsKeySchemaVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:key/schema',
    getV1ConfigsKeySchemaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:key',
    getV1ConfigsKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs/:key',
    postV1ConfigsKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/configs/:key',
    deleteV1ConfigsKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs/:key/archive',
    postV1ConfigsKeyArchiveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs/:key/unarchive',
    postV1ConfigsKeyUnarchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs/:key/lock',
    postV1ConfigsKeyLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs/:key/unlock',
    postV1ConfigsKeyUnlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs-revisions/:key',
    getV1ConfigsRevisionsKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key',
    postV1ConfigsRevisionsKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs-revisions/:key/latest',
    getV1ConfigsRevisionsKeyLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs-revisions/:key/:version',
    getV1ConfigsRevisionsKeyVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configs-revisions/:key/:version/metadata',
    putV1ConfigsRevisionsKeyVersionMetadataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configs-revisions/:key/:version/value',
    putV1ConfigsRevisionsKeyVersionValueHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configs-revisions/:key/:version/property',
    putV1ConfigsRevisionsKeyVersionPropertyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/configs-revisions/:key/:version/property',
    deleteV1ConfigsRevisionsKeyVersionPropertyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configs-revisions/:key/:version/schema',
    putV1ConfigsRevisionsKeyVersionSchemaHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configs-revisions/:key/:version/projection',
    putV1ConfigsRevisionsKeyVersionProjectionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/configs-revisions/:key/:version/projection',
    deleteV1ConfigsRevisionsKeyVersionProjectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configs-revisions/:key/:version/archive',
    putV1ConfigsRevisionsKeyVersionArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/request-review',
    postV1ConfigsRevisionsKeyVersionRequestReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/submit-review',
    postV1ConfigsRevisionsKeyVersionSubmitReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/undo-review',
    postV1ConfigsRevisionsKeyVersionUndoReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/recall-review',
    postV1ConfigsRevisionsKeyVersionRecallReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/reopen',
    postV1ConfigsRevisionsKeyVersionReopenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/schedule-publish',
    postV1ConfigsRevisionsKeyVersionSchedulePublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs-revisions/:key/:version/merge-status',
    getV1ConfigsRevisionsKeyVersionMergeStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/rebase',
    postV1ConfigsRevisionsKeyVersionRebaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/publish',
    postV1ConfigsRevisionsKeyVersionPublishHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/discard',
    postV1ConfigsRevisionsKeyVersionDiscardHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs-revisions/:key/:version/revert',
    postV1ConfigsRevisionsKeyVersionRevertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/releases/publish-revisions',
    postV1ReleasesPublishRevisionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom-hooks',
    getV1CustomHooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/custom-hooks',
    postV1CustomHooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/custom-hooks/test',
    postV1CustomHooksTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom-hooks/:id',
    getV1CustomHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/custom-hooks/:id',
    postV1CustomHooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/custom-hooks/:id',
    deleteV1CustomHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom-hooks/:id/history',
    getV1CustomHooksIdHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/custom-hooks/:id/revert',
    postV1CustomHooksIdRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations',
    getV1OrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations',
    postV1OrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/organizations/:id',
    putV1OrganizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-payload/:key',
    getV1SdkPayloadKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-tables',
    getV1FactTablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-tables',
    postV1FactTablesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-tables/:id',
    getV1FactTablesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-tables/:id',
    postV1FactTablesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/fact-tables/:id',
    deleteV1FactTablesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-tables/:factTableId/filters',
    getV1FactTablesFactTableIdFiltersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-tables/:factTableId/filters',
    postV1FactTablesFactTableIdFiltersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-tables/:factTableId/filters/:id',
    getV1FactTablesFactTableIdFiltersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-tables/:factTableId/filters/:id',
    postV1FactTablesFactTableIdFiltersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/fact-tables/:factTableId/filters/:id',
    deleteV1FactTablesFactTableIdFiltersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-tables/:factTableId/virtual-columns',
    postV1FactTablesFactTableIdVirtualColumnsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-tables/:factTableId/virtual-columns/:id',
    postV1FactTablesFactTableIdVirtualColumnsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/fact-tables/:factTableId/virtual-columns/:id',
    deleteV1FactTablesFactTableIdVirtualColumnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-tables/:id/aggregated-tables',
    getV1FactTablesIdAggregatedTablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-tables/:id/aggregated-tables/refresh',
    postV1FactTablesIdAggregatedTablesRefreshHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-tables/:id/aggregated-tables/runs',
    getV1FactTablesIdAggregatedTablesRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-tables/:id/aggregated-tables/runs/:runId',
    getV1FactTablesIdAggregatedTablesRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-metrics',
    getV1FactMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-metrics',
    postV1FactMetricsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fact-metrics/:id',
    getV1FactMetricsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-metrics/:id',
    postV1FactMetricsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/fact-metrics/:id',
    deleteV1FactMetricsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/fact-metrics/:id/analysis',
    postV1FactMetricsIdAnalysisHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/bulk-import/facts',
    postV1BulkImportFactsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/code-refs',
    getV1CodeRefsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/code-refs',
    postV1CodeRefsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/code-refs/:id',
    getV1CodeRefsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/members',
    getV1MembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/members/:id/role',
    postV1MembersIdRoleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/members/:id',
    deleteV1MembersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/queries/:id',
    getV1QueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sources/:id/queries',
    getV1DataSourcesIdQueriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/queries/:id/cancel',
    postV1QueriesIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/settings',
    getV1SettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/settings/approvals',
    putV1SettingsApprovalsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/version',
    getV1VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/confirmations',
    getV1ConfirmationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/confirmations/:id',
    getV1ConfirmationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/information-schema-tables/:tableId',
    getV1InformationSchemaTablesTableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/information-schema-tables/:tableId/refresh',
    postV1InformationSchemaTablesTableIdRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ramp-schedules',
    getV1RampSchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules',
    postV1RampSchedulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/start',
    postV1RampSchedulesIdActionsStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/pause',
    postV1RampSchedulesIdActionsPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/resume',
    postV1RampSchedulesIdActionsResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/retry',
    postV1RampSchedulesIdActionsRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/rollback',
    postV1RampSchedulesIdActionsRollbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/restart',
    postV1RampSchedulesIdActionsRestartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/jump',
    postV1RampSchedulesIdActionsJumpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/complete',
    postV1RampSchedulesIdActionsCompleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/approve-step',
    postV1RampSchedulesIdActionsApproveStepHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/add-target',
    postV1RampSchedulesIdActionsAddTargetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/eject-target',
    postV1RampSchedulesIdActionsEjectTargetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/advance',
    postV1RampSchedulesIdActionsAdvanceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ramp-schedules/:id/status',
    getV1RampSchedulesIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/set-monitoring-mode',
    postV1RampSchedulesIdActionsSetMonitoringModeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/set-auto-update',
    postV1RampSchedulesIdActionsSetAutoUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/ramp-schedules/:id/monitoring',
    putV1RampSchedulesIdMonitoringHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/ramp-schedules/:id/lockdown',
    putV1RampSchedulesIdLockdownHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/ramp-schedules/:id/steps',
    putV1RampSchedulesIdStepsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/:id/actions/refresh-monitoring',
    postV1RampSchedulesIdActionsRefreshMonitoringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/actions/rollback',
    postV1RampSchedulesActionsRollbackHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedules/actions/pause',
    postV1RampSchedulesActionsPauseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reports',
    getV1ReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reports',
    postV1ReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reports/:id',
    getV1ReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reports/:id/refresh',
    postV1ReportsIdRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reports/:id/metadata',
    putV1ReportsIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reports/:id/settings',
    putV1ReportsIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/namespaces',
    getV1NamespacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/namespaces',
    postV1NamespacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/namespaces/:id',
    getV1NamespacesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/namespaces/:id',
    putV1NamespacesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/namespaces/:id',
    deleteV1NamespacesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/namespaces/:id/memberships',
    getV1NamespacesIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/namespaces/:id/rotateSeed',
    postV1NamespacesIdRotateSeedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/event-webhooks',
    getV1EventWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/event-webhooks',
    postV1EventWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/event-webhooks/:id',
    getV1EventWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/event-webhooks/:id',
    putV1EventWebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/event-webhooks/:id',
    deleteV1EventWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/event-webhooks/:id/logs',
    getV1EventWebhooksIdLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/event-webhooks/:id/test',
    postV1EventWebhooksIdTestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audits',
    getV1AuditsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/events',
    getV1EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/events/:id',
    getV1EventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/transform-copy',
    postV1TransformCopyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dashboards/:id',
    getV1DashboardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/dashboards/:id',
    putV1DashboardsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/dashboards/:id',
    deleteV1DashboardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dashboards',
    getV1DashboardsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dashboards',
    postV1DashboardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dashboards/by-experiment/:experimentId',
    getV1DashboardsByExperimentExperimentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id',
    getV1ContextualBanditsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/contextual-bandits/:id',
    putV1ContextualBanditsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/contextual-bandits/:id',
    deleteV1ContextualBanditsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits',
    getV1ContextualBanditsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandits',
    postV1ContextualBanditsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandits/:id/start',
    postV1ContextualBanditsIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandits/:id/stop',
    postV1ContextualBanditsIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandits/:id/refresh',
    postV1ContextualBanditsIdRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandits/:id/variations',
    postV1ContextualBanditsIdVariationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandits/:id/cancel',
    postV1ContextualBanditsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandits/:id/visual-changesets',
    getV1ContextualBanditsIdVisualChangesetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandits/:id/visual-changesets',
    postV1ContextualBanditsIdVisualChangesetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandit-queries/:id',
    getV1ContextualBanditQueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/contextual-bandit-queries/:id',
    putV1ContextualBanditQueriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/contextual-bandit-queries/:id',
    deleteV1ContextualBanditQueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contextual-bandit-queries',
    getV1ContextualBanditQueriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contextual-bandit-queries',
    postV1ContextualBanditQueriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/interleaving-exposure-queries/:id',
    getV1InterleavingExposureQueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/interleaving-exposure-queries/:id',
    putV1InterleavingExposureQueriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/interleaving-exposure-queries/:id',
    deleteV1InterleavingExposureQueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/interleaving-exposure-queries',
    getV1InterleavingExposureQueriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/interleaving-exposure-queries',
    postV1InterleavingExposureQueriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/interleavings/:id',
    getV1InterleavingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/interleavings/:id',
    putV1InterleavingsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/interleavings/:id',
    deleteV1InterleavingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/interleavings',
    getV1InterleavingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/interleavings',
    postV1InterleavingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/interleavings/:id/start',
    postV1InterleavingsIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/interleavings/:id/stop',
    postV1InterleavingsIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/interleavings/:id/refresh',
    postV1InterleavingsIdRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/interleavings/:id/results',
    getV1InterleavingsIdResultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/interleavings/:id/status',
    getV1InterleavingsIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/interleavings/:id/snapshots',
    getV1InterleavingsIdSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/interleavings/:id/snapshots/:snapshotId',
    getV1InterleavingsIdSnapshotsSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom-fields',
    getV1CustomFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/custom-fields',
    postV1CustomFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom-fields/:id',
    getV1CustomFieldsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/custom-fields/:id',
    putV1CustomFieldsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/custom-fields/:id',
    deleteV1CustomFieldsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/metric-groups/:id',
    getV1MetricGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/metric-groups/:id',
    putV1MetricGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/metric-groups/:id',
    deleteV1MetricGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/metric-groups',
    getV1MetricGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/metric-groups',
    postV1MetricGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/teams/:id',
    getV1TeamsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/teams/:id',
    putV1TeamsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/teams/:id',
    deleteV1TeamsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/teams',
    getV1TeamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams',
    postV1TeamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams/:id/members',
    postV1TeamsIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/teams/:id/members',
    deleteV1TeamsIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiment-templates/:id',
    getV1ExperimentTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/experiment-templates/:id',
    putV1ExperimentTemplatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/experiment-templates/:id',
    deleteV1ExperimentTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/experiment-templates',
    getV1ExperimentTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiment-templates',
    postV1ExperimentTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/experiment-templates/bulk-import',
    postV1ExperimentTemplatesBulkImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/product-analytics/metric-exploration',
    postV1ProductAnalyticsMetricExplorationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/product-analytics/fact-table-exploration',
    postV1ProductAnalyticsFactTableExplorationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/product-analytics/data-source-exploration',
    postV1ProductAnalyticsDataSourceExplorationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/product-analytics/sql-exploration',
    postV1ProductAnalyticsSqlExplorationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/product-analytics/funnel-exploration',
    postV1ProductAnalyticsFunnelExplorationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/product-analytics/journey-exploration',
    postV1ProductAnalyticsJourneyExplorationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/product-analytics/search',
    getV1ProductAnalyticsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/product-analytics/columns',
    getV1ProductAnalyticsColumnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/product-analytics/column-values',
    postV1ProductAnalyticsColumnValuesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/product-analytics/explorations/:id',
    getV1ProductAnalyticsExplorationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ramp-schedule-templates/:id',
    getV1RampScheduleTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/ramp-schedule-templates/:id',
    putV1RampScheduleTemplatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/ramp-schedule-templates/:id',
    deleteV1RampScheduleTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ramp-schedule-templates',
    getV1RampScheduleTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ramp-schedule-templates',
    postV1RampScheduleTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ramp-schedules/:id',
    getV1RampSchedulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/ramp-schedules/:id',
    putV1RampSchedulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/ramp-schedules/:id',
    deleteV1RampSchedulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/learnings/:id',
    getV1LearningsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/learnings/:id',
    putV1LearningsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/learnings/:id',
    deleteV1LearningsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/learnings',
    getV1LearningsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/learnings',
    postV1LearningsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/learnings/search',
    postV1LearningsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/holdouts/:id',
    getV1HoldoutsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/holdouts/:id',
    putV1HoldoutsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/holdouts',
    getV1HoldoutsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/holdouts',
    postV1HoldoutsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/holdouts/:id/start',
    postV1HoldoutsIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/holdouts/:id/start-analysis',
    postV1HoldoutsIdStartAnalysisHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/holdouts/:id/stop',
    postV1HoldoutsIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/auto-runs',
    getV1AutoRunsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auto-runs',
    postV1AutoRunsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/auto-runs/:id',
    getV1AutoRunsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/auto-runs/:id',
    putV1AutoRunsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auto-runs/:id/artifacts',
    postV1AutoRunsIdArtifactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/populations',
    getV1PopulationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/populations',
    postV1PopulationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/populations/:id',
    getV1PopulationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/populations/:id',
    putV1PopulationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/populations/:id',
    deleteV1PopulationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhook-secrets/:id',
    getV1WebhookSecretsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/webhook-secrets/:id',
    deleteV1WebhookSecretsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhook-secrets',
    getV1WebhookSecretsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sdk-connections/:id/webhooks',
    getV1SdkConnectionsIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-connections/:id/webhooks',
    postV1SdkConnectionsIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/sdk-webhooks/:id',
    putV1SdkWebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/sdk-webhooks/:id',
    deleteV1SdkWebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sdk-webhooks/:id/test',
    postV1SdkWebhooksIdTestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
