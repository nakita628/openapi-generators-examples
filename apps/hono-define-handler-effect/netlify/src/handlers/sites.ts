import { Hono } from 'hono'
import {
  getSitesHandler,
  postSitesHandler,
  getSitesSiteIdHandler,
  deleteSitesSiteIdHandler,
  patchSitesSiteIdHandler,
  getSitesSiteIdSslHandler,
  postSitesSiteIdSslHandler,
  getSitesSiteIdSslCertificatesHandler,
  getSitesSiteIdFunctionsHandler,
  getSitesSiteIdFormsHandler,
  deleteSitesSiteIdFormsFormIdHandler,
  getSitesSiteIdSubmissionsHandler,
  getSitesSiteIdFilesHandler,
  getSitesSiteIdAssetsHandler,
  postSitesSiteIdAssetsHandler,
  getSitesSiteIdAssetsAssetIdHandler,
  putSitesSiteIdAssetsAssetIdHandler,
  deleteSitesSiteIdAssetsAssetIdHandler,
  getSitesSiteIdAssetsAssetIdPublicSignatureHandler,
  getSitesSiteIdFilesFilePathHandler,
  getSitesSiteIdSnippetsHandler,
  postSitesSiteIdSnippetsHandler,
  getSitesSiteIdSnippetsSnippetIdHandler,
  putSitesSiteIdSnippetsSnippetIdHandler,
  deleteSitesSiteIdSnippetsSnippetIdHandler,
  getSitesSiteIdMetadataHandler,
  putSitesSiteIdMetadataHandler,
  getSitesSiteIdBuildHooksHandler,
  postSitesSiteIdBuildHooksHandler,
  getSitesSiteIdBuildHooksIdHandler,
  putSitesSiteIdBuildHooksIdHandler,
  deleteSitesSiteIdBuildHooksIdHandler,
  getSitesSiteIdDeploysHandler,
  postSitesSiteIdDeploysHandler,
  getSitesSiteIdDeploysDeployIdHandler,
  putSitesSiteIdDeploysDeployIdHandler,
  deleteSitesSiteIdDeploysDeployIdHandler,
  postSitesSiteIdDeploysDeployIdRestoreHandler,
  getSitesSiteIdBuildsHandler,
  postSitesSiteIdBuildsHandler,
  getSitesSiteIdDeployedBranchesHandler,
  putSitesSiteIdUnlinkRepoHandler,
  putSitesSiteIdEnableHandler,
  putSitesSiteIdDisableHandler,
  getSitesSiteIdDnsHandler,
  putSitesSiteIdDnsHandler,
  putSitesSiteIdRollbackHandler,
  postSitesSiteIdAgentRunnersHandler,
  getSitesSiteIdServiceInstancesHandler,
  postSitesSiteIdServicesAddonInstancesHandler,
  getSitesSiteIdServicesAddonInstancesInstanceIdHandler,
  putSitesSiteIdServicesAddonInstancesInstanceIdHandler,
  deleteSitesSiteIdServicesAddonInstancesInstanceIdHandler,
  getSitesSiteIdIdentityIdentityIdUsersUserIdHandler,
  postSitesSiteIdIdentityIdentityIdUsersLookupHandler,
  getSitesSiteIdTrafficSplitsHandler,
  postSitesSiteIdTrafficSplitsHandler,
  getSitesSiteIdTrafficSplitsSplitTestIdHandler,
  putSitesSiteIdTrafficSplitsSplitTestIdHandler,
  postSitesSiteIdTrafficSplitsSplitTestIdPublishHandler,
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublishHandler,
  getSitesSiteIdDevServersHandler,
  postSitesSiteIdDevServersHandler,
  deleteSitesSiteIdDevServersHandler,
  getSitesSiteIdDevServersDevServerIdHandler,
  postSitesSiteIdDevServersDevServerIdStateHandler,
  getSitesSiteIdDevServerHooksHandler,
  postSitesSiteIdDevServerHooksHandler,
  getSitesSiteIdDevServerHooksIdHandler,
  putSitesSiteIdDevServerHooksIdHandler,
  deleteSitesSiteIdDevServerHooksIdHandler,
  getSitesSiteIdAiGatewayTokenHandler,
  getSitesSiteIdDatabaseHandler,
  postSitesSiteIdDatabaseHandler,
  deleteSitesSiteIdDatabaseHandler,
  postSitesSiteIdDatabaseBranchHandler,
  getSitesSiteIdDatabaseBranchesHandler,
  getSitesSiteIdDatabaseBranchBranchIdHandler,
  deleteSitesSiteIdDatabaseBranchBranchIdHandler,
  postSitesSiteIdDatabaseBranchBranchIdResetHandler,
  putSitesSiteIdDatabaseBranchBranchIdComputeSettingsHandler,
  getSitesSiteIdDatabaseComputeSettingsHandler,
  putSitesSiteIdDatabaseComputeSettingsHandler,
  deleteSitesSiteIdDatabaseComputeSettingsHandler,
  getSitesSiteIdDatabaseMigrationsHandler,
  getSitesSiteIdDatabaseMigrationsNameHandler,
  postSitesSiteIdDatabaseMigrationsDeployIdHandler,
  postSitesSiteIdDatabaseSnapshotHandler,
  getSitesSiteIdDatabaseSnapshotsHandler,
  deleteSitesSiteIdDatabaseSnapshotSnapshotIdHandler,
  postSitesSiteIdDatabaseSnapshotSnapshotIdRestoreHandler,
} from '../routes'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    getSitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites',
    postSitesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id',
    getSitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id',
    deleteSitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sites/:site_id',
    patchSitesSiteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/ssl',
    getSitesSiteIdSslHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/ssl',
    postSitesSiteIdSslHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/ssl/certificates',
    getSitesSiteIdSslCertificatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/functions',
    getSitesSiteIdFunctionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/forms',
    getSitesSiteIdFormsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/forms/:form_id',
    deleteSitesSiteIdFormsFormIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/submissions',
    getSitesSiteIdSubmissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/files',
    getSitesSiteIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/assets',
    getSitesSiteIdAssetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/assets',
    postSitesSiteIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/assets/:asset_id',
    getSitesSiteIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/assets/:asset_id',
    putSitesSiteIdAssetsAssetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/assets/:asset_id',
    deleteSitesSiteIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/assets/:asset_id/public_signature',
    getSitesSiteIdAssetsAssetIdPublicSignatureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/files/:file_path',
    getSitesSiteIdFilesFilePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/snippets',
    getSitesSiteIdSnippetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/snippets',
    postSitesSiteIdSnippetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/snippets/:snippet_id',
    getSitesSiteIdSnippetsSnippetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/snippets/:snippet_id',
    putSitesSiteIdSnippetsSnippetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/snippets/:snippet_id',
    deleteSitesSiteIdSnippetsSnippetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/metadata',
    getSitesSiteIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/metadata',
    putSitesSiteIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/build_hooks',
    getSitesSiteIdBuildHooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/build_hooks',
    postSitesSiteIdBuildHooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/build_hooks/:id',
    getSitesSiteIdBuildHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/build_hooks/:id',
    putSitesSiteIdBuildHooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/build_hooks/:id',
    deleteSitesSiteIdBuildHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/deploys',
    getSitesSiteIdDeploysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/deploys',
    postSitesSiteIdDeploysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/deploys/:deploy_id',
    getSitesSiteIdDeploysDeployIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/deploys/:deploy_id',
    putSitesSiteIdDeploysDeployIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/deploys/:deploy_id',
    deleteSitesSiteIdDeploysDeployIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/deploys/:deploy_id/restore',
    postSitesSiteIdDeploysDeployIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/builds',
    getSitesSiteIdBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/builds',
    postSitesSiteIdBuildsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/deployed-branches',
    getSitesSiteIdDeployedBranchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/unlink_repo',
    putSitesSiteIdUnlinkRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/enable',
    putSitesSiteIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/disable',
    putSitesSiteIdDisableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/dns',
    getSitesSiteIdDnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/dns',
    putSitesSiteIdDnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/rollback',
    putSitesSiteIdRollbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/agent_runners',
    postSitesSiteIdAgentRunnersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/service-instances',
    getSitesSiteIdServiceInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/services/:addon/instances',
    postSitesSiteIdServicesAddonInstancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    getSitesSiteIdServicesAddonInstancesInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    putSitesSiteIdServicesAddonInstancesInstanceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    deleteSitesSiteIdServicesAddonInstancesInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/identity/:identity_id/users/:user_id',
    getSitesSiteIdIdentityIdentityIdUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/identity/:identity_id/users/lookup',
    postSitesSiteIdIdentityIdentityIdUsersLookupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/traffic_splits',
    getSitesSiteIdTrafficSplitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/traffic_splits',
    postSitesSiteIdTrafficSplitsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/traffic_splits/:split_test_id',
    getSitesSiteIdTrafficSplitsSplitTestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/traffic_splits/:split_test_id',
    putSitesSiteIdTrafficSplitsSplitTestIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/publish',
    postSitesSiteIdTrafficSplitsSplitTestIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/unpublish',
    postSitesSiteIdTrafficSplitsSplitTestIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/dev_servers',
    getSitesSiteIdDevServersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/dev_servers',
    postSitesSiteIdDevServersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/dev_servers',
    deleteSitesSiteIdDevServersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/dev_servers/:dev_server_id',
    getSitesSiteIdDevServersDevServerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/dev_servers/:dev_server_id/state',
    postSitesSiteIdDevServersDevServerIdStateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/dev_server_hooks',
    getSitesSiteIdDevServerHooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/dev_server_hooks',
    postSitesSiteIdDevServerHooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/dev_server_hooks/:id',
    getSitesSiteIdDevServerHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/dev_server_hooks/:id',
    putSitesSiteIdDevServerHooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/dev_server_hooks/:id',
    deleteSitesSiteIdDevServerHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/ai-gateway/token',
    getSitesSiteIdAiGatewayTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/database',
    getSitesSiteIdDatabaseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/database',
    postSitesSiteIdDatabaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/database',
    deleteSitesSiteIdDatabaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/database/branch',
    postSitesSiteIdDatabaseBranchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/database/branches',
    getSitesSiteIdDatabaseBranchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/database/branch/:branch_id',
    getSitesSiteIdDatabaseBranchBranchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/database/branch/:branch_id',
    deleteSitesSiteIdDatabaseBranchBranchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/database/branch/:branch_id/reset',
    postSitesSiteIdDatabaseBranchBranchIdResetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/database/branch/:branch_id/compute/settings',
    putSitesSiteIdDatabaseBranchBranchIdComputeSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/database/compute/settings',
    getSitesSiteIdDatabaseComputeSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/database/compute/settings',
    putSitesSiteIdDatabaseComputeSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/database/compute/settings',
    deleteSitesSiteIdDatabaseComputeSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/database/migrations',
    getSitesSiteIdDatabaseMigrationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/database/migrations/:name',
    getSitesSiteIdDatabaseMigrationsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/database/migrations/:deploy_id',
    postSitesSiteIdDatabaseMigrationsDeployIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/database/snapshot',
    postSitesSiteIdDatabaseSnapshotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/database/snapshots',
    getSitesSiteIdDatabaseSnapshotsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/database/snapshot/:snapshot_id',
    deleteSitesSiteIdDatabaseSnapshotSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/database/snapshot/:snapshot_id/restore',
    postSitesSiteIdDatabaseSnapshotSnapshotIdRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
