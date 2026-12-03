import { Hono } from 'hono'
import {
  postV1OrganizationsHandler,
  postV1InstanceReportStatusHandler,
  getV1NameHandler,
  putV1NameHandler,
  postV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameAttributesHandler,
  getV1NameCertificateHandler,
  getV1NameCsrHandler,
  deleteV1NameDataHandler,
  getV1NameDeploymentsHandler,
  postV1NameDeploymentsHandler,
  deleteV1NameDeploymentsHandler,
  postV1NameDeploymentsGenerateDeployChangeReportHandler,
  postV1NameDeploymentsGenerateUndeployChangeReportHandler,
  getV1NameOperationsHandler,
  postV1NameActivateHandler,
  postV1NameAdjustHandler,
  postV1NameCreditHandler,
  postV1NameExpireHandler,
  postV1NameGenerateDownloadUrlHandler,
  getV1NameGetProjectMappingHandler,
  postV1NameGetSyncAuthorizationHandler,
  getV1NameListRevisionsHandler,
  postV1NameSetSyncAuthorizationHandler,
  postV1OrgenvSecurityStatsQueryTabularStatsHandler,
  postV1OrgenvSecurityStatsQueryTimeSeriesStatsHandler,
  postV1OrgSetAddonsHandler,
  getV1ParentHandler,
  postV1ParentAliasesHandler,
  getV1ParentAnalyticsDatastoresHandler,
  postV1ParentAnalyticsDatastoresHandler,
  postV1ParentAnalyticsDatastoresTestHandler,
  getV1ParentAnalyticsExportsHandler,
  postV1ParentAnalyticsExportsHandler,
  getV1ParentApicategoriesHandler,
  postV1ParentApicategoriesHandler,
  getV1ParentApiproductsHandler,
  postV1ParentApiproductsHandler,
  getV1ParentApisHandler,
  postV1ParentApisHandler,
  getV1ParentAppsHandler,
  postV1ParentAppsHandler,
  getV1ParentArchiveDeploymentsHandler,
  postV1ParentArchiveDeploymentsHandler,
  postV1ParentArchiveDeploymentsGenerateUploadUrlHandler,
  getV1ParentAttachmentsHandler,
  postV1ParentAttachmentsHandler,
  getV1ParentAttributesHandler,
  postV1ParentAttributesHandler,
  postV1ParentCanaryevaluationsHandler,
  getV1ParentDatacollectorsHandler,
  postV1ParentDatacollectorsHandler,
  getV1ParentDebugsessionsHandler,
  postV1ParentDebugsessionsHandler,
  getV1ParentDeploymentsHandler,
  getV1ParentDevelopersHandler,
  postV1ParentDevelopersHandler,
  getV1ParentEndpointAttachmentsHandler,
  postV1ParentEndpointAttachmentsHandler,
  getV1ParentEntriesHandler,
  postV1ParentEntriesHandler,
  getV1ParentEnvgroupsHandler,
  postV1ParentEnvgroupsHandler,
  postV1ParentEnvironmentsHandler,
  getV1ParentHostQueriesHandler,
  postV1ParentHostQueriesHandler,
  getV1ParentHostSecurityReportsHandler,
  postV1ParentHostSecurityReportsHandler,
  getV1ParentInstancesHandler,
  postV1ParentInstancesHandler,
  postV1ParentKeysHandler,
  postV1ParentKeysCreateHandler,
  postV1ParentKeystoresHandler,
  postV1ParentKeyvaluemapsHandler,
  getV1ParentNatAddressesHandler,
  postV1ParentNatAddressesHandler,
  getV1ParentOverridesHandler,
  postV1ParentOverridesHandler,
  getV1ParentQueriesHandler,
  postV1ParentQueriesHandler,
  getV1ParentRateplansHandler,
  postV1ParentRateplansHandler,
  postV1ParentReferencesHandler,
  getV1ParentReportsHandler,
  postV1ParentReportsHandler,
  getV1ParentResourcefilesHandler,
  postV1ParentResourcefilesHandler,
  getV1ParentResourcefilesTypeHandler,
  getV1ParentResourcefilesTypeNameHandler,
  putV1ParentResourcefilesTypeNameHandler,
  deleteV1ParentResourcefilesTypeNameHandler,
  getV1ParentSecurityIncidentsHandler,
  getV1ParentSecurityProfilesHandler,
  getV1ParentSecurityReportsHandler,
  postV1ParentSecurityReportsHandler,
  getV1ParentSharedflowsHandler,
  postV1ParentSharedflowsHandler,
  getV1ParentSubscriptionsHandler,
  postV1ParentSubscriptionsHandler,
  postV1ParentTargetserversHandler,
  postV1ParentSubscribeHandler,
  postV1ParentUnsubscribeHandler,
  postV1ProfileEnvironmentComputeEnvironmentScoresHandler,
  postV1ProjectProvisionOrganizationHandler,
  getV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/organizations',
    postV1OrganizationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:instance:reportStatus',
    postV1InstanceReportStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/:name',
    putV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name',
    postV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name/attributes',
    postV1NameAttributesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/certificate',
    getV1NameCertificateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/csr',
    getV1NameCsrHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name/data',
    deleteV1NameDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/deployments',
    getV1NameDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name/deployments',
    postV1NameDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name/deployments',
    deleteV1NameDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name/deployments:generateDeployChangeReport',
    postV1NameDeploymentsGenerateDeployChangeReportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name/deployments:generateUndeployChangeReport',
    postV1NameDeploymentsGenerateUndeployChangeReportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:activate',
    postV1NameActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:adjust',
    postV1NameAdjustHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:credit',
    postV1NameCreditHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:expire',
    postV1NameExpireHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:generateDownloadUrl',
    postV1NameGenerateDownloadUrlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name:getProjectMapping',
    getV1NameGetProjectMappingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:getSyncAuthorization',
    postV1NameGetSyncAuthorizationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name:listRevisions',
    getV1NameListRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:setSyncAuthorization',
    postV1NameSetSyncAuthorizationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:orgenv/securityStats:queryTabularStats',
    postV1OrgenvSecurityStatsQueryTabularStatsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:orgenv/securityStats:queryTimeSeriesStats',
    postV1OrgenvSecurityStatsQueryTimeSeriesStatsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:org:setAddons',
    postV1OrgSetAddonsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent',
    getV1ParentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/aliases',
    postV1ParentAliasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/analytics/datastores',
    getV1ParentAnalyticsDatastoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/analytics/datastores',
    postV1ParentAnalyticsDatastoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/analytics/datastores:test',
    postV1ParentAnalyticsDatastoresTestHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/analytics/exports',
    getV1ParentAnalyticsExportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/analytics/exports',
    postV1ParentAnalyticsExportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apicategories',
    getV1ParentApicategoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/apicategories',
    postV1ParentApicategoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apiproducts',
    getV1ParentApiproductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/apiproducts',
    postV1ParentApiproductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apis',
    getV1ParentApisHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/apis',
    postV1ParentApisHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apps',
    getV1ParentAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/apps',
    postV1ParentAppsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/archiveDeployments',
    getV1ParentArchiveDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/archiveDeployments',
    postV1ParentArchiveDeploymentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/archiveDeployments:generateUploadUrl',
    postV1ParentArchiveDeploymentsGenerateUploadUrlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/attachments',
    getV1ParentAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/attachments',
    postV1ParentAttachmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/attributes',
    getV1ParentAttributesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/attributes',
    postV1ParentAttributesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/canaryevaluations',
    postV1ParentCanaryevaluationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/datacollectors',
    getV1ParentDatacollectorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/datacollectors',
    postV1ParentDatacollectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/debugsessions',
    getV1ParentDebugsessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/debugsessions',
    postV1ParentDebugsessionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/deployments',
    getV1ParentDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/developers',
    getV1ParentDevelopersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/developers',
    postV1ParentDevelopersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/endpointAttachments',
    getV1ParentEndpointAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/endpointAttachments',
    postV1ParentEndpointAttachmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/entries',
    getV1ParentEntriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/entries',
    postV1ParentEntriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/envgroups',
    getV1ParentEnvgroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/envgroups',
    postV1ParentEnvgroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/environments',
    postV1ParentEnvironmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/hostQueries',
    getV1ParentHostQueriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/hostQueries',
    postV1ParentHostQueriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/hostSecurityReports',
    getV1ParentHostSecurityReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/hostSecurityReports',
    postV1ParentHostSecurityReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/instances',
    getV1ParentInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/instances',
    postV1ParentInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/keys',
    postV1ParentKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/keys/create',
    postV1ParentKeysCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/keystores',
    postV1ParentKeystoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/keyvaluemaps',
    postV1ParentKeyvaluemapsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/natAddresses',
    getV1ParentNatAddressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/natAddresses',
    postV1ParentNatAddressesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/overrides',
    getV1ParentOverridesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/overrides',
    postV1ParentOverridesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/queries',
    getV1ParentQueriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/queries',
    postV1ParentQueriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/rateplans',
    getV1ParentRateplansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/rateplans',
    postV1ParentRateplansHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/references',
    postV1ParentReferencesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/reports',
    getV1ParentReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/reports',
    postV1ParentReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/resourcefiles',
    getV1ParentResourcefilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/resourcefiles',
    postV1ParentResourcefilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/resourcefiles/:type',
    getV1ParentResourcefilesTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/resourcefiles/:type/:name',
    getV1ParentResourcefilesTypeNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/:parent/resourcefiles/:type/:name',
    putV1ParentResourcefilesTypeNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:parent/resourcefiles/:type/:name',
    deleteV1ParentResourcefilesTypeNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/securityIncidents',
    getV1ParentSecurityIncidentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/securityProfiles',
    getV1ParentSecurityProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/securityReports',
    getV1ParentSecurityReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/securityReports',
    postV1ParentSecurityReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/sharedflows',
    getV1ParentSharedflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/sharedflows',
    postV1ParentSharedflowsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/subscriptions',
    getV1ParentSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/subscriptions',
    postV1ParentSubscriptionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/targetservers',
    postV1ParentTargetserversHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:subscribe',
    postV1ParentSubscribeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:unsubscribe',
    postV1ParentUnsubscribeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:profileEnvironment:computeEnvironmentScores',
    postV1ProfileEnvironmentComputeEnvironmentScoresHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/:project:provisionOrganization',
    postV1ProjectProvisionOrganizationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:resource:getIamPolicy',
    getV1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setIamPolicy',
    postV1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:testIamPermissions',
    postV1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
