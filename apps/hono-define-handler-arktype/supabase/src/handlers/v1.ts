import { Hono } from 'hono'
import {
  getV1BranchesBranchIdOrRefHandler,
  deleteV1BranchesBranchIdOrRefHandler,
  patchV1BranchesBranchIdOrRefHandler,
  postV1BranchesBranchIdOrRefPushHandler,
  postV1BranchesBranchIdOrRefMergeHandler,
  postV1BranchesBranchIdOrRefResetHandler,
  postV1BranchesBranchIdOrRefRestoreHandler,
  getV1BranchesBranchIdOrRefDiffHandler,
  getV1ProjectsHandler,
  postV1ProjectsHandler,
  getV1ProjectsAvailableRegionsHandler,
  getV1OrganizationsHandler,
  postV1OrganizationsHandler,
  getV1OauthAuthorizeHandler,
  postV1OauthTokenHandler,
  postV1OauthRevokeHandler,
  getV1OauthAuthorizeProjectClaimHandler,
  getV1SnippetsHandler,
  getV1SnippetsIdHandler,
  getV1ProfileHandler,
  getV1ProjectsRefActionsHandler,
  headV1ProjectsRefActionsHandler,
  getV1ProjectsRefActionsRunIdHandler,
  patchV1ProjectsRefActionsRunIdStatusHandler,
  getV1ProjectsRefActionsRunIdLogsHandler,
  getV1ProjectsRefApiKeysHandler,
  postV1ProjectsRefApiKeysHandler,
  getV1ProjectsRefApiKeysLegacyHandler,
  putV1ProjectsRefApiKeysLegacyHandler,
  getV1ProjectsRefApiKeysIdHandler,
  deleteV1ProjectsRefApiKeysIdHandler,
  patchV1ProjectsRefApiKeysIdHandler,
  getV1ProjectsRefBranchesHandler,
  postV1ProjectsRefBranchesHandler,
  deleteV1ProjectsRefBranchesHandler,
  getV1ProjectsRefBranchesNameHandler,
  getV1ProjectsRefCustomHostnameHandler,
  deleteV1ProjectsRefCustomHostnameHandler,
  postV1ProjectsRefCustomHostnameInitializeHandler,
  postV1ProjectsRefCustomHostnameReverifyHandler,
  postV1ProjectsRefCustomHostnameActivateHandler,
  getV1ProjectsRefJitAccessHandler,
  putV1ProjectsRefJitAccessHandler,
  postV1ProjectsRefNetworkBansRetrieveHandler,
  postV1ProjectsRefNetworkBansRetrieveEnrichedHandler,
  deleteV1ProjectsRefNetworkBansHandler,
  getV1ProjectsRefNetworkRestrictionsHandler,
  patchV1ProjectsRefNetworkRestrictionsHandler,
  postV1ProjectsRefNetworkRestrictionsApplyHandler,
  postV1ProjectsRefNetworkRestrictionsReviewHandler,
  getV1ProjectsRefPgsodiumHandler,
  putV1ProjectsRefPgsodiumHandler,
  getV1ProjectsRefPostgrestHandler,
  patchV1ProjectsRefPostgrestHandler,
  getV1ProjectsRefHandler,
  deleteV1ProjectsRefHandler,
  patchV1ProjectsRefHandler,
  getV1ProjectsRefSecretsHandler,
  postV1ProjectsRefSecretsHandler,
  deleteV1ProjectsRefSecretsHandler,
  getV1ProjectsRefSslEnforcementHandler,
  putV1ProjectsRefSslEnforcementHandler,
  getV1ProjectsRefTypesTypescriptHandler,
  getV1ProjectsRefVanitySubdomainHandler,
  deleteV1ProjectsRefVanitySubdomainHandler,
  postV1ProjectsRefVanitySubdomainCheckAvailabilityHandler,
  postV1ProjectsRefVanitySubdomainActivateHandler,
  postV1ProjectsRefUpgradeHandler,
  getV1ProjectsRefUpgradeEligibilityHandler,
  getV1ProjectsRefUpgradeStatusHandler,
  getV1ProjectsRefReadonlyHandler,
  postV1ProjectsRefReadonlyTemporaryDisableHandler,
  postV1ProjectsRefReadReplicasSetupHandler,
  postV1ProjectsRefReadReplicasRemoveHandler,
  getV1ProjectsRefHealthHandler,
  getV1ProjectsRefConfigAuthSigningKeysLegacyHandler,
  postV1ProjectsRefConfigAuthSigningKeysLegacyHandler,
  getV1ProjectsRefConfigAuthSigningKeysHandler,
  postV1ProjectsRefConfigAuthSigningKeysHandler,
  getV1ProjectsRefConfigAuthSigningKeysIdHandler,
  deleteV1ProjectsRefConfigAuthSigningKeysIdHandler,
  patchV1ProjectsRefConfigAuthSigningKeysIdHandler,
  getV1ProjectsRefConfigAuthHandler,
  patchV1ProjectsRefConfigAuthHandler,
  getV1ProjectsRefConfigAuthThirdPartyAuthHandler,
  postV1ProjectsRefConfigAuthThirdPartyAuthHandler,
  getV1ProjectsRefConfigAuthThirdPartyAuthTpaIdHandler,
  deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaIdHandler,
  postV1ProjectsRefPauseHandler,
  postV1ProjectsRefRestartHandler,
  getV1ProjectsRefRestoreHandler,
  postV1ProjectsRefRestoreHandler,
  postV1ProjectsRefRestoreCancelHandler,
  getV1ProjectsRefBillingAddonsHandler,
  patchV1ProjectsRefBillingAddonsHandler,
  deleteV1ProjectsRefBillingAddonsAddonVariantHandler,
  getV1ProjectsRefClaimTokenHandler,
  postV1ProjectsRefClaimTokenHandler,
  deleteV1ProjectsRefClaimTokenHandler,
  getV1ProjectsRefAdvisorsPerformanceHandler,
  getV1ProjectsRefAdvisorsSecurityHandler,
  getV1ProjectsRefAnalyticsEndpointsLogsAllHandler,
  getV1ProjectsRefAnalyticsEndpointsLogsHandler,
  postV1ProjectsRefAnalyticsEndpointsLogsHandler,
  getV1ProjectsRefAnalyticsEndpointsUsageApiCountsHandler,
  getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCountHandler,
  getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStatsHandler,
  getV1ProjectsRefAnalyticsEndpointsMetricsHandler,
  postV1ProjectsRefCliLoginRoleHandler,
  deleteV1ProjectsRefCliLoginRoleHandler,
  getV1ProjectsRefDatabaseMigrationsHandler,
  putV1ProjectsRefDatabaseMigrationsHandler,
  postV1ProjectsRefDatabaseMigrationsHandler,
  deleteV1ProjectsRefDatabaseMigrationsHandler,
  getV1ProjectsRefDatabaseMigrationsVersionHandler,
  patchV1ProjectsRefDatabaseMigrationsVersionHandler,
  postV1ProjectsRefDatabaseQueryHandler,
  postV1ProjectsRefDatabaseQueryReadOnlyHandler,
  postV1ProjectsRefDatabaseWebhooksEnableHandler,
  getV1ProjectsRefDatabaseContextHandler,
  patchV1ProjectsRefDatabasePasswordHandler,
  getV1ProjectsRefDatabaseJitHandler,
  putV1ProjectsRefDatabaseJitHandler,
  postV1ProjectsRefDatabaseJitHandler,
  getV1ProjectsRefDatabaseJitListHandler,
  postV1ProjectsRefDatabaseJitInviteHandler,
  postV1ProjectsRefDatabaseJitInviteAcceptHandler,
  deleteV1ProjectsRefDatabaseJitInviteInviteIdHandler,
  deleteV1ProjectsRefDatabaseJitUserIdHandler,
  getV1ProjectsRefDatabaseOpenapiHandler,
  getV1ProjectsRefFunctionsHandler,
  putV1ProjectsRefFunctionsHandler,
  postV1ProjectsRefFunctionsHandler,
  deleteV1ProjectsRefFunctionsHandler,
  postV1ProjectsRefFunctionsDeployHandler,
  getV1ProjectsRefFunctionsFunctionSlugHandler,
  deleteV1ProjectsRefFunctionsFunctionSlugHandler,
  patchV1ProjectsRefFunctionsFunctionSlugHandler,
  getV1ProjectsRefFunctionsFunctionSlugBodyHandler,
  getV1ProjectsRefStorageBucketsHandler,
  getV1ProjectsRefConfigDiskHandler,
  postV1ProjectsRefConfigDiskHandler,
  getV1ProjectsRefConfigDiskUtilHandler,
  getV1ProjectsRefConfigDiskAutoscaleHandler,
  getV1ProjectsRefConfigStorageHandler,
  patchV1ProjectsRefConfigStorageHandler,
  getV1ProjectsRefConfigDatabasePgbouncerHandler,
  getV1ProjectsRefConfigDatabasePoolerHandler,
  patchV1ProjectsRefConfigDatabasePoolerHandler,
  getV1ProjectsRefConfigDatabasePostgresHandler,
  putV1ProjectsRefConfigDatabasePostgresHandler,
  patchV1ProjectsRefConfigDatabasePostgresHandler,
  getV1ProjectsRefConfigRealtimeHandler,
  patchV1ProjectsRefConfigRealtimeHandler,
  postV1ProjectsRefConfigRealtimeShutdownHandler,
  getV1ProjectsRefConfigAuthSsoProvidersHandler,
  postV1ProjectsRefConfigAuthSsoProvidersHandler,
  getV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler,
  putV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler,
  deleteV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler,
  getV1ProjectsRefDatabaseBackupsHandler,
  postV1ProjectsRefDatabaseBackupsRestorePitrHandler,
  getV1ProjectsRefDatabaseBackupsRestorePointHandler,
  postV1ProjectsRefDatabaseBackupsRestorePointHandler,
  postV1ProjectsRefDatabaseBackupsRestoreHandler,
  getV1ProjectsRefDatabaseBackupsScheduleHandler,
  patchV1ProjectsRefDatabaseBackupsScheduleHandler,
  postV1ProjectsRefDatabaseBackupsUndoHandler,
  getV1OrganizationsSlugEntitlementsHandler,
  getV1OrganizationsSlugMembersHandler,
  getV1OrganizationsSlugHandler,
  getV1OrganizationsSlugProjectClaimTokenHandler,
  postV1OrganizationsSlugProjectClaimTokenHandler,
  getV1OrganizationsSlugProjectsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/branches/:branch_id_or_ref',
    getV1BranchesBranchIdOrRefHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/branches/:branch_id_or_ref',
    deleteV1BranchesBranchIdOrRefHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/branches/:branch_id_or_ref',
    patchV1BranchesBranchIdOrRefHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/branches/:branch_id_or_ref/push',
    postV1BranchesBranchIdOrRefPushHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/branches/:branch_id_or_ref/merge',
    postV1BranchesBranchIdOrRefMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/branches/:branch_id_or_ref/reset',
    postV1BranchesBranchIdOrRefResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/branches/:branch_id_or_ref/restore',
    postV1BranchesBranchIdOrRefRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/branches/:branch_id_or_ref/diff',
    getV1BranchesBranchIdOrRefDiffHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects',
    getV1ProjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects',
    postV1ProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/available-regions',
    getV1ProjectsAvailableRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations',
    getV1OrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations',
    postV1OrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/oauth/authorize',
    getV1OauthAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/oauth/token',
    postV1OauthTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/oauth/revoke',
    postV1OauthRevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/oauth/authorize/project-claim',
    getV1OauthAuthorizeProjectClaimHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/snippets',
    getV1SnippetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/snippets/:id',
    getV1SnippetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/profile',
    getV1ProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/actions',
    getV1ProjectsRefActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/v1/projects/:ref/actions',
    headV1ProjectsRefActionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/actions/:run_id',
    getV1ProjectsRefActionsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/actions/:run_id/status',
    patchV1ProjectsRefActionsRunIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/actions/:run_id/logs',
    getV1ProjectsRefActionsRunIdLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/api-keys',
    getV1ProjectsRefApiKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/api-keys',
    postV1ProjectsRefApiKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/api-keys/legacy',
    getV1ProjectsRefApiKeysLegacyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/api-keys/legacy',
    putV1ProjectsRefApiKeysLegacyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/api-keys/:id',
    getV1ProjectsRefApiKeysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/api-keys/:id',
    deleteV1ProjectsRefApiKeysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/api-keys/:id',
    patchV1ProjectsRefApiKeysIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/branches',
    getV1ProjectsRefBranchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/branches',
    postV1ProjectsRefBranchesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/branches',
    deleteV1ProjectsRefBranchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/branches/:name',
    getV1ProjectsRefBranchesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/custom-hostname',
    getV1ProjectsRefCustomHostnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/custom-hostname',
    deleteV1ProjectsRefCustomHostnameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/custom-hostname/initialize',
    postV1ProjectsRefCustomHostnameInitializeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/custom-hostname/reverify',
    postV1ProjectsRefCustomHostnameReverifyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/custom-hostname/activate',
    postV1ProjectsRefCustomHostnameActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/jit-access',
    getV1ProjectsRefJitAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/jit-access',
    putV1ProjectsRefJitAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve',
    postV1ProjectsRefNetworkBansRetrieveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve/enriched',
    postV1ProjectsRefNetworkBansRetrieveEnrichedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/network-bans',
    deleteV1ProjectsRefNetworkBansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/network-restrictions',
    getV1ProjectsRefNetworkRestrictionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/network-restrictions',
    patchV1ProjectsRefNetworkRestrictionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/network-restrictions/apply',
    postV1ProjectsRefNetworkRestrictionsApplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/network-restrictions/review',
    postV1ProjectsRefNetworkRestrictionsReviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/pgsodium',
    getV1ProjectsRefPgsodiumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/pgsodium',
    putV1ProjectsRefPgsodiumHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/postgrest',
    getV1ProjectsRefPostgrestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/postgrest',
    patchV1ProjectsRefPostgrestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref',
    getV1ProjectsRefHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref',
    deleteV1ProjectsRefHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref',
    patchV1ProjectsRefHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/secrets',
    getV1ProjectsRefSecretsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/secrets',
    postV1ProjectsRefSecretsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/secrets',
    deleteV1ProjectsRefSecretsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/ssl-enforcement',
    getV1ProjectsRefSslEnforcementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/ssl-enforcement',
    putV1ProjectsRefSslEnforcementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/types/typescript',
    getV1ProjectsRefTypesTypescriptHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/vanity-subdomain',
    getV1ProjectsRefVanitySubdomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/vanity-subdomain',
    deleteV1ProjectsRefVanitySubdomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/check-availability',
    postV1ProjectsRefVanitySubdomainCheckAvailabilityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/activate',
    postV1ProjectsRefVanitySubdomainActivateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/upgrade',
    postV1ProjectsRefUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/upgrade/eligibility',
    getV1ProjectsRefUpgradeEligibilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/upgrade/status',
    getV1ProjectsRefUpgradeStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/readonly',
    getV1ProjectsRefReadonlyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/readonly/temporary-disable',
    postV1ProjectsRefReadonlyTemporaryDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/read-replicas/setup',
    postV1ProjectsRefReadReplicasSetupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/read-replicas/remove',
    postV1ProjectsRefReadReplicasRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/health',
    getV1ProjectsRefHealthHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    getV1ProjectsRefConfigAuthSigningKeysLegacyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    postV1ProjectsRefConfigAuthSigningKeysLegacyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys',
    getV1ProjectsRefConfigAuthSigningKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys',
    postV1ProjectsRefConfigAuthSigningKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    getV1ProjectsRefConfigAuthSigningKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    deleteV1ProjectsRefConfigAuthSigningKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    patchV1ProjectsRefConfigAuthSigningKeysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/auth',
    getV1ProjectsRefConfigAuthHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/config/auth',
    patchV1ProjectsRefConfigAuthHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth',
    getV1ProjectsRefConfigAuthThirdPartyAuthHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/config/auth/third-party-auth',
    postV1ProjectsRefConfigAuthThirdPartyAuthHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    getV1ProjectsRefConfigAuthThirdPartyAuthTpaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/pause',
    postV1ProjectsRefPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/restart',
    postV1ProjectsRefRestartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/restore',
    getV1ProjectsRefRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/restore',
    postV1ProjectsRefRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/restore/cancel',
    postV1ProjectsRefRestoreCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/billing/addons',
    getV1ProjectsRefBillingAddonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/billing/addons',
    patchV1ProjectsRefBillingAddonsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/billing/addons/:addon_variant',
    deleteV1ProjectsRefBillingAddonsAddonVariantHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/claim-token',
    getV1ProjectsRefClaimTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/claim-token',
    postV1ProjectsRefClaimTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/claim-token',
    deleteV1ProjectsRefClaimTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/advisors/performance',
    getV1ProjectsRefAdvisorsPerformanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/advisors/security',
    getV1ProjectsRefAdvisorsSecurityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs.all',
    getV1ProjectsRefAnalyticsEndpointsLogsAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs',
    getV1ProjectsRefAnalyticsEndpointsLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/analytics/endpoints/logs',
    postV1ProjectsRefAnalyticsEndpointsLogsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-counts',
    getV1ProjectsRefAnalyticsEndpointsUsageApiCountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-requests-count',
    getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/functions.combined-stats',
    getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStatsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/metrics',
    getV1ProjectsRefAnalyticsEndpointsMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/cli/login-role',
    postV1ProjectsRefCliLoginRoleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/cli/login-role',
    deleteV1ProjectsRefCliLoginRoleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/migrations',
    getV1ProjectsRefDatabaseMigrationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/database/migrations',
    putV1ProjectsRefDatabaseMigrationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/migrations',
    postV1ProjectsRefDatabaseMigrationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/database/migrations',
    deleteV1ProjectsRefDatabaseMigrationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/migrations/:version',
    getV1ProjectsRefDatabaseMigrationsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/database/migrations/:version',
    patchV1ProjectsRefDatabaseMigrationsVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/query',
    postV1ProjectsRefDatabaseQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/query/read-only',
    postV1ProjectsRefDatabaseQueryReadOnlyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/webhooks/enable',
    postV1ProjectsRefDatabaseWebhooksEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/context',
    getV1ProjectsRefDatabaseContextHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/database/password',
    patchV1ProjectsRefDatabasePasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/jit',
    getV1ProjectsRefDatabaseJitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/database/jit',
    putV1ProjectsRefDatabaseJitHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/jit',
    postV1ProjectsRefDatabaseJitHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/jit/list',
    getV1ProjectsRefDatabaseJitListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/jit/invite',
    postV1ProjectsRefDatabaseJitInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/jit/invite/accept',
    postV1ProjectsRefDatabaseJitInviteAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/database/jit/invite/:invite_id',
    deleteV1ProjectsRefDatabaseJitInviteInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/database/jit/:user_id',
    deleteV1ProjectsRefDatabaseJitUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/openapi',
    getV1ProjectsRefDatabaseOpenapiHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/functions',
    getV1ProjectsRefFunctionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/functions',
    putV1ProjectsRefFunctionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/functions',
    postV1ProjectsRefFunctionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/functions',
    deleteV1ProjectsRefFunctionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/functions/deploy',
    postV1ProjectsRefFunctionsDeployHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug',
    getV1ProjectsRefFunctionsFunctionSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/functions/:function_slug',
    deleteV1ProjectsRefFunctionsFunctionSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/functions/:function_slug',
    patchV1ProjectsRefFunctionsFunctionSlugHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug/body',
    getV1ProjectsRefFunctionsFunctionSlugBodyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/storage/buckets',
    getV1ProjectsRefStorageBucketsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/disk',
    getV1ProjectsRefConfigDiskHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/config/disk',
    postV1ProjectsRefConfigDiskHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/disk/util',
    getV1ProjectsRefConfigDiskUtilHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/disk/autoscale',
    getV1ProjectsRefConfigDiskAutoscaleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/storage',
    getV1ProjectsRefConfigStorageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/config/storage',
    patchV1ProjectsRefConfigStorageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/database/pgbouncer',
    getV1ProjectsRefConfigDatabasePgbouncerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/database/pooler',
    getV1ProjectsRefConfigDatabasePoolerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/config/database/pooler',
    patchV1ProjectsRefConfigDatabasePoolerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/database/postgres',
    getV1ProjectsRefConfigDatabasePostgresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/config/database/postgres',
    putV1ProjectsRefConfigDatabasePostgresHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/config/database/postgres',
    patchV1ProjectsRefConfigDatabasePostgresHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/realtime',
    getV1ProjectsRefConfigRealtimeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/config/realtime',
    patchV1ProjectsRefConfigRealtimeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/config/realtime/shutdown',
    postV1ProjectsRefConfigRealtimeShutdownHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers',
    getV1ProjectsRefConfigAuthSsoProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/config/auth/sso/providers',
    postV1ProjectsRefConfigAuthSsoProvidersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    getV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    putV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    deleteV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/backups',
    getV1ProjectsRefDatabaseBackupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-pitr',
    postV1ProjectsRefDatabaseBackupsRestorePitrHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/backups/restore-point',
    getV1ProjectsRefDatabaseBackupsRestorePointHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-point',
    postV1ProjectsRefDatabaseBackupsRestorePointHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/backups/restore',
    postV1ProjectsRefDatabaseBackupsRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:ref/database/backups/schedule',
    getV1ProjectsRefDatabaseBackupsScheduleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:ref/database/backups/schedule',
    patchV1ProjectsRefDatabaseBackupsScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:ref/database/backups/undo',
    postV1ProjectsRefDatabaseBackupsUndoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:slug/entitlements',
    getV1OrganizationsSlugEntitlementsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:slug/members',
    getV1OrganizationsSlugMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:slug',
    getV1OrganizationsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:slug/project-claim/:token',
    getV1OrganizationsSlugProjectClaimTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:slug/project-claim/:token',
    postV1OrganizationsSlugProjectClaimTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:slug/projects',
    getV1OrganizationsSlugProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
