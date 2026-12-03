import { Hono } from 'hono'
import {
  getApiNotificationsHandler,
  deleteApiNotificationsHandler,
  postApiNotificationsMarkAsReadHandler,
  postApiCredentialsRevokeHandler,
  getApiSettingsMcpHandler,
  patchApiSettingsNotificationsHandler,
  patchApiSettingsWatchHandler,
  getApiSettingsWebhooksHandler,
  postApiSettingsWebhooksHandler,
  getApiSettingsWebhooksWebhookIdHandler,
  postApiSettingsWebhooksWebhookIdHandler,
  deleteApiSettingsWebhooksWebhookIdHandler,
  postApiSettingsWebhooksWebhookIdActionHandler,
  postApiSettingsWebhooksWebhookIdReplayLogIdHandler,
  postApiSettingsPapersClaimHandler,
  postApiSettingsInferenceProvidersHandler,
  postApiSettingsInferenceProvidersApiKeyHandler,
  putApiSettingsInferenceProvidersDefaultBillingEntityHandler,
  putApiSettingsInferenceProvidersUsageLimitsHandler,
  getApiSettingsRepositoriesHandler,
  getApiOrganizationsNameSettingsTokensHandler,
  postApiOrganizationsNameSettingsTokensHandler,
  postApiOrganizationsNameSettingsTokensTokenIdApproveHandler,
  postApiOrganizationsNameSettingsTokensTokenIdDenyHandler,
  postApiOrganizationsNameSettingsTokensTokenIdRevokeHandler,
  getApiOrganizationsNameSettingsRepositoriesHandler,
  putApiOrganizationsNameSettingsSsoCredentialsHandler,
  getApiOrganizationsNameAuditLogExportHandler,
  getApiOrganizationsNameResourceGroupsResourceGroupIdHandler,
  deleteApiOrganizationsNameResourceGroupsResourceGroupIdHandler,
  patchApiOrganizationsNameResourceGroupsResourceGroupIdHandler,
  postApiOrganizationsNameResourceGroupsResourceGroupIdSettingsHandler,
  postApiOrganizationsNameResourceGroupsResourceGroupIdUsersHandler,
  postApiOrganizationsNameResourceGroupsResourceGroupIdInviteHandler,
  getApiOrganizationsNameResourceGroupsResourceGroupIdInvitationsHandler,
  deleteApiOrganizationsNameResourceGroupsResourceGroupIdInvitationIdHandler,
  postApiOrganizationsNameResourceGroupsResourceGroupIdInvitationIdResendHandler,
  deleteApiOrganizationsNameResourceGroupsResourceGroupIdUsersUsernameHandler,
  patchApiOrganizationsNameResourceGroupsResourceGroupIdUsersUsernameHandler,
  getApiOrganizationsNameResourceGroupsHandler,
  postApiOrganizationsNameResourceGroupsHandler,
  getApiOrganizationsNameResourceGroupsSettingsHandler,
  postApiOrganizationsNameResourceGroupsSettingsHandler,
  getApiOrganizationsNameSettingsNetworkSecurityHandler,
  patchApiOrganizationsNameSettingsNetworkSecurityHandler,
  getApiOrganizationsNameServiceAccountsHandler,
  postApiOrganizationsNameServiceAccountsHandler,
  getApiOrganizationsNameServiceAccountsServiceAccountIdHandler,
  deleteApiOrganizationsNameServiceAccountsServiceAccountIdHandler,
  postApiOrganizationsNameServiceAccountsServiceAccountIdTokensHandler,
  deleteApiOrganizationsNameServiceAccountsServiceAccountIdTokensTokenIdHandler,
  patchApiOrganizationsNameServiceAccountsServiceAccountIdTokensTokenIdHandler,
  postApiOrganizationsNameServiceAccountsServiceAccountIdTokensTokenIdRotateHandler,
  getApiOrganizationsNameServiceAccountsServiceAccountIdTrustedPublishersHandler,
  postApiOrganizationsNameServiceAccountsServiceAccountIdTrustedPublishersHandler,
  deleteApiOrganizationsNameServiceAccountsServiceAccountIdTrustedPublishersPublisherIdHandler,
  getApiOrganizationsNameAvatarHandler,
  getApiOrganizationsNameMembersHandler,
  putApiOrganizationsNameMembersUsernameRoleHandler,
  putApiOrganizationsNameMembersUsernameAccountTypeHandler,
  getApiOrganizationsNameScimV2ServiceProviderConfigHandler,
  getApiOrganizationsNameScimV2ResourceTypesHandler,
  getApiOrganizationsNameScimV2SchemasHandler,
  getApiOrganizationsNameScimV2SchemasSchemaIdHandler,
  getApiOrganizationsNameScimV2UsersHandler,
  postApiOrganizationsNameScimV2UsersHandler,
  getApiOrganizationsNameScimV2UsersUserIdHandler,
  putApiOrganizationsNameScimV2UsersUserIdHandler,
  deleteApiOrganizationsNameScimV2UsersUserIdHandler,
  patchApiOrganizationsNameScimV2UsersUserIdHandler,
  getApiOrganizationsNameScimV2GroupsHandler,
  postApiOrganizationsNameScimV2GroupsHandler,
  getApiOrganizationsNameScimV2GroupsGroupIdHandler,
  putApiOrganizationsNameScimV2GroupsGroupIdHandler,
  deleteApiOrganizationsNameScimV2GroupsGroupIdHandler,
  patchApiOrganizationsNameScimV2GroupsGroupIdHandler,
  getApiOrganizationsNameScimProvisioningV2UsersHandler,
  postApiOrganizationsNameScimProvisioningV2UsersHandler,
  getApiOrganizationsNameScimProvisioningV2UsersUserIdHandler,
  putApiOrganizationsNameScimProvisioningV2UsersUserIdHandler,
  deleteApiOrganizationsNameScimProvisioningV2UsersUserIdHandler,
  patchApiOrganizationsNameScimProvisioningV2UsersUserIdHandler,
  getApiOrganizationsNameScimProvisioningV2GroupsHandler,
  postApiOrganizationsNameScimProvisioningV2GroupsHandler,
  getApiOrganizationsNameScimProvisioningV2GroupsGroupIdHandler,
  putApiOrganizationsNameScimProvisioningV2GroupsGroupIdHandler,
  deleteApiOrganizationsNameScimProvisioningV2GroupsGroupIdHandler,
  patchApiOrganizationsNameScimProvisioningV2GroupsGroupIdHandler,
  getApiRegistryTokenHandler,
  postApiBlogSlugCommentHandler,
  postApiBlogSlugCommentCommentIdReplyHandler,
  postApiBlogSlugCommentCommentIdReactionHandler,
  postApiBlogSlugCommentCommentIdHideHandler,
  postApiBlogSlugCommentCommentIdEditHandler,
  postApiBlogNamespaceSlugCommentHandler,
  postApiBlogNamespaceSlugCommentCommentIdReplyHandler,
  postApiBlogNamespaceSlugCommentCommentIdReactionHandler,
  postApiBlogNamespaceSlugCommentCommentIdHideHandler,
  postApiBlogNamespaceSlugCommentCommentIdEditHandler,
  getApiBlogNamespaceSlugResourceGroupHandler,
  postApiBlogNamespaceSlugResourceGroupHandler,
  getApiBlogZhHandler,
  getApiDocsHandler,
  getApiDocsSearchHandler,
  getApiDocsSearchFullTextHandler,
  getApiWhoamiV2Handler,
  getApiOrganizationsNameBillingUsageV2Handler,
  getApiOrganizationsNameBillingUsageByResourceGroupHandler,
  getApiOrganizationsNameBillingUsageByInferenceSessionHandler,
  getApiOrganizationsNameBillingUsageInferenceHandler,
  getApiOrganizationsNameBillingUsageLiveHandler,
  getApiOrganizationsNameBillingCreditsHandler,
  postApiOrganizationsNameBillingPrepaidCreditsPurchaseLinkHandler,
  getApiSettingsBillingCreditsHandler,
  postApiSettingsBillingPrepaidCreditsPurchaseLinkHandler,
  getApiSettingsBillingUsageV2Handler,
  getApiSettingsBillingUsageByInferenceSessionHandler,
  getApiSettingsBillingUsageJobsHandler,
  getApiSettingsBillingUsageLiveHandler,
  getApiSettingsMetricsLiveHandler,
  getApiUsersUsernameBillingUsageLiveHandler,
  getApiUsersUsernameOverviewHandler,
  getApiUsersUsernameSocialsHandler,
  getApiUsersUsernameAvatarHandler,
  getApiUsersUsernameLikesHandler,
  getApiUsersUsernameFollowersHandler,
  getApiUsersUsernameFollowingHandler,
  getApiUsersUsernameFollowingOrgsHandler,
  getApiOrganizationsNameSocialsHandler,
  getApiAvatarsNamespaceHandler,
  postApiInferenceEndpointsNamespaceAuthCheckPermsHandler,
  postApiInferenceEndpointsNamespaceEndpointAuthCheckPermsHandler,
  postApiJobsNamespaceAuthCheckPermsHandler,
  postApiJobsNamespaceJobIdAuthCheckPermsHandler,
  getApiModelsNamespaceRepoLikersHandler,
  getApiDatasetsNamespaceRepoLikersHandler,
  getApiSpacesNamespaceRepoLikersHandler,
  getApiKernelsNamespaceRepoLikersHandler,
  getApiModelsNamespaceRepoTreesizeRevPathHandler,
  getApiSpacesNamespaceRepoTreesizeRevPathHandler,
  getApiDatasetsNamespaceRepoTreesizeRevPathHandler,
  getApiModelsNamespaceRepoSafetensorsMetadataPathHandler,
  getApiModelsNamespaceRepoLfsFilesHandler,
  getApiDatasetsNamespaceRepoLfsFilesHandler,
  getApiSpacesNamespaceRepoLfsFilesHandler,
  postApiModelsNamespaceRepoLfsFilesBatchHandler,
  postApiDatasetsNamespaceRepoLfsFilesBatchHandler,
  postApiSpacesNamespaceRepoLfsFilesBatchHandler,
  deleteApiModelsNamespaceRepoLfsFilesShaHandler,
  deleteApiDatasetsNamespaceRepoLfsFilesShaHandler,
  deleteApiSpacesNamespaceRepoLfsFilesShaHandler,
  postApiModelsNamespaceRepoLfsFilesDuplicateHandler,
  postApiKernelsNamespaceRepoLfsFilesDuplicateHandler,
  postApiDatasetsNamespaceRepoLfsFilesDuplicateHandler,
  postApiSpacesNamespaceRepoLfsFilesDuplicateHandler,
  postApiBucketsNamespaceRepoLfsFilesDuplicateHandler,
  getApiModelsNamespaceRepoCommitsRevHandler,
  getApiSpacesNamespaceRepoCommitsRevHandler,
  getApiDatasetsNamespaceRepoCommitsRevHandler,
  getApiModelsNamespaceRepoRefsHandler,
  getApiDatasetsNamespaceRepoRefsHandler,
  getApiSpacesNamespaceRepoRefsHandler,
  getApiModelsNamespaceRepoCompareCompareHandler,
  getApiDatasetsNamespaceRepoCompareCompareHandler,
  getApiSpacesNamespaceRepoCompareCompareHandler,
  postApiModelsNamespaceRepoPathsInfoRevHandler,
  postApiDatasetsNamespaceRepoPathsInfoRevHandler,
  postApiSpacesNamespaceRepoPathsInfoRevHandler,
  postApiModelsNamespaceRepoPreuploadRevHandler,
  postApiSpacesNamespaceRepoPreuploadRevHandler,
  postApiDatasetsNamespaceRepoPreuploadRevHandler,
  getApiModelsNamespaceRepoXetWriteTokenRevHandler,
  getApiSpacesNamespaceRepoXetWriteTokenRevHandler,
  getApiDatasetsNamespaceRepoXetWriteTokenRevHandler,
  getApiBucketsNamespaceRepoXetWriteTokenHandler,
  getApiContainersNamespaceRepoXetWriteTokenHandler,
  getApiModelsNamespaceRepoXetReadTokenRevHandler,
  getApiSpacesNamespaceRepoXetReadTokenRevHandler,
  getApiDatasetsNamespaceRepoXetReadTokenRevHandler,
  getApiBucketsNamespaceRepoXetReadTokenHandler,
  getApiContainersNamespaceRepoXetReadTokenHandler,
  postApiModelsNamespaceRepoCommitRevHandler,
  postApiDatasetsNamespaceRepoCommitRevHandler,
  postApiSpacesNamespaceRepoCommitRevHandler,
  postApiModelsNamespaceRepoTagRevHandler,
  deleteApiModelsNamespaceRepoTagRevHandler,
  postApiSpacesNamespaceRepoTagRevHandler,
  deleteApiSpacesNamespaceRepoTagRevHandler,
  postApiDatasetsNamespaceRepoTagRevHandler,
  deleteApiDatasetsNamespaceRepoTagRevHandler,
  postApiModelsNamespaceRepoBranchRevHandler,
  deleteApiModelsNamespaceRepoBranchRevHandler,
  postApiSpacesNamespaceRepoBranchRevHandler,
  deleteApiSpacesNamespaceRepoBranchRevHandler,
  postApiDatasetsNamespaceRepoBranchRevHandler,
  deleteApiDatasetsNamespaceRepoBranchRevHandler,
  getApiModelsNamespaceRepoResourceGroupHandler,
  postApiModelsNamespaceRepoResourceGroupHandler,
  getApiSpacesNamespaceRepoResourceGroupHandler,
  postApiSpacesNamespaceRepoResourceGroupHandler,
  getApiDatasetsNamespaceRepoResourceGroupHandler,
  postApiDatasetsNamespaceRepoResourceGroupHandler,
  getApiBucketsNamespaceRepoResourceGroupHandler,
  postApiBucketsNamespaceRepoResourceGroupHandler,
  getApiContainersNamespaceRepoResourceGroupHandler,
  postApiContainersNamespaceRepoResourceGroupHandler,
  postApiModelsNamespaceRepoSuperSquashRevHandler,
  postApiDatasetsNamespaceRepoSuperSquashRevHandler,
  postApiSpacesNamespaceRepoSuperSquashRevHandler,
  putApiModelsNamespaceRepoSettingsHandler,
  putApiSpacesNamespaceRepoSettingsHandler,
  putApiDatasetsNamespaceRepoSettingsHandler,
  getApiRepoTypeNamespaceRepoSettingsTrustedPublishersHandler,
  postApiRepoTypeNamespaceRepoSettingsTrustedPublishersHandler,
  deleteApiRepoTypeNamespaceRepoSettingsTrustedPublishersPublisherIdHandler,
  getApiModelsNamespaceRepoTreeRevPathHandler,
  getApiSpacesNamespaceRepoTreeRevPathHandler,
  getApiDatasetsNamespaceRepoTreeRevPathHandler,
  getApiModelsNamespaceRepoNotebookRevPathHandler,
  getApiDatasetsNamespaceRepoNotebookRevPathHandler,
  getApiSpacesNamespaceRepoNotebookRevPathHandler,
  getApiModelsNamespaceRepoScanHandler,
  getApiDatasetsNamespaceRepoScanHandler,
  getApiSpacesNamespaceRepoScanHandler,
  getApiKernelsNamespaceRepoScanHandler,
  getApiRepoTypeNamespaceRepoDiscussionsHandler,
  postApiRepoTypeNamespaceRepoDiscussionsHandler,
  getApiRepoTypeNamespaceRepoDiscussionsNumHandler,
  deleteApiRepoTypeNamespaceRepoDiscussionsNumHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumCommentHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumStatusHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumTitleHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumPinHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumMergeHandler,
  deleteApiRepoTypeNamespaceRepoDiscussionsNumRefHandler,
  getApiRepoTypeNamespaceRepoDiscussionsNumStorageHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumIgnoreHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumCommentCommentIdEditHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumCommentCommentIdHideHandler,
  postApiRepoTypeNamespaceRepoDiscussionsNumCommentCommentIdReactionHandler,
  getApiKernelsHandler,
  getApiKernelsNamespaceRepoHandler,
  getApiKernelsNamespaceRepoRevisionRevHandler,
  postApiKernelsAccessRequestApproveHandler,
  getApiDatasetsNamespaceRepoLeaderboardHandler,
  getApiModelsNamespaceRepoJwtHandler,
  getApiSpacesNamespaceRepoJwtHandler,
  getApiDatasetsNamespaceRepoJwtHandler,
  getApiAgentHarnessesHandler,
  getApiModelsTagsByTypeHandler,
  getApiDatasetsTagsByTypeHandler,
  getApiTrendingHandler,
  getApiQuicksearchHandler,
  postApiQuicksearchHandler,
  getApiSearchFullTextHandler,
  getApiSpacesHardwareHandler,
  getApiSpacesTemplatesHandler,
  getApiSpacesZeroGpuQuotaHandler,
  getApiSpacesNamespaceRepoSecretsHandler,
  postApiSpacesNamespaceRepoSecretsHandler,
  deleteApiSpacesNamespaceRepoSecretsHandler,
  getApiSpacesNamespaceRepoVariablesHandler,
  postApiSpacesNamespaceRepoVariablesHandler,
  deleteApiSpacesNamespaceRepoVariablesHandler,
  postApiRepoTypeNamespaceRepoDuplicateHandler,
  getApiRepoTypeNamespaceRepoDuplicateStatusHandler,
  postApiReposCreateHandler,
  postApiReposMoveHandler,
  deleteApiRepoTypeNamespaceRepoSqlConsoleEmbedIdHandler,
  patchApiRepoTypeNamespaceRepoSqlConsoleEmbedIdHandler,
  postApiRepoTypeNamespaceRepoSqlConsoleEmbedIdHideHandler,
  postApiRepoTypeNamespaceRepoSqlConsoleEmbedHandler,
  getApiResolveCacheSpacesNamespaceRepoRevPathHandler,
  getApiResolveCacheDatasetsNamespaceRepoRevPathHandler,
  getApiResolveCacheModelsNamespaceRepoRevPathHandler,
  postApiModelsNamespaceRepoUserAccessRequestCancelHandler,
  postApiDatasetsNamespaceRepoUserAccessRequestCancelHandler,
  getApiModelsNamespaceRepoUserAccessRequestStatusHandler,
  getApiDatasetsNamespaceRepoUserAccessRequestStatusHandler,
  postApiModelsNamespaceRepoUserAccessRequestHandleHandler,
  postApiDatasetsNamespaceRepoUserAccessRequestHandleHandler,
  postApiModelsNamespaceRepoUserAccessRequestBatchHandler,
  postApiDatasetsNamespaceRepoUserAccessRequestBatchHandler,
  postApiModelsNamespaceRepoUserAccessRequestGrantHandler,
  postApiDatasetsNamespaceRepoUserAccessRequestGrantHandler,
  putApiSpacesNamespaceRepoVolumesHandler,
  deleteApiSpacesNamespaceRepoVolumesHandler,
  postApiSpacesNamespaceRepoHardwareHandler,
  postApiSpacesNamespaceRepoSleeptimeHandler,
  getApiSpacesNamespaceRepoLogsLogTypeHandler,
  getApiSpacesNamespaceRepoEventsHandler,
  getApiSpacesNamespaceRepoMetricsHandler,
  postApiSpacesNamespaceRepoDevModeHandler,
  postApiSpacesNamespaceRepoCustomDomainHandler,
  getApiSpacesSemanticSearchHandler,
  getApiSpacesFeaturedHandler,
  getApiDailyPapersHandler,
  getApiPapersHandler,
  getApiPapersSearchHandler,
  postApiPapersIndexHandler,
  getApiPapersPaperIdHandler,
  postApiPapersPaperIdCommentHandler,
  postApiPapersPaperIdCommentCommentIdReplyHandler,
  postApiPapersPaperIdCommentCommentIdEditHandler,
  postApiPapersPaperIdCommentCommentIdHideHandler,
  postApiPapersPaperIdCommentCommentIdReactionHandler,
  postApiPapersPaperIdLinksHandler,
  postApiPapersPaperIdMediaHandler,
  deleteApiPostsUsernamePostSlugHandler,
  postApiPostsUsernamePostSlugCommentHandler,
  postApiPostsUsernamePostSlugCommentCommentIdReplyHandler,
  postApiPostsUsernamePostSlugCommentCommentIdReactionHandler,
  postApiPostsUsernamePostSlugCommentCommentIdHideHandler,
  postApiPostsUsernamePostSlugCommentCommentIdEditHandler,
  getApiCollectionsNamespaceSlugIdHandler,
  deleteApiCollectionsNamespaceSlugIdHandler,
  patchApiCollectionsNamespaceSlugIdHandler,
  getApiCollectionsNamespaceSlugHandler,
  deleteApiCollectionsNamespaceSlugHandler,
  patchApiCollectionsNamespaceSlugHandler,
  postApiCollectionsNamespaceSlugIdItemsHandler,
  postApiCollectionsNamespaceSlugItemsHandler,
  postApiCollectionsNamespaceSlugIdItemsBatchHandler,
  postApiCollectionsNamespaceSlugItemsBatchHandler,
  deleteApiCollectionsNamespaceSlugIdItemsItemIdHandler,
  patchApiCollectionsNamespaceSlugIdItemsItemIdHandler,
  deleteApiCollectionsNamespaceSlugItemsSlugHandler,
  patchApiCollectionsNamespaceSlugItemsSlugHandler,
  getApiCollectionsHandler,
  postApiCollectionsHandler,
  getApiCollectionsNamespaceSlugIdResourceGroupHandler,
  postApiCollectionsNamespaceSlugIdResourceGroupHandler,
  getApiCollectionsNamespaceSlugResourceGroupHandler,
  postApiCollectionsNamespaceSlugResourceGroupHandler,
  getApiBucketsNamespaceRepoHandler,
  postApiBucketsNamespaceRepoHandler,
  deleteApiBucketsNamespaceRepoHandler,
  getApiContainersNamespaceRepoHandler,
  postApiContainersNamespaceRepoHandler,
  deleteApiContainersNamespaceRepoHandler,
  putApiBucketsNamespaceRepoSettingsHandler,
  putApiContainersNamespaceRepoSettingsHandler,
  deleteApiContainersNamespaceRepoTagsTagHandler,
  getApiBucketsNamespaceHandler,
  getApiContainersNamespaceHandler,
  postApiBucketsNamespaceRepoBatchHandler,
  postApiContainersNamespaceRepoBatchHandler,
  getApiBucketsNamespaceRepoTreePathHandler,
  getApiContainersNamespaceRepoTreePathHandler,
  getApiBucketsNamespaceRepoEventsHandler,
  postApiBucketsNamespaceRepoPathsInfoHandler,
  postApiContainersNamespaceRepoPathsInfoHandler,
  getApiJobsHardwareHandler,
  getApiJobsNamespaceHandler,
  postApiJobsNamespaceHandler,
  getApiJobsNamespaceCountHandler,
  getApiJobsNamespaceJobIdHandler,
  getApiJobsNamespaceJobIdLogsHandler,
  getApiJobsNamespaceJobIdMetricsHandler,
  getApiJobsNamespaceJobIdEventsHandler,
  postApiJobsNamespaceJobIdCancelHandler,
  postApiJobsNamespaceJobIdDuplicateHandler,
  putApiJobsNamespaceJobIdLabelsHandler,
  putApiJobsNamespaceJobIdExposeHandler,
  getApiScheduledJobsNamespaceHandler,
  postApiScheduledJobsNamespaceHandler,
  getApiScheduledJobsNamespaceJobIdHandler,
  deleteApiScheduledJobsNamespaceJobIdHandler,
  postApiScheduledJobsNamespaceJobIdSuspendHandler,
  postApiScheduledJobsNamespaceJobIdResumeHandler,
  postApiScheduledJobsNamespaceJobIdRunHandler,
  postApiScheduledJobsNamespaceJobIdScheduleHandler,
  putApiScheduledJobsNamespaceJobIdLabelsHandler,
  postApiPartnersProviderModelsHandler,
  putApiPartnersProviderModelsMappingIdStatusHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/notifications',
    getApiNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/notifications',
    deleteApiNotificationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/notifications/mark-as-read',
    postApiNotificationsMarkAsReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/credentials/revoke',
    postApiCredentialsRevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/mcp',
    getApiSettingsMcpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/settings/notifications',
    patchApiSettingsNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/settings/watch',
    patchApiSettingsWatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/webhooks',
    getApiSettingsWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/webhooks',
    postApiSettingsWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/webhooks/:webhookId',
    getApiSettingsWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/webhooks/:webhookId',
    postApiSettingsWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/settings/webhooks/:webhookId',
    deleteApiSettingsWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/webhooks/:webhookId/:action',
    postApiSettingsWebhooksWebhookIdActionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/webhooks/:webhookId/replay/:logId',
    postApiSettingsWebhooksWebhookIdReplayLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/papers/claim',
    postApiSettingsPapersClaimHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/inference-providers',
    postApiSettingsInferenceProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/inference-providers/api-key',
    postApiSettingsInferenceProvidersApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/settings/inference-providers/default-billing-entity',
    putApiSettingsInferenceProvidersDefaultBillingEntityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/settings/inference-providers/usage-limits',
    putApiSettingsInferenceProvidersUsageLimitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/repositories',
    getApiSettingsRepositoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/settings/tokens',
    getApiOrganizationsNameSettingsTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/settings/tokens',
    postApiOrganizationsNameSettingsTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/approve',
    postApiOrganizationsNameSettingsTokensTokenIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/deny',
    postApiOrganizationsNameSettingsTokensTokenIdDenyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/revoke',
    postApiOrganizationsNameSettingsTokensTokenIdRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/settings/repositories',
    getApiOrganizationsNameSettingsRepositoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/organizations/:name/settings/sso/credentials',
    putApiOrganizationsNameSettingsSsoCredentialsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/audit-log/export',
    getApiOrganizationsNameAuditLogExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    getApiOrganizationsNameResourceGroupsResourceGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    deleteApiOrganizationsNameResourceGroupsResourceGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    patchApiOrganizationsNameResourceGroupsResourceGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/settings',
    postApiOrganizationsNameResourceGroupsResourceGroupIdSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users',
    postApiOrganizationsNameResourceGroupsResourceGroupIdUsersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invite',
    postApiOrganizationsNameResourceGroupsResourceGroupIdInviteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitations',
    getApiOrganizationsNameResourceGroupsResourceGroupIdInvitationsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id',
    deleteApiOrganizationsNameResourceGroupsResourceGroupIdInvitationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id/resend',
    postApiOrganizationsNameResourceGroupsResourceGroupIdInvitationIdResendHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    deleteApiOrganizationsNameResourceGroupsResourceGroupIdUsersUsernameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    patchApiOrganizationsNameResourceGroupsResourceGroupIdUsersUsernameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/organizations/:name/resource-groups',
    getApiOrganizationsNameResourceGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/resource-groups',
    postApiOrganizationsNameResourceGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/resource-groups/settings',
    getApiOrganizationsNameResourceGroupsSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/resource-groups/settings',
    postApiOrganizationsNameResourceGroupsSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/settings/network-security',
    getApiOrganizationsNameSettingsNetworkSecurityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/organizations/:name/settings/network-security',
    patchApiOrganizationsNameSettingsNetworkSecurityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/service-accounts',
    getApiOrganizationsNameServiceAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/service-accounts',
    postApiOrganizationsNameServiceAccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    getApiOrganizationsNameServiceAccountsServiceAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    deleteApiOrganizationsNameServiceAccountsServiceAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens',
    postApiOrganizationsNameServiceAccountsServiceAccountIdTokensHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    deleteApiOrganizationsNameServiceAccountsServiceAccountIdTokensTokenIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    patchApiOrganizationsNameServiceAccountsServiceAccountIdTokensTokenIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId/rotate',
    postApiOrganizationsNameServiceAccountsServiceAccountIdTokensTokenIdRotateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    getApiOrganizationsNameServiceAccountsServiceAccountIdTrustedPublishersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    postApiOrganizationsNameServiceAccountsServiceAccountIdTrustedPublishersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers/:publisherId',
    deleteApiOrganizationsNameServiceAccountsServiceAccountIdTrustedPublishersPublisherIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/organizations/:name/avatar',
    getApiOrganizationsNameAvatarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/members',
    getApiOrganizationsNameMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/organizations/:name/members/:username/role',
    putApiOrganizationsNameMembersUsernameRoleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/organizations/:name/members/:username/account-type',
    putApiOrganizationsNameMembersUsernameAccountTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim/v2/ServiceProviderConfig',
    getApiOrganizationsNameScimV2ServiceProviderConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim/v2/ResourceTypes',
    getApiOrganizationsNameScimV2ResourceTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas',
    getApiOrganizationsNameScimV2SchemasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas/:schemaId',
    getApiOrganizationsNameScimV2SchemasSchemaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim/v2/Users',
    getApiOrganizationsNameScimV2UsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/scim/v2/Users',
    postApiOrganizationsNameScimV2UsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim/v2/Users/:userId',
    getApiOrganizationsNameScimV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/organizations/:name/scim/v2/Users/:userId',
    putApiOrganizationsNameScimV2UsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/organizations/:name/scim/v2/Users/:userId',
    deleteApiOrganizationsNameScimV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/organizations/:name/scim/v2/Users/:userId',
    patchApiOrganizationsNameScimV2UsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups',
    getApiOrganizationsNameScimV2GroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/scim/v2/Groups',
    postApiOrganizationsNameScimV2GroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    getApiOrganizationsNameScimV2GroupsGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    putApiOrganizationsNameScimV2GroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    deleteApiOrganizationsNameScimV2GroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    patchApiOrganizationsNameScimV2GroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    getApiOrganizationsNameScimProvisioningV2UsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    postApiOrganizationsNameScimProvisioningV2UsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    getApiOrganizationsNameScimProvisioningV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    putApiOrganizationsNameScimProvisioningV2UsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    deleteApiOrganizationsNameScimProvisioningV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    patchApiOrganizationsNameScimProvisioningV2UsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    getApiOrganizationsNameScimProvisioningV2GroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    postApiOrganizationsNameScimProvisioningV2GroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    getApiOrganizationsNameScimProvisioningV2GroupsGroupIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    putApiOrganizationsNameScimProvisioningV2GroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    deleteApiOrganizationsNameScimProvisioningV2GroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    patchApiOrganizationsNameScimProvisioningV2GroupsGroupIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/registry/token',
    getApiRegistryTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:slug/comment',
    postApiBlogSlugCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reply',
    postApiBlogSlugCommentCommentIdReplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reaction',
    postApiBlogSlugCommentCommentIdReactionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:slug/comment/:commentId/hide',
    postApiBlogSlugCommentCommentIdHideHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:slug/comment/:commentId/edit',
    postApiBlogSlugCommentCommentIdEditHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:namespace/:slug/comment',
    postApiBlogNamespaceSlugCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reply',
    postApiBlogNamespaceSlugCommentCommentIdReplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reaction',
    postApiBlogNamespaceSlugCommentCommentIdReactionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/hide',
    postApiBlogNamespaceSlugCommentCommentIdHideHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/edit',
    postApiBlogNamespaceSlugCommentCommentIdEditHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/blog/:namespace/:slug/resource-group',
    getApiBlogNamespaceSlugResourceGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/blog/:namespace/:slug/resource-group',
    postApiBlogNamespaceSlugResourceGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/blog/zh',
    getApiBlogZhHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/docs',
    getApiDocsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/docs/search',
    getApiDocsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/docs/search/full-text',
    getApiDocsSearchFullTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/whoami-v2',
    getApiWhoamiV2Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/billing/usage-v2',
    getApiOrganizationsNameBillingUsageV2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/billing/usage-by-resource-group',
    getApiOrganizationsNameBillingUsageByResourceGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/billing/usage-by-inference-session',
    getApiOrganizationsNameBillingUsageByInferenceSessionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/billing/usage/inference',
    getApiOrganizationsNameBillingUsageInferenceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/billing/usage/live',
    getApiOrganizationsNameBillingUsageLiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/billing/credits',
    getApiOrganizationsNameBillingCreditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations/:name/billing/prepaid-credits/purchase-link',
    postApiOrganizationsNameBillingPrepaidCreditsPurchaseLinkHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/settings/billing/credits',
    getApiSettingsBillingCreditsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/billing/prepaid-credits/purchase-link',
    postApiSettingsBillingPrepaidCreditsPurchaseLinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/billing/usage-v2',
    getApiSettingsBillingUsageV2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/billing/usage-by-inference-session',
    getApiSettingsBillingUsageByInferenceSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/billing/usage/jobs',
    getApiSettingsBillingUsageJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/billing/usage/live',
    getApiSettingsBillingUsageLiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/metrics/live',
    getApiSettingsMetricsLiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:username/billing/usage/live',
    getApiUsersUsernameBillingUsageLiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:username/overview',
    getApiUsersUsernameOverviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:username/socials',
    getApiUsersUsernameSocialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:username/avatar',
    getApiUsersUsernameAvatarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:username/likes',
    getApiUsersUsernameLikesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:username/followers',
    getApiUsersUsernameFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:username/following',
    getApiUsersUsernameFollowingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:username/following/orgs',
    getApiUsersUsernameFollowingOrgsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:name/socials',
    getApiOrganizationsNameSocialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/avatars/:namespace',
    getApiAvatarsNamespaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/inference-endpoints/:namespace/auth-check/:perms',
    postApiInferenceEndpointsNamespaceAuthCheckPermsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/inference-endpoints/:namespace/:endpoint/auth-check/:perms',
    postApiInferenceEndpointsNamespaceEndpointAuthCheckPermsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/jobs/:namespace/auth-check/:perms',
    postApiJobsNamespaceAuthCheckPermsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/:namespace/:jobId/auth-check/:perms',
    postApiJobsNamespaceJobIdAuthCheckPermsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/likers',
    getApiModelsNamespaceRepoLikersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/likers',
    getApiDatasetsNamespaceRepoLikersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/likers',
    getApiSpacesNamespaceRepoLikersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/kernels/:namespace/:repo/likers',
    getApiKernelsNamespaceRepoLikersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/treesize/:rev/:path',
    getApiModelsNamespaceRepoTreesizeRevPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/treesize/:rev/:path',
    getApiSpacesNamespaceRepoTreesizeRevPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/treesize/:rev/:path',
    getApiDatasetsNamespaceRepoTreesizeRevPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/safetensors-metadata/:path',
    getApiModelsNamespaceRepoSafetensorsMetadataPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/lfs-files',
    getApiModelsNamespaceRepoLfsFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/lfs-files',
    getApiDatasetsNamespaceRepoLfsFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/lfs-files',
    getApiSpacesNamespaceRepoLfsFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/batch',
    postApiModelsNamespaceRepoLfsFilesBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/batch',
    postApiDatasetsNamespaceRepoLfsFilesBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/batch',
    postApiSpacesNamespaceRepoLfsFilesBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/models/:namespace/:repo/lfs-files/:sha',
    deleteApiModelsNamespaceRepoLfsFilesShaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/datasets/:namespace/:repo/lfs-files/:sha',
    deleteApiDatasetsNamespaceRepoLfsFilesShaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:namespace/:repo/lfs-files/:sha',
    deleteApiSpacesNamespaceRepoLfsFilesShaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/duplicate',
    postApiModelsNamespaceRepoLfsFilesDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/kernels/:namespace/:repo/lfs-files/duplicate',
    postApiKernelsNamespaceRepoLfsFilesDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/duplicate',
    postApiDatasetsNamespaceRepoLfsFilesDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/duplicate',
    postApiSpacesNamespaceRepoLfsFilesDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/buckets/:namespace/:repo/lfs-files/duplicate',
    postApiBucketsNamespaceRepoLfsFilesDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/commits/:rev',
    getApiModelsNamespaceRepoCommitsRevHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/commits/:rev',
    getApiSpacesNamespaceRepoCommitsRevHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/commits/:rev',
    getApiDatasetsNamespaceRepoCommitsRevHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/refs',
    getApiModelsNamespaceRepoRefsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/refs',
    getApiDatasetsNamespaceRepoRefsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/refs',
    getApiSpacesNamespaceRepoRefsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/compare/:compare',
    getApiModelsNamespaceRepoCompareCompareHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/compare/:compare',
    getApiDatasetsNamespaceRepoCompareCompareHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/compare/:compare',
    getApiSpacesNamespaceRepoCompareCompareHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/paths-info/:rev',
    postApiModelsNamespaceRepoPathsInfoRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/paths-info/:rev',
    postApiDatasetsNamespaceRepoPathsInfoRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/paths-info/:rev',
    postApiSpacesNamespaceRepoPathsInfoRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/preupload/:rev',
    postApiModelsNamespaceRepoPreuploadRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/preupload/:rev',
    postApiSpacesNamespaceRepoPreuploadRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/preupload/:rev',
    postApiDatasetsNamespaceRepoPreuploadRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/xet-write-token/:rev',
    getApiModelsNamespaceRepoXetWriteTokenRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-write-token/:rev',
    getApiSpacesNamespaceRepoXetWriteTokenRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-write-token/:rev',
    getApiDatasetsNamespaceRepoXetWriteTokenRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-write-token',
    getApiBucketsNamespaceRepoXetWriteTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/containers/:namespace/:repo/xet-write-token',
    getApiContainersNamespaceRepoXetWriteTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/xet-read-token/:rev',
    getApiModelsNamespaceRepoXetReadTokenRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-read-token/:rev',
    getApiSpacesNamespaceRepoXetReadTokenRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-read-token/:rev',
    getApiDatasetsNamespaceRepoXetReadTokenRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-read-token',
    getApiBucketsNamespaceRepoXetReadTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/containers/:namespace/:repo/xet-read-token',
    getApiContainersNamespaceRepoXetReadTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/commit/:rev',
    postApiModelsNamespaceRepoCommitRevHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/commit/:rev',
    postApiDatasetsNamespaceRepoCommitRevHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/commit/:rev',
    postApiSpacesNamespaceRepoCommitRevHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/tag/:rev',
    postApiModelsNamespaceRepoTagRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/models/:namespace/:repo/tag/:rev',
    deleteApiModelsNamespaceRepoTagRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/tag/:rev',
    postApiSpacesNamespaceRepoTagRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:namespace/:repo/tag/:rev',
    deleteApiSpacesNamespaceRepoTagRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/tag/:rev',
    postApiDatasetsNamespaceRepoTagRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/datasets/:namespace/:repo/tag/:rev',
    deleteApiDatasetsNamespaceRepoTagRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/branch/:rev',
    postApiModelsNamespaceRepoBranchRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/models/:namespace/:repo/branch/:rev',
    deleteApiModelsNamespaceRepoBranchRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/branch/:rev',
    postApiSpacesNamespaceRepoBranchRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:namespace/:repo/branch/:rev',
    deleteApiSpacesNamespaceRepoBranchRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/branch/:rev',
    postApiDatasetsNamespaceRepoBranchRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/datasets/:namespace/:repo/branch/:rev',
    deleteApiDatasetsNamespaceRepoBranchRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/resource-group',
    getApiModelsNamespaceRepoResourceGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/resource-group',
    postApiModelsNamespaceRepoResourceGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/resource-group',
    getApiSpacesNamespaceRepoResourceGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/resource-group',
    postApiSpacesNamespaceRepoResourceGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/resource-group',
    getApiDatasetsNamespaceRepoResourceGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/resource-group',
    postApiDatasetsNamespaceRepoResourceGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/buckets/:namespace/:repo/resource-group',
    getApiBucketsNamespaceRepoResourceGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/buckets/:namespace/:repo/resource-group',
    postApiBucketsNamespaceRepoResourceGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/containers/:namespace/:repo/resource-group',
    getApiContainersNamespaceRepoResourceGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/containers/:namespace/:repo/resource-group',
    postApiContainersNamespaceRepoResourceGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/super-squash/:rev',
    postApiModelsNamespaceRepoSuperSquashRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/super-squash/:rev',
    postApiDatasetsNamespaceRepoSuperSquashRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/super-squash/:rev',
    postApiSpacesNamespaceRepoSuperSquashRevHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/models/:namespace/:repo/settings',
    putApiModelsNamespaceRepoSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/spaces/:namespace/:repo/settings',
    putApiSpacesNamespaceRepoSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/datasets/:namespace/:repo/settings',
    putApiDatasetsNamespaceRepoSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    getApiRepoTypeNamespaceRepoSettingsTrustedPublishersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    postApiRepoTypeNamespaceRepoSettingsTrustedPublishersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers/:publisherId',
    deleteApiRepoTypeNamespaceRepoSettingsTrustedPublishersPublisherIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/models/:namespace/:repo/tree/:rev/:path',
    getApiModelsNamespaceRepoTreeRevPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/tree/:rev/:path',
    getApiSpacesNamespaceRepoTreeRevPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/tree/:rev/:path',
    getApiDatasetsNamespaceRepoTreeRevPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/notebook/:rev/:path',
    getApiModelsNamespaceRepoNotebookRevPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/notebook/:rev/:path',
    getApiDatasetsNamespaceRepoNotebookRevPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/notebook/:rev/:path',
    getApiSpacesNamespaceRepoNotebookRevPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/scan',
    getApiModelsNamespaceRepoScanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/scan',
    getApiDatasetsNamespaceRepoScanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/scan',
    getApiSpacesNamespaceRepoScanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/kernels/:namespace/:repo/scan',
    getApiKernelsNamespaceRepoScanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions',
    getApiRepoTypeNamespaceRepoDiscussionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions',
    postApiRepoTypeNamespaceRepoDiscussionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    getApiRepoTypeNamespaceRepoDiscussionsNumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    deleteApiRepoTypeNamespaceRepoDiscussionsNumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment',
    postApiRepoTypeNamespaceRepoDiscussionsNumCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/status',
    postApiRepoTypeNamespaceRepoDiscussionsNumStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/title',
    postApiRepoTypeNamespaceRepoDiscussionsNumTitleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/pin',
    postApiRepoTypeNamespaceRepoDiscussionsNumPinHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/merge',
    postApiRepoTypeNamespaceRepoDiscussionsNumMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num/ref',
    deleteApiRepoTypeNamespaceRepoDiscussionsNumRefHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num/storage',
    getApiRepoTypeNamespaceRepoDiscussionsNumStorageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/ignore',
    postApiRepoTypeNamespaceRepoDiscussionsNumIgnoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/edit',
    postApiRepoTypeNamespaceRepoDiscussionsNumCommentCommentIdEditHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/hide',
    postApiRepoTypeNamespaceRepoDiscussionsNumCommentCommentIdHideHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/reaction',
    postApiRepoTypeNamespaceRepoDiscussionsNumCommentCommentIdReactionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/kernels',
    getApiKernelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/kernels/:namespace/:repo',
    getApiKernelsNamespaceRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/kernels/:namespace/:repo/revision/:rev',
    getApiKernelsNamespaceRepoRevisionRevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/kernels/access-request/approve',
    postApiKernelsAccessRequestApproveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/leaderboard',
    getApiDatasetsNamespaceRepoLeaderboardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/jwt',
    getApiModelsNamespaceRepoJwtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/jwt',
    getApiSpacesNamespaceRepoJwtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/jwt',
    getApiDatasetsNamespaceRepoJwtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/agent-harnesses',
    getApiAgentHarnessesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models-tags-by-type',
    getApiModelsTagsByTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets-tags-by-type',
    getApiDatasetsTagsByTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/trending',
    getApiTrendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quicksearch',
    getApiQuicksearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/quicksearch',
    postApiQuicksearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/search/full-text',
    getApiSearchFullTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/hardware',
    getApiSpacesHardwareHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/templates',
    getApiSpacesTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/zero-gpu/quota',
    getApiSpacesZeroGpuQuotaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/secrets',
    getApiSpacesNamespaceRepoSecretsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/secrets',
    postApiSpacesNamespaceRepoSecretsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:namespace/:repo/secrets',
    deleteApiSpacesNamespaceRepoSecretsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/variables',
    getApiSpacesNamespaceRepoVariablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/variables',
    postApiSpacesNamespaceRepoVariablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:namespace/:repo/variables',
    deleteApiSpacesNamespaceRepoVariablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/duplicate',
    postApiRepoTypeNamespaceRepoDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:repoType/:namespace/:repo/duplicate/status',
    getApiRepoTypeNamespaceRepoDuplicateStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/repos/create',
    postApiReposCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/repos/move',
    postApiReposMoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    deleteApiRepoTypeNamespaceRepoSqlConsoleEmbedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    patchApiRepoTypeNamespaceRepoSqlConsoleEmbedIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id/hide',
    postApiRepoTypeNamespaceRepoSqlConsoleEmbedIdHideHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed',
    postApiRepoTypeNamespaceRepoSqlConsoleEmbedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/resolve-cache/spaces/:namespace/:repo/:rev/:path',
    getApiResolveCacheSpacesNamespaceRepoRevPathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/resolve-cache/datasets/:namespace/:repo/:rev/:path',
    getApiResolveCacheDatasetsNamespaceRepoRevPathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/resolve-cache/models/:namespace/:repo/:rev/:path',
    getApiResolveCacheModelsNamespaceRepoRevPathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/cancel',
    postApiModelsNamespaceRepoUserAccessRequestCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/cancel',
    postApiDatasetsNamespaceRepoUserAccessRequestCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/models/:namespace/:repo/user-access-request/:status',
    getApiModelsNamespaceRepoUserAccessRequestStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/datasets/:namespace/:repo/user-access-request/:status',
    getApiDatasetsNamespaceRepoUserAccessRequestStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/handle',
    postApiModelsNamespaceRepoUserAccessRequestHandleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/handle',
    postApiDatasetsNamespaceRepoUserAccessRequestHandleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/batch',
    postApiModelsNamespaceRepoUserAccessRequestBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/batch',
    postApiDatasetsNamespaceRepoUserAccessRequestBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/grant',
    postApiModelsNamespaceRepoUserAccessRequestGrantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/grant',
    postApiDatasetsNamespaceRepoUserAccessRequestGrantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/spaces/:namespace/:repo/volumes',
    putApiSpacesNamespaceRepoVolumesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:namespace/:repo/volumes',
    deleteApiSpacesNamespaceRepoVolumesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/hardware',
    postApiSpacesNamespaceRepoHardwareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/sleeptime',
    postApiSpacesNamespaceRepoSleeptimeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/logs/:logType',
    getApiSpacesNamespaceRepoLogsLogTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/events',
    getApiSpacesNamespaceRepoEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:namespace/:repo/metrics',
    getApiSpacesNamespaceRepoMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/dev-mode',
    postApiSpacesNamespaceRepoDevModeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:namespace/:repo/custom-domain',
    postApiSpacesNamespaceRepoCustomDomainHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/semantic-search',
    getApiSpacesSemanticSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/featured',
    getApiSpacesFeaturedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/daily_papers',
    getApiDailyPapersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/papers',
    getApiPapersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/papers/search',
    getApiPapersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/papers/index',
    postApiPapersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/papers/:paperId',
    getApiPapersPaperIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/papers/:paperId/comment',
    postApiPapersPaperIdCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reply',
    postApiPapersPaperIdCommentCommentIdReplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/edit',
    postApiPapersPaperIdCommentCommentIdEditHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/hide',
    postApiPapersPaperIdCommentCommentIdHideHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reaction',
    postApiPapersPaperIdCommentCommentIdReactionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/papers/:paperId/links',
    postApiPapersPaperIdLinksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/papers/:paperId/media',
    postApiPapersPaperIdMediaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/posts/:username/:postSlug',
    deleteApiPostsUsernamePostSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/posts/:username/:postSlug/comment',
    postApiPostsUsernamePostSlugCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reply',
    postApiPostsUsernamePostSlugCommentCommentIdReplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reaction',
    postApiPostsUsernamePostSlugCommentCommentIdReactionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/hide',
    postApiPostsUsernamePostSlugCommentCommentIdHideHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/edit',
    postApiPostsUsernamePostSlugCommentCommentIdEditHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/collections/:namespace/:slug-:id',
    getApiCollectionsNamespaceSlugIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/collections/:namespace/:slug-:id',
    deleteApiCollectionsNamespaceSlugIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/collections/:namespace/:slug-:id',
    patchApiCollectionsNamespaceSlugIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/collections/:namespace/:slug',
    getApiCollectionsNamespaceSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/collections/:namespace/:slug',
    deleteApiCollectionsNamespaceSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/collections/:namespace/:slug',
    patchApiCollectionsNamespaceSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items',
    postApiCollectionsNamespaceSlugIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/collections/:namespace/:slug/items',
    postApiCollectionsNamespaceSlugItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items/batch',
    postApiCollectionsNamespaceSlugIdItemsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/collections/:namespace/:slug/items/batch',
    postApiCollectionsNamespaceSlugItemsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    deleteApiCollectionsNamespaceSlugIdItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    patchApiCollectionsNamespaceSlugIdItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/collections/:namespace/:slug/items/:slug',
    deleteApiCollectionsNamespaceSlugItemsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/collections/:namespace/:slug/items/:slug',
    patchApiCollectionsNamespaceSlugItemsSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/collections',
    getApiCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/collections',
    postApiCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/collections/:namespace/:slug-:id/resource-group',
    getApiCollectionsNamespaceSlugIdResourceGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/collections/:namespace/:slug-:id/resource-group',
    postApiCollectionsNamespaceSlugIdResourceGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/collections/:namespace/:slug/resource-group',
    getApiCollectionsNamespaceSlugResourceGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/collections/:namespace/:slug/resource-group',
    postApiCollectionsNamespaceSlugResourceGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/buckets/:namespace/:repo',
    getApiBucketsNamespaceRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/buckets/:namespace/:repo',
    postApiBucketsNamespaceRepoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/buckets/:namespace/:repo',
    deleteApiBucketsNamespaceRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/containers/:namespace/:repo',
    getApiContainersNamespaceRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/containers/:namespace/:repo',
    postApiContainersNamespaceRepoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/containers/:namespace/:repo',
    deleteApiContainersNamespaceRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/buckets/:namespace/:repo/settings',
    putApiBucketsNamespaceRepoSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/containers/:namespace/:repo/settings',
    putApiContainersNamespaceRepoSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/containers/:namespace/:repo/tags/:tag',
    deleteApiContainersNamespaceRepoTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/buckets/:namespace',
    getApiBucketsNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/containers/:namespace',
    getApiContainersNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/buckets/:namespace/:repo/batch',
    postApiBucketsNamespaceRepoBatchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/containers/:namespace/:repo/batch',
    postApiContainersNamespaceRepoBatchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/buckets/:namespace/:repo/tree/:path',
    getApiBucketsNamespaceRepoTreePathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/containers/:namespace/:repo/tree/:path',
    getApiContainersNamespaceRepoTreePathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/buckets/:namespace/:repo/events',
    getApiBucketsNamespaceRepoEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/buckets/:namespace/:repo/paths-info',
    postApiBucketsNamespaceRepoPathsInfoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/containers/:namespace/:repo/paths-info',
    postApiContainersNamespaceRepoPathsInfoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/hardware',
    getApiJobsHardwareHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:namespace',
    getApiJobsNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/:namespace',
    postApiJobsNamespaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:namespace/count',
    getApiJobsNamespaceCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:namespace/:jobId',
    getApiJobsNamespaceJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:namespace/:jobId/logs',
    getApiJobsNamespaceJobIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:namespace/:jobId/metrics',
    getApiJobsNamespaceJobIdMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:namespace/:jobId/events',
    getApiJobsNamespaceJobIdEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/:namespace/:jobId/cancel',
    postApiJobsNamespaceJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/:namespace/:jobId/duplicate',
    postApiJobsNamespaceJobIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/jobs/:namespace/:jobId/labels',
    putApiJobsNamespaceJobIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/jobs/:namespace/:jobId/expose',
    putApiJobsNamespaceJobIdExposeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/scheduled-jobs/:namespace',
    getApiScheduledJobsNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/scheduled-jobs/:namespace',
    postApiScheduledJobsNamespaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/scheduled-jobs/:namespace/:jobId',
    getApiScheduledJobsNamespaceJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/scheduled-jobs/:namespace/:jobId',
    deleteApiScheduledJobsNamespaceJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/suspend',
    postApiScheduledJobsNamespaceJobIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/resume',
    postApiScheduledJobsNamespaceJobIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/run',
    postApiScheduledJobsNamespaceJobIdRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/schedule',
    postApiScheduledJobsNamespaceJobIdScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/scheduled-jobs/:namespace/:jobId/labels',
    putApiScheduledJobsNamespaceJobIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/partners/:provider/models',
    postApiPartnersProviderModelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/partners/:provider/models/:mappingId/status',
    putApiPartnersProviderModelsMappingIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
