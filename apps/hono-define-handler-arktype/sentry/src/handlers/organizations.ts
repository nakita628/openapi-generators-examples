import { Hono } from 'hono'
import {
  getOrganizationsIndexHandler,
  getOrganizationsOrganizationIdOrSlugIndexHandler,
  putOrganizationsOrganizationIdOrSlugIndexHandler,
  getOrganizationsOrganizationIdOrSlugAgentsConversationsIndexHandler,
  getOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndexHandler,
  postOrganizationsOrganizationIdOrSlugArtifactbundleAssembleIndexHandler,
  getOrganizationsOrganizationIdOrSlugAvailableActionsIndexHandler,
  getOrganizationsOrganizationIdOrSlugChunkUploadIndexHandler,
  postOrganizationsOrganizationIdOrSlugChunkUploadIndexHandler,
  getOrganizationsOrganizationIdOrSlugCodeMappingsIndexHandler,
  postOrganizationsOrganizationIdOrSlugCodeMappingsIndexHandler,
  putOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexHandler,
  postOrganizationsOrganizationIdOrSlugCodeMappingsBulkIndexHandler,
  getOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndexHandler,
  getOrganizationsOrganizationIdOrSlugConfigIntegrationsIndexHandler,
  getOrganizationsOrganizationIdOrSlugDashboardsIndexHandler,
  postOrganizationsOrganizationIdOrSlugDashboardsIndexHandler,
  getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndexHandler,
  postOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsRevisionIdRestoreIndexHandler,
  getOrganizationsOrganizationIdOrSlugDetectorsIndexHandler,
  putOrganizationsOrganizationIdOrSlugDetectorsIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugDetectorsIndexHandler,
  getOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugDiscoverSavedIndexHandler,
  postOrganizationsOrganizationIdOrSlugDiscoverSavedIndexHandler,
  getOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugDsnLookupIndexHandler,
  getOrganizationsOrganizationIdOrSlugEnvironmentsIndexHandler,
  getOrganizationsOrganizationIdOrSlugEventidsEventIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugEventsIndexHandler,
  getOrganizationsOrganizationIdOrSlugEventsDroppedIndexHandler,
  getOrganizationsOrganizationIdOrSlugEventsTimeseriesIndexHandler,
  postOrganizationsOrganizationIdOrSlugExternalUsersIndexHandler,
  putOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugFlagsLogsIndexHandler,
  getOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugForwardingIndexHandler,
  postOrganizationsOrganizationIdOrSlugForwardingIndexHandler,
  putOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexHandler,
  postOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexHandler,
  getOrganizationsOrganizationIdOrSlugIntegrationsIndexHandler,
  getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndexHandler,
  getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndexHandler,
  getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIndexHandler,
  putOrganizationsOrganizationIdOrSlugIssuesIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugIssuesIndexHandler,
  getOrganizationsOrganizationIdOrSlugMembersIndexHandler,
  postOrganizationsOrganizationIdOrSlugMembersIndexHandler,
  getOrganizationsOrganizationIdOrSlugMembersMemberIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugMembersMemberIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugMembersMemberIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexHandler,
  postOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexHandler,
  getOrganizationsOrganizationIdOrSlugMonitorsIndexHandler,
  postOrganizationsOrganizationIdOrSlugMonitorsIndexHandler,
  getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexHandler,
  putOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexHandler,
  getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexHandler,
  postOrganizationsOrganizationIdOrSlugNotebooksIndexHandler,
  getOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndexHandler,
  postOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksIndexHandler,
  putOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksOrderIndexHandler,
  getOrganizationsOrganizationIdOrSlugNotificationsActionsIndexHandler,
  postOrganizationsOrganizationIdOrSlugNotificationsActionsIndexHandler,
  getOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexHandler,
  postOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugOrgAuthTokensTokenIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndexHandler,
  getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndexHandler,
  getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexHandler,
  postOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexHandler,
  getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndexHandler,
  getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndexHandler,
  getOrganizationsOrganizationIdOrSlugProfilingChunksIndexHandler,
  getOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndexHandler,
  getOrganizationsOrganizationIdOrSlugProjectKeysIndexHandler,
  getOrganizationsOrganizationIdOrSlugProjectsIndexHandler,
  postOrganizationsOrganizationIdOrSlugProjectsIndexHandler,
  postOrganizationsOrganizationIdOrSlugProjectsProjectIdOrSlugDetectorsIndexHandler,
  getOrganizationsOrganizationIdOrSlugRelayUsageIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleasesIndexHandler,
  postOrganizationsOrganizationIdOrSlugReleasesIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleasesVersionIndexHandler,
  putOrganizationsOrganizationIdOrSlugReleasesVersionIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugReleasesVersionIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexHandler,
  postOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexHandler,
  postOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndexHandler,
  getOrganizationsOrganizationIdOrSlugReplayCountIndexHandler,
  getOrganizationsOrganizationIdOrSlugReplaySelectorsIndexHandler,
  getOrganizationsOrganizationIdOrSlugReplaysIndexHandler,
  getOrganizationsOrganizationIdOrSlugReplaysReplayIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugReposIndexHandler,
  getOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndexHandler,
  putOrganizationsOrganizationIdOrSlugReposSettingsIndexHandler,
  getOrganizationsOrganizationIdOrSlugScimV2GroupsHandler,
  postOrganizationsOrganizationIdOrSlugScimV2GroupsHandler,
  getOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugHandler,
  deleteOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugHandler,
  patchOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugHandler,
  getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesHandler,
  getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeNameHandler,
  getOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUriHandler,
  getOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfigHandler,
  getOrganizationsOrganizationIdOrSlugScimV2UsersHandler,
  postOrganizationsOrganizationIdOrSlugScimV2UsersHandler,
  getOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdHandler,
  deleteOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdHandler,
  patchOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdHandler,
  getOrganizationsOrganizationIdOrSlugSentryAppComponentsIndexHandler,
  getOrganizationsOrganizationIdOrSlugSentryAppsIndexHandler,
  getOrganizationsOrganizationIdOrSlugSessionsIndexHandler,
  getOrganizationsOrganizationIdOrSlugShortidsIssueIdIndexHandler,
  postOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexHandler,
  getOrganizationsOrganizationIdOrSlugStatsSummaryIndexHandler,
  getOrganizationsOrganizationIdOrSlugStatsV2IndexHandler,
  getOrganizationsOrganizationIdOrSlugTagsIndexHandler,
  getOrganizationsOrganizationIdOrSlugTeamsIndexHandler,
  postOrganizationsOrganizationIdOrSlugTeamsIndexHandler,
  getOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndexHandler,
  getOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndexHandler,
  getOrganizationsOrganizationIdOrSlugTraceItemsStatsIndexHandler,
  getOrganizationsOrganizationIdOrSlugTraceLogsIndexHandler,
  getOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugTraceTraceIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugUserTeamsIndexHandler,
  getOrganizationsOrganizationIdOrSlugWorkflowsIndexHandler,
  putOrganizationsOrganizationIdOrSlugWorkflowsIndexHandler,
  postOrganizationsOrganizationIdOrSlugWorkflowsIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugWorkflowsIndexHandler,
  getOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndexHandler,
  getOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndexHandler,
  postOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexHandler,
  postOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesExternalIssueIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexHandler,
  putOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexHandler,
  postOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexHandler,
  deleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndexHandler,
  getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndexHandler,
  getOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndexHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/',
    getOrganizationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/',
    getOrganizationsOrganizationIdOrSlugIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/',
    putOrganizationsOrganizationIdOrSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/',
    getOrganizationsOrganizationIdOrSlugAgentsConversationsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/:conversation_id/',
    getOrganizationsOrganizationIdOrSlugAgentsConversationsConversationIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/artifactbundle/assemble/',
    postOrganizationsOrganizationIdOrSlugArtifactbundleAssembleIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/available-actions/',
    getOrganizationsOrganizationIdOrSlugAvailableActionsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    getOrganizationsOrganizationIdOrSlugChunkUploadIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    postOrganizationsOrganizationIdOrSlugChunkUploadIndexHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/code-mappings/',
    getOrganizationsOrganizationIdOrSlugCodeMappingsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/',
    postOrganizationsOrganizationIdOrSlugCodeMappingsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    putOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    deleteOrganizationsOrganizationIdOrSlugCodeMappingsConfigIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/bulk/',
    postOrganizationsOrganizationIdOrSlugCodeMappingsBulkIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/codeowners-associations/',
    getOrganizationsOrganizationIdOrSlugCodeownersAssociationsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/config/integrations/',
    getOrganizationsOrganizationIdOrSlugConfigIntegrationsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/',
    getOrganizationsOrganizationIdOrSlugDashboardsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/',
    postOrganizationsOrganizationIdOrSlugDashboardsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    putOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    deleteOrganizationsOrganizationIdOrSlugDashboardsDashboardIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/',
    getOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/:revision_id/restore/',
    postOrganizationsOrganizationIdOrSlugDashboardsDashboardIdRevisionsRevisionIdRestoreIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/',
    getOrganizationsOrganizationIdOrSlugDetectorsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/',
    putOrganizationsOrganizationIdOrSlugDetectorsIndexHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/',
    deleteOrganizationsOrganizationIdOrSlugDetectorsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    getOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    putOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    deleteOrganizationsOrganizationIdOrSlugDetectorsDetectorIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/',
    getOrganizationsOrganizationIdOrSlugDiscoverSavedIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/discover/saved/',
    postOrganizationsOrganizationIdOrSlugDiscoverSavedIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    getOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    putOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    deleteOrganizationsOrganizationIdOrSlugDiscoverSavedQueryIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/dsn-lookup/',
    getOrganizationsOrganizationIdOrSlugDsnLookupIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/environments/',
    getOrganizationsOrganizationIdOrSlugEnvironmentsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/eventids/:event_id/',
    getOrganizationsOrganizationIdOrSlugEventidsEventIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/events/',
    getOrganizationsOrganizationIdOrSlugEventsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/events-dropped/',
    getOrganizationsOrganizationIdOrSlugEventsDroppedIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/events-timeseries/',
    getOrganizationsOrganizationIdOrSlugEventsTimeseriesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/external-users/',
    postOrganizationsOrganizationIdOrSlugExternalUsersIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    putOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    deleteOrganizationsOrganizationIdOrSlugExternalUsersExternalUserIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/',
    getOrganizationsOrganizationIdOrSlugFlagsLogsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/:flag_log_id/',
    getOrganizationsOrganizationIdOrSlugFlagsLogsFlagLogIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/forwarding/',
    getOrganizationsOrganizationIdOrSlugForwardingIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/forwarding/',
    postOrganizationsOrganizationIdOrSlugForwardingIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    putOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    deleteOrganizationsOrganizationIdOrSlugForwardingDataForwarderIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/group-search-views/',
    getOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/group-search-views/',
    postOrganizationsOrganizationIdOrSlugGroupSearchViewsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/',
    getOrganizationsOrganizationIdOrSlugIntegrationsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    deleteOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channel-validate/',
    getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelValidateIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channels/',
    getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdChannelsIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/repos/',
    getOrganizationsOrganizationIdOrSlugIntegrationsIntegrationIdReposIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/',
    getOrganizationsOrganizationIdOrSlugIssuesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/',
    putOrganizationsOrganizationIdOrSlugIssuesIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/',
    deleteOrganizationsOrganizationIdOrSlugIssuesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/members/',
    getOrganizationsOrganizationIdOrSlugMembersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/members/',
    postOrganizationsOrganizationIdOrSlugMembersIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    getOrganizationsOrganizationIdOrSlugMembersMemberIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    putOrganizationsOrganizationIdOrSlugMembersMemberIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    deleteOrganizationsOrganizationIdOrSlugMembersMemberIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    putOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    postOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    deleteOrganizationsOrganizationIdOrSlugMembersMemberIdTeamsTeamIdOrSlugIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/',
    getOrganizationsOrganizationIdOrSlugMonitorsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/monitors/',
    postOrganizationsOrganizationIdOrSlugMonitorsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    putOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    deleteOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    getOrganizationsOrganizationIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/',
    postOrganizationsOrganizationIdOrSlugNotebooksIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/',
    getOrganizationsOrganizationIdOrSlugNotebooksNotebookIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/',
    postOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    putOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    deleteOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksBlockIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/order/',
    putOrganizationsOrganizationIdOrSlugNotebooksNotebookIdBlocksOrderIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    getOrganizationsOrganizationIdOrSlugNotificationsActionsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    postOrganizationsOrganizationIdOrSlugNotificationsActionsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    getOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    putOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    deleteOrganizationsOrganizationIdOrSlugNotificationsActionsActionIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    getOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    postOrganizationsOrganizationIdOrSlugOrgAuthTokensIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/org-auth-tokens/:token_id/',
    deleteOrganizationsOrganizationIdOrSlugOrgAuthTokensTokenIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/install-details/',
    getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdInstallDetailsIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/size-analysis/',
    getOrganizationsOrganizationIdOrSlugPreprodartifactsArtifactIdSizeAnalysisIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    deleteOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    postOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdArchiveIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/images/:image_identifier/',
    getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsSnapshotIdImagesImageIdentifierIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/latest-base/',
    getOrganizationsOrganizationIdOrSlugPreprodartifactsSnapshotsLatestBaseIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/chunks/',
    getOrganizationsOrganizationIdOrSlugProfilingChunksIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/flamegraph/',
    getOrganizationsOrganizationIdOrSlugProfilingFlamegraphIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/project-keys/',
    getOrganizationsOrganizationIdOrSlugProjectKeysIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/projects/',
    getOrganizationsOrganizationIdOrSlugProjectsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/projects/',
    postOrganizationsOrganizationIdOrSlugProjectsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/projects/:project_id_or_slug/detectors/',
    postOrganizationsOrganizationIdOrSlugProjectsProjectIdOrSlugDetectorsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/relay_usage/',
    getOrganizationsOrganizationIdOrSlugRelayUsageIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/release-threshold-statuses/',
    getOrganizationsOrganizationIdOrSlugReleaseThresholdStatusesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/',
    getOrganizationsOrganizationIdOrSlugReleasesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/',
    postOrganizationsOrganizationIdOrSlugReleasesIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/',
    getOrganizationsOrganizationIdOrSlugReleasesVersionIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/',
    putOrganizationsOrganizationIdOrSlugReleasesVersionIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/',
    deleteOrganizationsOrganizationIdOrSlugReleasesVersionIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commits/',
    getOrganizationsOrganizationIdOrSlugReleasesVersionCommitsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    getOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    postOrganizationsOrganizationIdOrSlugReleasesVersionDeploysIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    getOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    postOrganizationsOrganizationIdOrSlugReleasesVersionFilesIndexHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    getOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    putOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    deleteOrganizationsOrganizationIdOrSlugReleasesVersionFilesFileIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/previous-with-commits/',
    getOrganizationsOrganizationIdOrSlugReleasesVersionPreviousWithCommitsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-count/',
    getOrganizationsOrganizationIdOrSlugReplayCountIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-selectors/',
    getOrganizationsOrganizationIdOrSlugReplaySelectorsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/',
    getOrganizationsOrganizationIdOrSlugReplaysIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/:replay_id/',
    getOrganizationsOrganizationIdOrSlugReplaysReplayIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/',
    getOrganizationsOrganizationIdOrSlugReposIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/:repo_id/commits/',
    getOrganizationsOrganizationIdOrSlugReposRepoIdCommitsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/repos/settings/',
    putOrganizationsOrganizationIdOrSlugReposSettingsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    getOrganizationsOrganizationIdOrSlugScimV2GroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    postOrganizationsOrganizationIdOrSlugScimV2GroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    getOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    deleteOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    patchOrganizationsOrganizationIdOrSlugScimV2GroupsTeamIdOrSlugHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes',
    getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes/:resource_type_name',
    getOrganizationsOrganizationIdOrSlugScimV2ResourceTypesResourceTypeNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Schemas/:schema_uri',
    getOrganizationsOrganizationIdOrSlugScimV2SchemasSchemaUriHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ServiceProviderConfig',
    getOrganizationsOrganizationIdOrSlugScimV2ServiceProviderConfigHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    getOrganizationsOrganizationIdOrSlugScimV2UsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    postOrganizationsOrganizationIdOrSlugScimV2UsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    getOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    deleteOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    patchOrganizationsOrganizationIdOrSlugScimV2UsersMemberIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-components/',
    getOrganizationsOrganizationIdOrSlugSentryAppComponentsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-apps/',
    getOrganizationsOrganizationIdOrSlugSentryAppsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/sessions/',
    getOrganizationsOrganizationIdOrSlugSessionsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/shortids/:issue_id/',
    getOrganizationsOrganizationIdOrSlugShortidsIssueIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    postOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    deleteOrganizationsOrganizationIdOrSlugStarredServiceSpansIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/stats-summary/',
    getOrganizationsOrganizationIdOrSlugStatsSummaryIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/stats_v2/',
    getOrganizationsOrganizationIdOrSlugStatsV2IndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/tags/',
    getOrganizationsOrganizationIdOrSlugTagsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/teams/',
    getOrganizationsOrganizationIdOrSlugTeamsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id_or_slug/teams/',
    postOrganizationsOrganizationIdOrSlugTeamsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/attributes/',
    getOrganizationsOrganizationIdOrSlugTraceItemsAttributesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/metrics/',
    getOrganizationsOrganizationIdOrSlugTraceItemsMetricsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/stats/',
    getOrganizationsOrganizationIdOrSlugTraceItemsStatsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-logs/',
    getOrganizationsOrganizationIdOrSlugTraceLogsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-meta/:trace_id/',
    getOrganizationsOrganizationIdOrSlugTraceMetaTraceIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/trace/:trace_id/',
    getOrganizationsOrganizationIdOrSlugTraceTraceIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/user-teams/',
    getOrganizationsOrganizationIdOrSlugUserTeamsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/',
    getOrganizationsOrganizationIdOrSlugWorkflowsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/',
    putOrganizationsOrganizationIdOrSlugWorkflowsIndexHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/workflows/',
    postOrganizationsOrganizationIdOrSlugWorkflowsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id_or_slug/workflows/',
    deleteOrganizationsOrganizationIdOrSlugWorkflowsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    getOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    putOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    deleteOrganizationsOrganizationIdOrSlugWorkflowsWorkflowIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commitfiles/',
    getOrganizationsOrganizationIdOrSlugReleasesVersionCommitfilesIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-installations/',
    getOrganizationsOrganizationIdOrSlugSentryAppInstallationsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/spike-protections/',
    postOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/spike-protections/',
    deleteOrganizationsOrganizationIdOrSlugSpikeProtectionsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    putOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    deleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    postOrganizationsOrganizationIdOrSlugIssuesIssueIdAutofixIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/:event_id/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdEventsEventIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/:external_issue_id/',
    deleteOrganizationsOrganizationIdOrSlugIssuesIssueIdExternalIssuesExternalIssueIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/hashes/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdHashesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    putOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    postOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    deleteOrganizationsOrganizationIdOrSlugIssuesIssueIdIntegrationsIntegrationIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/values/',
    getOrganizationsOrganizationIdOrSlugIssuesIssueIdTagsKeyValuesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id_or_slug/shared/issues/:share_id/',
    getOrganizationsOrganizationIdOrSlugSharedIssuesShareIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
