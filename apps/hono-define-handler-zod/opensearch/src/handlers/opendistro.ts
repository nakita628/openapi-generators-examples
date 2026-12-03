import { Hono } from 'hono'
import {
  getOpendistroSecuritySslinfoHandler,
  postOpendistroAsynchronousSearchHandler,
  getOpendistroAsynchronousSearchStatsHandler,
  getOpendistroAsynchronousSearchIdHandler,
  deleteOpendistroAsynchronousSearchIdHandler,
  postOpendistroIsmAddHandler,
  postOpendistroIsmAddIndexHandler,
  postOpendistroIsmChangePolicyHandler,
  postOpendistroIsmChangePolicyIndexHandler,
  getOpendistroIsmExplainHandler,
  postOpendistroIsmExplainHandler,
  getOpendistroIsmExplainIndexHandler,
  postOpendistroIsmExplainIndexHandler,
  getOpendistroIsmPoliciesHandler,
  putOpendistroIsmPoliciesHandler,
  getOpendistroIsmPoliciesPolicyIdHandler,
  putOpendistroIsmPoliciesPolicyIdHandler,
  deleteOpendistroIsmPoliciesPolicyIdHandler,
  headOpendistroIsmPoliciesPolicyIdHandler,
  postOpendistroIsmRemoveHandler,
  postOpendistroIsmRemoveIndexHandler,
  postOpendistroIsmRetryHandler,
  postOpendistroIsmRetryIndexHandler,
  getOpendistroKnnStatsStatHandler,
  getOpendistroKnnWarmupIndexHandler,
  getOpendistroKnnNodeIdStatsStatHandler,
  postOpendistroPplHandler,
  postOpendistroPplExplainHandler,
  getOpendistroPplStatsHandler,
  postOpendistroPplStatsHandler,
  postOpendistroRefreshSearchAnalyzersIndexHandler,
  getOpendistroRollupJobsIdHandler,
  putOpendistroRollupJobsIdHandler,
  deleteOpendistroRollupJobsIdHandler,
  getOpendistroRollupJobsIdExplainHandler,
  postOpendistroRollupJobsIdStartHandler,
  postOpendistroRollupJobsIdStopHandler,
  getOpendistroSecurityApiAccountHandler,
  putOpendistroSecurityApiAccountHandler,
  getOpendistroSecurityApiActiongroupsActionGroupHandler,
  putOpendistroSecurityApiActiongroupsActionGroupHandler,
  deleteOpendistroSecurityApiActiongroupsActionGroupHandler,
  patchOpendistroSecurityApiActiongroupsActionGroupHandler,
  putOpendistroSecurityApiAuditConfigHandler,
  postOpendistroSecurityApiAuthtokenHandler,
  getOpendistroSecurityApiCacheHandler,
  putOpendistroSecurityApiCacheHandler,
  postOpendistroSecurityApiCacheHandler,
  deleteOpendistroSecurityApiCacheHandler,
  getOpendistroSecurityApiInternalusersUsernameHandler,
  putOpendistroSecurityApiInternalusersUsernameHandler,
  deleteOpendistroSecurityApiInternalusersUsernameHandler,
  patchOpendistroSecurityApiInternalusersUsernameHandler,
  postOpendistroSecurityApiInternalusersUsernameAuthtokenHandler,
  postOpendistroSecurityApiMigrateHandler,
  getOpendistroSecurityApiPermissionsinfoHandler,
  getOpendistroSecurityApiRolesRoleHandler,
  putOpendistroSecurityApiRolesRoleHandler,
  deleteOpendistroSecurityApiRolesRoleHandler,
  patchOpendistroSecurityApiRolesRoleHandler,
  getOpendistroSecurityApiRolesmappingRoleHandler,
  putOpendistroSecurityApiRolesmappingRoleHandler,
  deleteOpendistroSecurityApiRolesmappingRoleHandler,
  patchOpendistroSecurityApiRolesmappingRoleHandler,
  getOpendistroSecurityApiSecurityconfigHandler,
  patchOpendistroSecurityApiSecurityconfigHandler,
  putOpendistroSecurityApiSecurityconfigConfigHandler,
  getOpendistroSecurityApiSslCertsHandler,
  putOpendistroSecurityApiSslTransportReloadcertsHandler,
  putOpendistroSecurityApiSslHttpReloadcertsHandler,
  getOpendistroSecurityApiNodesdnClusterNameHandler,
  putOpendistroSecurityApiNodesdnClusterNameHandler,
  deleteOpendistroSecurityApiNodesdnClusterNameHandler,
  patchOpendistroSecurityApiNodesdnClusterNameHandler,
  getOpendistroSecurityApiTenancyConfigHandler,
  putOpendistroSecurityApiTenancyConfigHandler,
  getOpendistroSecurityApiTenantsHandler,
  patchOpendistroSecurityApiTenantsHandler,
  getOpendistroSecurityApiTenantsTenantHandler,
  putOpendistroSecurityApiTenantsTenantHandler,
  deleteOpendistroSecurityApiTenantsTenantHandler,
  patchOpendistroSecurityApiTenantsTenantHandler,
  getOpendistroSecurityApiUserHandler,
  getOpendistroSecurityApiUserUsernameHandler,
  putOpendistroSecurityApiUserUsernameHandler,
  deleteOpendistroSecurityApiUserUsernameHandler,
  postOpendistroSecurityApiUserUsernameAuthtokenHandler,
  getOpendistroSecurityApiValidateHandler,
  getOpendistroSecurityApiAllowlistHandler,
  putOpendistroSecurityApiAllowlistHandler,
  patchOpendistroSecurityApiAllowlistHandler,
  getOpendistroSecurityAuthinfoHandler,
  postOpendistroSecurityAuthinfoHandler,
  getOpendistroSecurityHealthHandler,
  postOpendistroSecurityHealthHandler,
  getOpendistroSecurityKibanainfoHandler,
  postOpendistroSecurityKibanainfoHandler,
  getOpendistroSecurityTenantinfoHandler,
  postOpendistroSecurityTenantinfoHandler,
  postOpendistroSqlHandler,
  postOpendistroSqlExplainHandler,
  postOpendistroSqlCloseHandler,
  putOpendistroSqlSettingsHandler,
  getOpendistroSqlStatsHandler,
  postOpendistroSqlStatsHandler,
} from '../routes'

