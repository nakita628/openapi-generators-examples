import { Hono } from 'hono'
import {
  getApiV3AccountsIndexHandler,
  getApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler,
  postApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler,
  getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler,
  deleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler,
  patchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler,
  postApiV3AccountsAccountIdAssignGroupsIndexHandler,
  getApiV3AccountsAccountIdAuditLogsIndexHandler,
  getApiV3AccountsAccountIdAuditLogsDownloadIndexHandler,
  getApiV3AccountsAccountIdAuditLogsExportIndexHandler,
  postApiV3AccountsAccountIdAuditLogsExportIndexHandler,
  getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexHandler,
  getApiV3AccountsAccountIdConnectionsIndexHandler,
  postApiV3AccountsAccountIdConnectionsIndexHandler,
  getApiV3AccountsAccountIdConnectionsIdIndexHandler,
  deleteApiV3AccountsAccountIdConnectionsIdIndexHandler,
  patchApiV3AccountsAccountIdConnectionsIdIndexHandler,
  deleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexHandler,
  getApiV3AccountsAccountIdFavoriteAssetsIndexHandler,
  getApiV3AccountsAccountIdGithubApplicationsIndexHandler,
  postApiV3AccountsAccountIdGithubApplicationsIndexHandler,
  getApiV3AccountsAccountIdGithubApplicationsIdIndexHandler,
  deleteApiV3AccountsAccountIdGithubApplicationsIdIndexHandler,
  patchApiV3AccountsAccountIdGithubApplicationsIdIndexHandler,
  postApiV3AccountsAccountIdGroupPermissionsGroupIdIndexHandler,
  getApiV3AccountsAccountIdGroupsIndexHandler,
  postApiV3AccountsAccountIdGroupsIndexHandler,
  getApiV3AccountsAccountIdGroupsIdIndexHandler,
  postApiV3AccountsAccountIdGroupsIdIndexHandler,
  postApiV3AccountsAccountIdInvitesIndexHandler,
  getApiV3AccountsAccountIdIpRestrictionsIndexHandler,
  postApiV3AccountsAccountIdIpRestrictionsIndexHandler,
  postApiV3AccountsAccountIdIpRestrictionsSetIndexHandler,
  getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexHandler,
  getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdHandler,
  getApiV3AccountsAccountIdIpRestrictionsIdHandler,
  putApiV3AccountsAccountIdIpRestrictionsIdHandler,
  deleteApiV3AccountsAccountIdIpRestrictionsIdHandler,
  getApiV3AccountsAccountIdJobsTimezonesIndexHandler,
  getApiV3AccountsAccountIdLicenseMapsIndexHandler,
  postApiV3AccountsAccountIdLicenseMapsIndexHandler,
  getApiV3AccountsAccountIdLicenseMapsIdIndexHandler,
  postApiV3AccountsAccountIdLicenseMapsIdIndexHandler,
  deleteApiV3AccountsAccountIdLicenseMapsIdIndexHandler,
  getApiV3AccountsAccountIdMantleMigrationStatusIndexHandler,
  postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexHandler,
  postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexHandler,
  getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexHandler,
  getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexHandler,
  getApiV3AccountsAccountIdMigrationInventorySummaryIndexHandler,
  getApiV3AccountsAccountIdOauthConfigurationsIndexHandler,
  postApiV3AccountsAccountIdOauthConfigurationsIndexHandler,
  getApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler,
  postApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler,
  deleteApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler,
  getApiV3AccountsAccountIdPrivateEndpointsIndexHandler,
  postApiV3AccountsAccountIdPrivateEndpointsIndexHandler,
  getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler,
  deleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler,
  patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler,
  getApiV3AccountsAccountIdProjectsIndexHandler,
  postApiV3AccountsAccountIdProjectsIndexHandler,
  getApiV3AccountsAccountIdProjectsIdIndexHandler,
  postApiV3AccountsAccountIdProjectsIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler,
  patchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler,
  putApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler,
  patchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler,
  patchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsHandler,
  postApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler,
  patchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler,
  getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler,
  postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler,
  deleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler,
  getApiV3AccountsAccountIdScimConfigIndexHandler,
  postApiV3AccountsAccountIdScimConfigIndexHandler,
  getApiV3AccountsAccountIdScimConfigTokensIndexHandler,
  postApiV3AccountsAccountIdScimConfigTokensIndexHandler,
  getApiV3AccountsAccountIdScimConfigTokensIdIndexHandler,
  deleteApiV3AccountsAccountIdScimConfigTokensIdIndexHandler,
  getApiV3AccountsAccountIdScimV2GroupsHandler,
  postApiV3AccountsAccountIdScimV2GroupsHandler,
  getApiV3AccountsAccountIdScimV2GroupsGroupIdHandler,
  putApiV3AccountsAccountIdScimV2GroupsGroupIdHandler,
  deleteApiV3AccountsAccountIdScimV2GroupsGroupIdHandler,
  patchApiV3AccountsAccountIdScimV2GroupsGroupIdHandler,
  getApiV3AccountsAccountIdScimV2ResourceTypesHandler,
  getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeHandler,
  getApiV3AccountsAccountIdScimV2SchemasHandler,
  getApiV3AccountsAccountIdScimV2SchemasSchemaUriHandler,
  getApiV3AccountsAccountIdScimV2ServiceProviderConfigHandler,
  getApiV3AccountsAccountIdScimV2UsersHandler,
  postApiV3AccountsAccountIdScimV2UsersHandler,
  getApiV3AccountsAccountIdScimV2UsersUserIdHandler,
  putApiV3AccountsAccountIdScimV2UsersUserIdHandler,
  deleteApiV3AccountsAccountIdScimV2UsersUserIdHandler,
  patchApiV3AccountsAccountIdScimV2UsersUserIdHandler,
  getApiV3AccountsAccountIdSemanticLayerCredentialsIndexHandler,
  getApiV3AccountsAccountIdServiceTokensIndexHandler,
  postApiV3AccountsAccountIdServiceTokensIndexHandler,
  getApiV3AccountsAccountIdServiceTokensIdIndexHandler,
  putApiV3AccountsAccountIdServiceTokensIdIndexHandler,
  deleteApiV3AccountsAccountIdServiceTokensIdIndexHandler,
  getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexHandler,
  getApiV3AccountsAccountIdUsersIndexHandler,
  getApiV3AccountsAccountIdUsersIdIndexHandler,
  getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler,
  postApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler,
  getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler,
  postApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler,
  deleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler,
  getApiV3AccountsAccountIdWebhooksEventEventIdHandler,
  getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsHandler,
  getApiV3AccountsAccountIdWebhooksReceiptReceiptIdHandler,
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler,
  putApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler,
  deleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler,
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptHandler,
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsHandler,
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestHandler,
  getApiV3AccountsAccountIdWebhooksSubscriptionsHandler,
  postApiV3AccountsAccountIdWebhooksSubscriptionsHandler,
  getApiV3AdapterSchemaIndexHandler,
  getApiV3UsersUserIdCredentialsIndexHandler,
  postApiV3UsersUserIdCredentialsIndexHandler,
  getApiV3UsersUserIdCredentialsIdIndexHandler,
  postApiV3UsersUserIdCredentialsIdIndexHandler,
  deleteApiV3UsersUserIdCredentialsIdIndexHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v3/accounts/',
    getApiV3AccountsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/analytics-credentials/',
    getApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/analytics-credentials/',
    postApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    deleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    patchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/assign-groups/',
    postApiV3AccountsAccountIdAssignGroupsIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/',
    getApiV3AccountsAccountIdAuditLogsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/download/',
    getApiV3AccountsAccountIdAuditLogsDownloadIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/',
    getApiV3AccountsAccountIdAuditLogsExportIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/audit-logs/export/',
    postApiV3AccountsAccountIdAuditLogsExportIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/:job_identifier/download/',
    getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/connections/',
    getApiV3AccountsAccountIdConnectionsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/connections/',
    postApiV3AccountsAccountIdConnectionsIndexHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/connections/:id/',
    getApiV3AccountsAccountIdConnectionsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/connections/:id/',
    deleteApiV3AccountsAccountIdConnectionsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v3/accounts/:account_id/connections/:id/',
    patchApiV3AccountsAccountIdConnectionsIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/environments/:environment_id/sao-cache/',
    deleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/favorite-assets/',
    getApiV3AccountsAccountIdFavoriteAssetsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/github-applications/',
    getApiV3AccountsAccountIdGithubApplicationsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/github-applications/',
    postApiV3AccountsAccountIdGithubApplicationsIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    getApiV3AccountsAccountIdGithubApplicationsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    deleteApiV3AccountsAccountIdGithubApplicationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    patchApiV3AccountsAccountIdGithubApplicationsIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/group-permissions/:group_id/',
    postApiV3AccountsAccountIdGroupPermissionsGroupIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/groups/',
    getApiV3AccountsAccountIdGroupsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/groups/',
    postApiV3AccountsAccountIdGroupsIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/groups/:id/',
    getApiV3AccountsAccountIdGroupsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/groups/:id/',
    postApiV3AccountsAccountIdGroupsIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/invites/',
    postApiV3AccountsAccountIdInvitesIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions/',
    getApiV3AccountsAccountIdIpRestrictionsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/ip-restrictions/',
    postApiV3AccountsAccountIdIpRestrictionsIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/ip-restrictions-set/',
    postApiV3AccountsAccountIdIpRestrictionsSetIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/',
    getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/:rule_id',
    getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    getApiV3AccountsAccountIdIpRestrictionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    putApiV3AccountsAccountIdIpRestrictionsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    deleteApiV3AccountsAccountIdIpRestrictionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/jobs/timezones/',
    getApiV3AccountsAccountIdJobsTimezonesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/license-maps/',
    getApiV3AccountsAccountIdLicenseMapsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/license-maps/',
    postApiV3AccountsAccountIdLicenseMapsIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    getApiV3AccountsAccountIdLicenseMapsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    postApiV3AccountsAccountIdLicenseMapsIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    deleteApiV3AccountsAccountIdLicenseMapsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/mantle-migration/status/',
    getApiV3AccountsAccountIdMantleMigrationStatusIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/disable/',
    postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/enable/',
    postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/environments/',
    getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/environments/:environment_id/job-groups/',
    getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/summary/',
    getApiV3AccountsAccountIdMigrationInventorySummaryIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/oauth-configurations/',
    getApiV3AccountsAccountIdOauthConfigurationsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/oauth-configurations/',
    postApiV3AccountsAccountIdOauthConfigurationsIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    getApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    postApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    deleteApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/private-endpoints/',
    getApiV3AccountsAccountIdPrivateEndpointsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/private-endpoints/',
    postApiV3AccountsAccountIdPrivateEndpointsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    deleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/',
    getApiV3AccountsAccountIdProjectsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/',
    postApiV3AccountsAccountIdProjectsIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:id/',
    getApiV3AccountsAccountIdProjectsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:id/',
    postApiV3AccountsAccountIdProjectsIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:id/',
    deleteApiV3AccountsAccountIdProjectsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/',
    postApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    postApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/',
    getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/',
    postApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    postApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/',
    getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/',
    postApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    postApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    patchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/',
    postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id/',
    postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    putApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/environment/',
    getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/job/',
    getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/user/',
    getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/',
    getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/',
    postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/',
    postApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    patchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/',
    getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/',
    postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    patchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/',
    getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/:collection_id/',
    getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/selections',
    postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/',
    postApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/:repository_id/download/',
    getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/',
    getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/',
    postApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    patchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/',
    getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/',
    postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    deleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/',
    getApiV3AccountsAccountIdScimConfigIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/scim-config/',
    postApiV3AccountsAccountIdScimConfigIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/tokens/',
    getApiV3AccountsAccountIdScimConfigTokensIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/scim-config/tokens/',
    postApiV3AccountsAccountIdScimConfigTokensIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/',
    getApiV3AccountsAccountIdScimConfigTokensIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/',
    deleteApiV3AccountsAccountIdScimConfigTokensIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Groups',
    getApiV3AccountsAccountIdScimV2GroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/scim/v2/Groups',
    postApiV3AccountsAccountIdScimV2GroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    getApiV3AccountsAccountIdScimV2GroupsGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    putApiV3AccountsAccountIdScimV2GroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    deleteApiV3AccountsAccountIdScimV2GroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    patchApiV3AccountsAccountIdScimV2GroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes',
    getApiV3AccountsAccountIdScimV2ResourceTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes/:resource_type',
    getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Schemas',
    getApiV3AccountsAccountIdScimV2SchemasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Schemas/:schema_uri',
    getApiV3AccountsAccountIdScimV2SchemasSchemaUriHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ServiceProviderConfig',
    getApiV3AccountsAccountIdScimV2ServiceProviderConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Users',
    getApiV3AccountsAccountIdScimV2UsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/scim/v2/Users',
    postApiV3AccountsAccountIdScimV2UsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    getApiV3AccountsAccountIdScimV2UsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    putApiV3AccountsAccountIdScimV2UsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    deleteApiV3AccountsAccountIdScimV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    patchApiV3AccountsAccountIdScimV2UsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/semantic-layer-credentials/',
    getApiV3AccountsAccountIdSemanticLayerCredentialsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/',
    getApiV3AccountsAccountIdServiceTokensIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/service-tokens/',
    postApiV3AccountsAccountIdServiceTokensIndexHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    getApiV3AccountsAccountIdServiceTokensIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    putApiV3AccountsAccountIdServiceTokensIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    deleteApiV3AccountsAccountIdServiceTokensIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/:service_token_id/permissions/',
    getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/users/',
    getApiV3AccountsAccountIdUsersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/users/:id/',
    getApiV3AccountsAccountIdUsersIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/',
    getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/',
    postApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    postApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    deleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/event/:event_id',
    getApiV3AccountsAccountIdWebhooksEventEventIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/event/:event_id/receipts',
    getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/receipt/:receipt_id',
    getApiV3AccountsAccountIdWebhooksReceiptReceiptIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    putApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    deleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/event/:event_id/receipt',
    getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/events',
    getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/test',
    getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscriptions',
    getApiV3AccountsAccountIdWebhooksSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/accounts/:account_id/webhooks/subscriptions',
    postApiV3AccountsAccountIdWebhooksSubscriptionsHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v3/adapter-schema/',
    getApiV3AdapterSchemaIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/users/:user_id/credentials/',
    getApiV3UsersUserIdCredentialsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/users/:user_id/credentials/',
    postApiV3UsersUserIdCredentialsIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/users/:user_id/credentials/:id/',
    getApiV3UsersUserIdCredentialsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/users/:user_id/credentials/:id/',
    postApiV3UsersUserIdCredentialsIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/users/:user_id/credentials/:id/',
    deleteApiV3UsersUserIdCredentialsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