export const opendistroHandler = new Hono()
  .get(
    '/_opendistro/_security/sslinfo',
    getOpendistroSecuritySslinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_asynchronous_search',
    postOpendistroAsynchronousSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_asynchronous_search/stats',
    getOpendistroAsynchronousSearchStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_asynchronous_search/:id',
    getOpendistroAsynchronousSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_asynchronous_search/:id',
    deleteOpendistroAsynchronousSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/add',
    postOpendistroIsmAddHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/add/:index',
    postOpendistroIsmAddIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/change_policy',
    postOpendistroIsmChangePolicyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/change_policy/:index',
    postOpendistroIsmChangePolicyIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_ism/explain',
    getOpendistroIsmExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/explain',
    postOpendistroIsmExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_ism/explain/:index',
    getOpendistroIsmExplainIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/explain/:index',
    postOpendistroIsmExplainIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_ism/policies',
    getOpendistroIsmPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_ism/policies',
    putOpendistroIsmPoliciesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_ism/policies/:policy_id',
    getOpendistroIsmPoliciesPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_ism/policies/:policy_id',
    putOpendistroIsmPoliciesPolicyIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_ism/policies/:policy_id',
    deleteOpendistroIsmPoliciesPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/_opendistro/_ism/policies/:policy_id',
    headOpendistroIsmPoliciesPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/remove',
    postOpendistroIsmRemoveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/remove/:index',
    postOpendistroIsmRemoveIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/retry',
    postOpendistroIsmRetryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ism/retry/:index',
    postOpendistroIsmRetryIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_knn/stats/:stat',
    getOpendistroKnnStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_knn/warmup/:index',
    getOpendistroKnnWarmupIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_knn/:node_id/stats/:stat',
    getOpendistroKnnNodeIdStatsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ppl',
    postOpendistroPplHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ppl/_explain',
    postOpendistroPplExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_ppl/stats',
    getOpendistroPplStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_ppl/stats',
    postOpendistroPplStatsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_refresh_search_analyzers/:index',
    postOpendistroRefreshSearchAnalyzersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_rollup/jobs/:id',
    getOpendistroRollupJobsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_rollup/jobs/:id',
    putOpendistroRollupJobsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_rollup/jobs/:id',
    deleteOpendistroRollupJobsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_rollup/jobs/:id/_explain',
    getOpendistroRollupJobsIdExplainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_rollup/jobs/:id/_start',
    postOpendistroRollupJobsIdStartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_rollup/jobs/:id/_stop',
    postOpendistroRollupJobsIdStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/account',
    getOpendistroSecurityApiAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/account',
    putOpendistroSecurityApiAccountHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/actiongroups/:action_group',
    getOpendistroSecurityApiActiongroupsActionGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/actiongroups/:action_group',
    putOpendistroSecurityApiActiongroupsActionGroupHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_security/api/actiongroups/:action_group',
    deleteOpendistroSecurityApiActiongroupsActionGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/actiongroups/:action_group',
    patchOpendistroSecurityApiActiongroupsActionGroupHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/_opendistro/_security/api/audit/config',
    putOpendistroSecurityApiAuditConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_security/api/authtoken',
    postOpendistroSecurityApiAuthtokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/cache',
    getOpendistroSecurityApiCacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/cache',
    putOpendistroSecurityApiCacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_security/api/cache',
    postOpendistroSecurityApiCacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_security/api/cache',
    deleteOpendistroSecurityApiCacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/internalusers/:username',
    getOpendistroSecurityApiInternalusersUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/internalusers/:username',
    putOpendistroSecurityApiInternalusersUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_security/api/internalusers/:username',
    deleteOpendistroSecurityApiInternalusersUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/internalusers/:username',
    patchOpendistroSecurityApiInternalusersUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_security/api/internalusers/:username/authtoken',
    postOpendistroSecurityApiInternalusersUsernameAuthtokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_opendistro/_security/api/migrate',
    postOpendistroSecurityApiMigrateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/permissionsinfo',
    getOpendistroSecurityApiPermissionsinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/roles/:role',
    getOpendistroSecurityApiRolesRoleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/roles/:role',
    putOpendistroSecurityApiRolesRoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_security/api/roles/:role',
    deleteOpendistroSecurityApiRolesRoleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/roles/:role',
    patchOpendistroSecurityApiRolesRoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/rolesmapping/:role',
    getOpendistroSecurityApiRolesmappingRoleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/rolesmapping/:role',
    putOpendistroSecurityApiRolesmappingRoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_security/api/rolesmapping/:role',
    deleteOpendistroSecurityApiRolesmappingRoleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/rolesmapping/:role',
    patchOpendistroSecurityApiRolesmappingRoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/securityconfig',
    getOpendistroSecurityApiSecurityconfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/securityconfig',
    patchOpendistroSecurityApiSecurityconfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/securityconfig/config',
    putOpendistroSecurityApiSecurityconfigConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/ssl/certs',
    getOpendistroSecurityApiSslCertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/ssl/transport/reloadcerts',
    putOpendistroSecurityApiSslTransportReloadcertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/ssl/http/reloadcerts',
    putOpendistroSecurityApiSslHttpReloadcertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/nodesdn/:cluster_name',
    getOpendistroSecurityApiNodesdnClusterNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/nodesdn/:cluster_name',
    putOpendistroSecurityApiNodesdnClusterNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_security/api/nodesdn/:cluster_name',
    deleteOpendistroSecurityApiNodesdnClusterNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/nodesdn/:cluster_name',
    patchOpendistroSecurityApiNodesdnClusterNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/tenancy/config',
    getOpendistroSecurityApiTenancyConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/tenancy/config',
    putOpendistroSecurityApiTenancyConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/tenants',
    getOpendistroSecurityApiTenantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/tenants',
    patchOpendistroSecurityApiTenantsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/tenants/:tenant',
    getOpendistroSecurityApiTenantsTenantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/tenants/:tenant',
    putOpendistroSecurityApiTenantsTenantHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_security/api/tenants/:tenant',
    deleteOpendistroSecurityApiTenantsTenantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/tenants/:tenant',
    patchOpendistroSecurityApiTenantsTenantHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/user',
    getOpendistroSecurityApiUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/user/:username',
    getOpendistroSecurityApiUserUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/user/:username',
    putOpendistroSecurityApiUserUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_opendistro/_security/api/user/:username',
    deleteOpendistroSecurityApiUserUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_security/api/user/:username/authtoken',
    postOpendistroSecurityApiUserUsernameAuthtokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/validate',
    getOpendistroSecurityApiValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/api/allowlist',
    getOpendistroSecurityApiAllowlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_security/api/allowlist',
    putOpendistroSecurityApiAllowlistHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/_opendistro/_security/api/allowlist',
    patchOpendistroSecurityApiAllowlistHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/authinfo',
    getOpendistroSecurityAuthinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_security/authinfo',
    postOpendistroSecurityAuthinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/health',
    getOpendistroSecurityHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_security/health',
    postOpendistroSecurityHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/kibanainfo',
    getOpendistroSecurityKibanainfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_security/kibanainfo',
    postOpendistroSecurityKibanainfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_security/tenantinfo',
    getOpendistroSecurityTenantinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_security/tenantinfo',
    postOpendistroSecurityTenantinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_sql',
    postOpendistroSqlHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_sql/_explain',
    postOpendistroSqlExplainHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_sql/close',
    postOpendistroSqlCloseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_opendistro/_sql/settings',
    putOpendistroSqlSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_opendistro/_sql/stats',
    getOpendistroSqlStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_opendistro/_sql/stats',
    postOpendistroSqlStatsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
