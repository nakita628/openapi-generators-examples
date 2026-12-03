import { Elysia, t } from 'elysia'
import {
  AgentRunnerSchema,
  AgentRunnerErrorSchema,
  AgentRunnerSetupSchema,
  AgentRunnerUserSchema,
  AiGatewayTokenSchema,
  AssetSchema,
  AssetFormSchema,
  AssetPublicSignatureSchema,
  AssetSignatureSchema,
  BuildSchema,
  BuildHookSchema,
  BuildHookSetupSchema,
  CreateDatabaseBranchRequestSchema,
  CreateDatabaseRequestSchema,
  CreateDatabaseSnapshotRequestSchema,
  DatabaseBranchComputeSchema,
  DatabaseBranchDetailSchema,
  DatabaseBranchResponseSchema,
  DatabaseBranchesResponseSchema,
  DatabaseComputeSettingsSchema,
  DatabaseComputeSettingsRequestSchema,
  DatabaseMigrationSchema,
  DatabaseMigrationDetailSchema,
  DatabaseResponseSchema,
  DatabaseSnapshotSchema,
  DatabaseSnapshotMetadataSchema,
  DatabaseSnapshotsResponseSchema,
  DeploySchema,
  DeployEnvironmentVariableSchema,
  DeployFilesSchema,
  DeployedBranchSchema,
  DevServerSchema,
  DevServerHookSchema,
  DevServerHookSetupSchema,
  DnsRecordSchema,
  DnsZoneSchema,
  ErrorSchema,
  ExcludedFunctionRouteSchema,
  FileSchema,
  FormSchema,
  FunctionConfigSchema,
  FunctionRouteSchema,
  FunctionScheduleSchema,
  IdentityUserSchema,
  ListDatabaseMigrationsResponseSchema,
  MetadataSchema,
  RepoInfoSchema,
  ResetDatabaseBranchRequestSchema,
  ResetDatabaseBranchResponseSchema,
  RestoreDatabaseSnapshotRequestSchema,
  RunDatabaseMigrationsRequestSchema,
  ServiceInstanceSchema,
  SiteSchema,
  SiteFunctionSchema,
  SiteSetupSchema,
  SniCertificateSchema,
  SnippetSchema,
  SplitTestSchema,
  SplitTestSetupSchema,
  SplitTestsSchema,
  SubmissionSchema,
  TrafficRulesAggregateConfigSchema,
  TrafficRulesConfigSchema,
  TrafficRulesRateLimitConfigSchema,
} from '../../components/schemas'
import { SitesModel } from './model'

export const sites = new Elysia()
  .model({
    AgentRunner: AgentRunnerSchema,
    AgentRunnerError: AgentRunnerErrorSchema,
    AgentRunnerSetup: AgentRunnerSetupSchema,
    AgentRunnerUser: AgentRunnerUserSchema,
    AiGatewayToken: AiGatewayTokenSchema,
    Asset: AssetSchema,
    AssetForm: AssetFormSchema,
    AssetPublicSignature: AssetPublicSignatureSchema,
    AssetSignature: AssetSignatureSchema,
    Build: BuildSchema,
    BuildHook: BuildHookSchema,
    BuildHookSetup: BuildHookSetupSchema,
    CreateDatabaseBranchRequest: CreateDatabaseBranchRequestSchema,
    CreateDatabaseRequest: CreateDatabaseRequestSchema,
    CreateDatabaseSnapshotRequest: CreateDatabaseSnapshotRequestSchema,
    DatabaseBranchCompute: DatabaseBranchComputeSchema,
    DatabaseBranchDetail: DatabaseBranchDetailSchema,
    DatabaseBranchResponse: DatabaseBranchResponseSchema,
    DatabaseBranchesResponse: DatabaseBranchesResponseSchema,
    DatabaseComputeSettings: DatabaseComputeSettingsSchema,
    DatabaseComputeSettingsRequest: DatabaseComputeSettingsRequestSchema,
    DatabaseMigration: DatabaseMigrationSchema,
    DatabaseMigrationDetail: DatabaseMigrationDetailSchema,
    DatabaseResponse: DatabaseResponseSchema,
    DatabaseSnapshot: DatabaseSnapshotSchema,
    DatabaseSnapshotMetadata: DatabaseSnapshotMetadataSchema,
    DatabaseSnapshotsResponse: DatabaseSnapshotsResponseSchema,
    Deploy: DeploySchema,
    DeployEnvironmentVariable: DeployEnvironmentVariableSchema,
    DeployFiles: DeployFilesSchema,
    DeployedBranch: DeployedBranchSchema,
    DevServer: DevServerSchema,
    DevServerHook: DevServerHookSchema,
    DevServerHookSetup: DevServerHookSetupSchema,
    DnsRecord: DnsRecordSchema,
    DnsZone: DnsZoneSchema,
    Error: ErrorSchema,
    ExcludedFunctionRoute: ExcludedFunctionRouteSchema,
    File: FileSchema,
    Form: FormSchema,
    FunctionConfig: FunctionConfigSchema,
    FunctionRoute: FunctionRouteSchema,
    FunctionSchedule: FunctionScheduleSchema,
    IdentityUser: IdentityUserSchema,
    ListDatabaseMigrationsResponse: ListDatabaseMigrationsResponseSchema,
    Metadata: MetadataSchema,
    RepoInfo: RepoInfoSchema,
    ResetDatabaseBranchRequest: ResetDatabaseBranchRequestSchema,
    ResetDatabaseBranchResponse: ResetDatabaseBranchResponseSchema,
    RestoreDatabaseSnapshotRequest: RestoreDatabaseSnapshotRequestSchema,
    RunDatabaseMigrationsRequest: RunDatabaseMigrationsRequestSchema,
    ServiceInstance: ServiceInstanceSchema,
    Site: SiteSchema,
    SiteFunction: SiteFunctionSchema,
    SiteSetup: SiteSetupSchema,
    SniCertificate: SniCertificateSchema,
    Snippet: SnippetSchema,
    SplitTest: SplitTestSchema,
    SplitTestSetup: SplitTestSetupSchema,
    SplitTests: SplitTestsSchema,
    Submission: SubmissionSchema,
    TrafficRulesAggregateConfig: TrafficRulesAggregateConfigSchema,
    TrafficRulesConfig: TrafficRulesConfigSchema,
    TrafficRulesRateLimitConfig: TrafficRulesRateLimitConfigSchema,
  })
  .get('/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: SitesModel.listSitesQuery,
    response: { 200: SitesModel.listSitesResponse200, default: 'Error' },
    detail: {
      tags: ['site'],
      summary: 'List sites',
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
      operationId: 'listSites',
    },
  })
  .post('/sites', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SitesModel.createSiteQuery,
    body: 'SiteSetup',
    response: { 201: 'Site', default: 'Error' },
    detail: {
      tags: ['site'],
      summary: 'Create a site',
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
      operationId: 'createSite',
    },
  })
  .get('/sites/:site_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteParams,
    response: { 200: 'Site', default: 'Error' },
    detail: {
      tags: ['site'],
      summary: 'Get a site',
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
      operationId: 'getSite',
    },
  })
  .delete('/sites/:site_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['site'], summary: 'Delete a site', operationId: 'deleteSite' },
  })
  .patch('/sites/:site_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateSiteParams,
    body: 'SiteSetup',
    response: { 200: 'Site', default: 'Error' },
    detail: {
      tags: ['site'],
      summary: 'Update a site',
      description:
        "**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [updateEnvVar](#tag/environmentVariables/operation/updateEnvVar) to update a site's environment variables.",
      operationId: 'updateSite',
    },
  })
  .get('/sites/:site_id/ssl', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.showSiteTLSCertificateParams,
    response: { 200: 'SniCertificate', default: 'Error' },
    detail: {
      tags: ['sniCertificate'],
      summary: "Get a site's TLS certificate",
      operationId: 'showSiteTLSCertificate',
    },
  })
  .post('/sites/:site_id/ssl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.provisionSiteTLSCertificateParams,
    query: SitesModel.provisionSiteTLSCertificateQuery,
    response: { 200: 'SniCertificate', 422: t.Void(), default: 'Error' },
    detail: {
      tags: ['sniCertificate'],
      summary: "Provision or update a site's TLS certificate",
      description:
        "Provisions or updates a TLS certificate for the site.\n\n**Creating a certificate (site has no certificate):**\n- Omit certificate params to initiate Let's Encrypt provisioning\n- Provide certificate, key, and ca_certificates to upload a custom certificate\n\n**Updating a certificate (site already has a certificate):**\n- REQUIRES certificate, key, and ca_certificates to replace with a new custom certificate\n- Use POST /api/v1/sites/{site_id}/ssl/renew to renew an existing Let's Encrypt certificate",
      operationId: 'provisionSiteTLSCertificate',
    },
  })
  .get('/sites/:site_id/ssl/certificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getAllCertificatesParams,
    query: SitesModel.getAllCertificatesQuery,
    response: { 200: SitesModel.getAllCertificatesResponse200, 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['sniCertificate'],
      summary: "List TLS certificates for a site's domain",
      description:
        'Returns details about the certificates associated with a domain. The site must be using the domain.',
      operationId: 'getAllCertificates',
    },
  })
  .get('/sites/:site_id/functions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.searchSiteFunctionsParams,
    query: SitesModel.searchSiteFunctionsQuery,
    response: { 200: SitesModel.searchSiteFunctionsResponse200, default: 'Error' },
    detail: {
      tags: ['function'],
      summary: "Search a site's functions",
      operationId: 'searchSiteFunctions',
    },
  })
  .get('/sites/:site_id/forms', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteFormsParams,
    response: { 200: SitesModel.listSiteFormsResponse200, default: 'Error' },
    detail: { tags: ['form'], summary: "List a site's forms", operationId: 'listSiteForms' },
  })
  .delete('/sites/:site_id/forms/:form_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteFormParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['form'],
      summary: 'Delete a form',
      description: 'Deletes a form and all of its submissions.',
      operationId: 'deleteSiteForm',
    },
  })
  .get('/sites/:site_id/submissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteSubmissionsParams,
    query: SitesModel.listSiteSubmissionsQuery,
    response: { 200: SitesModel.listSiteSubmissionsResponse200, default: 'Error' },
    detail: {
      tags: ['submission'],
      summary: "List a site's form submissions",
      operationId: 'listSiteSubmissions',
    },
  })
  .get('/sites/:site_id/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteFilesParams,
    response: { 200: SitesModel.listSiteFilesResponse200, default: 'Error' },
    detail: { tags: ['file'], summary: "List a site's files", operationId: 'listSiteFiles' },
  })
  .get('/sites/:site_id/assets', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteAssetsParams,
    response: { 200: SitesModel.listSiteAssetsResponse200, default: 'Error' },
    detail: {
      tags: ['asset'],
      summary: "List a site's assets",
      description: '_This endpoint is only available to certain sites._',
      operationId: 'listSiteAssets',
    },
  })
  .post('/sites/:site_id/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteAssetParams,
    query: SitesModel.createSiteAssetQuery,
    response: { 201: 'AssetSignature', default: 'Error' },
    detail: {
      tags: ['asset'],
      summary: 'Create a site asset',
      description: '_This endpoint is only available to certain sites._',
      operationId: 'createSiteAsset',
    },
  })
  .get('/sites/:site_id/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteAssetInfoParams,
    response: { 200: 'Asset', default: 'Error' },
    detail: {
      tags: ['asset'],
      summary: 'Get a site asset',
      description: '_This endpoint is only available to certain sites._',
      operationId: 'getSiteAssetInfo',
    },
  })
  .put('/sites/:site_id/assets/:asset_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateSiteAssetParams,
    query: SitesModel.updateSiteAssetQuery,
    response: { 200: 'Asset', default: 'Error' },
    detail: {
      tags: ['asset'],
      summary: "Update a site asset's state",
      description: '_This endpoint is only available to certain sites._',
      operationId: 'updateSiteAsset',
    },
  })
  .delete('/sites/:site_id/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteAssetParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['asset'],
      summary: 'Delete a site asset',
      description: '_This endpoint is only available to certain sites._',
      operationId: 'deleteSiteAsset',
    },
  })
  .get('/sites/:site_id/assets/:asset_id/public_signature', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteAssetPublicSignatureParams,
    response: { 200: 'AssetPublicSignature', default: 'Error' },
    detail: {
      tags: ['assetPublicSignature'],
      summary: "Get a site asset's URL",
      description:
        "Returns the URL of the asset. If the asset isn't publicly visible, returns a signed URL. _This endpoint is only available to certain sites._",
      operationId: 'getSiteAssetPublicSignature',
    },
  })
  .get('/sites/:site_id/files/:file_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteFileByPathNameParams,
    response: { 200: 'File', default: 'Error' },
    detail: {
      tags: ['file'],
      summary: 'Get a site file by path',
      operationId: 'getSiteFileByPathName',
    },
  })
  .get('/sites/:site_id/snippets', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteSnippetsParams,
    response: { 200: SitesModel.listSiteSnippetsResponse200, default: 'Error' },
    detail: {
      tags: ['snippet'],
      summary: "List a site's snippets",
      operationId: 'listSiteSnippets',
    },
  })
  .post('/sites/:site_id/snippets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteSnippetParams,
    body: 'Snippet',
    response: { 201: 'Snippet', default: 'Error' },
    detail: { tags: ['snippet'], summary: 'Create a snippet', operationId: 'createSiteSnippet' },
  })
  .get('/sites/:site_id/snippets/:snippet_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteSnippetParams,
    response: { 200: 'Snippet', default: 'Error' },
    detail: { tags: ['snippet'], summary: 'Get a snippet', operationId: 'getSiteSnippet' },
  })
  .put('/sites/:site_id/snippets/:snippet_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateSiteSnippetParams,
    body: 'Snippet',
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['snippet'], summary: 'Update a snippet', operationId: 'updateSiteSnippet' },
  })
  .delete('/sites/:site_id/snippets/:snippet_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteSnippetParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['snippet'], summary: 'Delete a snippet', operationId: 'deleteSiteSnippet' },
  })
  .get('/sites/:site_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteMetadataParams,
    response: { 200: 'Metadata', default: 'Error' },
    detail: {
      tags: ['metadata'],
      summary: "Get a site's metadata",
      operationId: 'getSiteMetadata',
    },
  })
  .put('/sites/:site_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateSiteMetadataParams,
    body: 'Metadata',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['metadata'],
      summary: "Update a site's metadata",
      operationId: 'updateSiteMetadata',
    },
  })
  .get('/sites/:site_id/build_hooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteBuildHooksParams,
    response: { 200: SitesModel.listSiteBuildHooksResponse200, default: 'Error' },
    detail: {
      tags: ['buildHook'],
      summary: "List a site's build hooks",
      operationId: 'listSiteBuildHooks',
    },
  })
  .post('/sites/:site_id/build_hooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteBuildHookParams,
    body: 'BuildHookSetup',
    response: { 201: 'BuildHook', default: 'Error' },
    detail: {
      tags: ['buildHook'],
      summary: 'Create a build hook',
      operationId: 'createSiteBuildHook',
    },
  })
  .get('/sites/:site_id/build_hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteBuildHookParams,
    response: { 200: 'BuildHook', default: 'Error' },
    detail: { tags: ['buildHook'], summary: 'Get a build hook', operationId: 'getSiteBuildHook' },
  })
  .put('/sites/:site_id/build_hooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateSiteBuildHookParams,
    body: 'BuildHookSetup',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['buildHook'],
      summary: 'Update a build hook',
      operationId: 'updateSiteBuildHook',
    },
  })
  .delete('/sites/:site_id/build_hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteBuildHookParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['buildHook'],
      summary: 'Delete a build hook',
      operationId: 'deleteSiteBuildHook',
    },
  })
  .get('/sites/:site_id/deploys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteDeploysParams,
    query: SitesModel.listSiteDeploysQuery,
    response: { 200: SitesModel.listSiteDeploysResponse200, default: 'Error' },
    detail: { tags: ['deploy'], summary: "List a site's deploys", operationId: 'listSiteDeploys' },
  })
  .post('/sites/:site_id/deploys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteDeployParams,
    query: SitesModel.createSiteDeployQuery,
    body: 'DeployFiles',
    response: { 200: 'Deploy', default: 'Error' },
    detail: { tags: ['deploy'], summary: 'Create a deploy', operationId: 'createSiteDeploy' },
  })
  .get('/sites/:site_id/deploys/:deploy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteDeployParams,
    response: { 200: 'Deploy', default: 'Error' },
    detail: { tags: ['deploy'], summary: "Get a site's deploy", operationId: 'getSiteDeploy' },
  })
  .put('/sites/:site_id/deploys/:deploy_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateSiteDeployParams,
    query: SitesModel.updateSiteDeployQuery,
    body: 'DeployFiles',
    response: { 200: 'Deploy', default: 'Error' },
    detail: { tags: ['deploy'], summary: 'Update a deploy', operationId: 'updateSiteDeploy' },
  })
  .delete('/sites/:site_id/deploys/:deploy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteDeployParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['deploy'],
      summary: "Delete a site's deploy",
      description: 'Marks a deploy for deletion.',
      operationId: 'deleteSiteDeploy',
    },
  })
  .post('/sites/:site_id/deploys/:deploy_id/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.restoreSiteDeployParams,
    response: { 201: 'Deploy', default: 'Error' },
    detail: {
      tags: ['deploy'],
      summary: 'Restore a previous deploy',
      description: 'Publishes a previous deploy of the site.',
      operationId: 'restoreSiteDeploy',
    },
  })
  .get('/sites/:site_id/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteBuildsParams,
    query: SitesModel.listSiteBuildsQuery,
    response: { 200: SitesModel.listSiteBuildsResponse200, default: 'Error' },
    detail: { tags: ['build'], summary: "List a site's builds", operationId: 'listSiteBuilds' },
  })
  .post('/sites/:site_id/builds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteBuildParams,
    query: SitesModel.createSiteBuildQuery,
    body: SitesModel.createSiteBuildBody,
    response: { 200: 'Build', 400: t.Void(), 404: t.Void(), 422: t.Void(), default: 'Error' },
    detail: {
      tags: ['build'],
      summary: 'Start a build',
      description:
        "Runs a build for a site. The build will be scheduled to run at the first opportunity, but it might not start immediately if insufficient account build capacity is available.\n\nFiles for build can be uploaded as a zipped site using one of these methods:\n1. Set Content-Type to 'application/zip' and send the zip file as the raw request body\n2. Set Content-Type to 'multipart/form-data' and include the zip file in the 'zip' field\n",
      operationId: 'createSiteBuild',
    },
  })
  .get('/sites/:site_id/deployed-branches', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteDeployedBranchesParams,
    response: { 200: SitesModel.listSiteDeployedBranchesResponse200, default: 'Error' },
    detail: {
      tags: ['deployedBranch'],
      summary: "List a site's deployed branches",
      operationId: 'listSiteDeployedBranches',
    },
  })
  .put('/sites/:site_id/unlink_repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.unlinkSiteRepoParams,
    response: { 200: 'Site', 404: t.Void() },
    detail: {
      tags: ['site'],
      summary: "Unlink a site's repository",
      description:
        "[Beta] Unlinks the repo from the site.\n\nThis action will also:\n- Delete associated deploy keys\n- Delete outgoing webhooks for the repo\n- Delete the site's build hooks",
      operationId: 'unlinkSiteRepo',
    },
  })
  .put('/sites/:site_id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.enableSiteParams,
    response: { 204: t.Void(), 422: 'Error', default: 'Error' },
    detail: {
      tags: ['site'],
      summary: 'Enable a site',
      description:
        'Re-enables a site that was previously disabled by the user. Sites that were disabled for usage exceeded or marked as spam cannot be re-enabled via this endpoint.',
      operationId: 'enableSite',
    },
  })
  .put('/sites/:site_id/disable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.disableSiteParams,
    query: SitesModel.disableSiteQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['site'],
      summary: 'Disable a site',
      description:
        'Disables a site, preventing it from serving content. The site can be re-enabled later using the enable endpoint.',
      operationId: 'disableSite',
    },
  })
  .get('/sites/:site_id/dns', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getDNSForSiteParams,
    response: { 200: SitesModel.getDNSForSiteResponse200, default: 'Error' },
    detail: {
      tags: ['dnsZone'],
      summary: "Get a site's DNS configuration",
      operationId: 'getDNSForSite',
    },
  })
  .put('/sites/:site_id/dns', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.configureDNSForSiteParams,
    response: { 200: SitesModel.configureDNSForSiteResponse200, default: 'Error' },
    detail: {
      tags: ['dnsZone'],
      summary: "Configure a site's DNS",
      description:
        "Creates any missing DNS zones and records for the site's custom domain and domain aliases. This usually runs automatically when the custom domain is set.",
      operationId: 'configureDNSForSite',
    },
  })
  .put('/sites/:site_id/rollback', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.rollbackSiteDeployParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['deploy'],
      summary: "Roll back a site's production deploy",
      description:
        'Rolls back the production deploy to the deploy referenced by its `rollback_id`. Does nothing if the current production deploy has no `rollback_id`.',
      operationId: 'rollbackSiteDeploy',
    },
  })
  .get('/:account_slug/sites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSitesForAccountParams,
    query: SitesModel.listSitesForAccountQuery,
    response: { 200: SitesModel.listSitesForAccountResponse200, default: 'Error' },
    detail: {
      tags: ['site'],
      summary: "List a team's sites",
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
      operationId: 'listSitesForAccount',
    },
  })
  .post('/:account_slug/sites', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteInTeamParams,
    query: SitesModel.createSiteInTeamQuery,
    body: 'SiteSetup',
    response: { 201: 'Site', default: 'Error' },
    detail: {
      tags: ['site'],
      summary: 'Create a site in a team',
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
      operationId: 'createSiteInTeam',
    },
  })
  .post('/sites/:site_id/agent_runners', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteAgentRunnerParams,
    body: 'AgentRunnerSetup',
    response: {
      200: 'AgentRunner',
      400: 'AgentRunnerError',
      403: 'AgentRunnerError',
      404: 'AgentRunnerError',
      422: 'AgentRunnerError',
      429: 'AgentRunnerError',
      default: 'Error',
    },
    detail: {
      tags: ['agentRunner'],
      summary: 'Start an agent run on a site',
      description: 'Starts an agent run on the site.',
      operationId: 'createSiteAgentRunner',
    },
  })
  .get('/sites/:site_id/service-instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listServiceInstancesForSiteParams,
    response: { 200: SitesModel.listServiceInstancesForSiteResponse200, default: 'Error' },
    detail: {
      tags: ['serviceInstance'],
      summary: "List a site's add-on instances",
      operationId: 'listServiceInstancesForSite',
    },
  })
  .post('/sites/:site_id/services/:addon/instances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createServiceInstanceParams,
    body: SitesModel.createServiceInstanceBody,
    response: { 201: 'ServiceInstance', default: 'Error' },
    detail: {
      tags: ['serviceInstance'],
      summary: 'Create an add-on instance',
      operationId: 'createServiceInstance',
    },
  })
  .get('/sites/:site_id/services/:addon/instances/:instance_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.showServiceInstanceParams,
    response: { 200: 'ServiceInstance', default: 'Error' },
    detail: {
      tags: ['serviceInstance'],
      summary: 'Get an add-on instance',
      operationId: 'showServiceInstance',
    },
  })
  .put('/sites/:site_id/services/:addon/instances/:instance_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateServiceInstanceParams,
    body: SitesModel.updateServiceInstanceBody,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['serviceInstance'],
      summary: 'Update an add-on instance',
      operationId: 'updateServiceInstance',
    },
  })
  .delete('/sites/:site_id/services/:addon/instances/:instance_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteServiceInstanceParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['serviceInstance'],
      summary: 'Delete an add-on instance',
      operationId: 'deleteServiceInstance',
    },
  })
  .get('/sites/:site_id/identity/:identity_id/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getIdentityUserParams,
    response: { 200: 'IdentityUser', default: 'Error' },
    detail: {
      tags: ['identityUser'],
      summary: 'Get an Identity user',
      description:
        "Returns one Identity user by ID. Agent runner tokens receive only the user's ID, email, confirmation, invitation, sign-in, password-reset and email-change timestamps, and the `provider` and `roles` fields of `app_metadata`.",
      operationId: 'getIdentityUser',
    },
  })
  .post('/sites/:site_id/identity/:identity_id/users/lookup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.lookupIdentityUserParams,
    body: SitesModel.lookupIdentityUserBody,
    response: { 200: 'IdentityUser', default: 'Error' },
    detail: {
      tags: ['identityUser'],
      summary: 'Look up an Identity user by email',
      description:
        'Returns the one Identity user with this exact email. Matching ignores case and trailing spaces. Partial matches and pagination are not supported, and an unknown email returns 404. Agent runner tokens receive the same restricted fields as `getIdentityUser`.',
      operationId: 'lookupIdentityUser',
    },
  })
  .get('/sites/:site_id/traffic_splits', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSplitTestsParams,
    response: { 200: 'SplitTests', default: 'Error' },
    detail: {
      tags: ['splitTest'],
      summary: "List a site's split tests",
      operationId: 'getSplitTests',
    },
  })
  .post('/sites/:site_id/traffic_splits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSplitTestParams,
    body: 'SplitTestSetup',
    response: { 201: 'SplitTest', default: 'Error' },
    detail: { tags: ['splitTest'], summary: 'Create a split test', operationId: 'createSplitTest' },
  })
  .get('/sites/:site_id/traffic_splits/:split_test_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSplitTestParams,
    response: { 200: 'SplitTest', default: 'Error' },
    detail: { tags: ['splitTest'], summary: 'Get a split test', operationId: 'getSplitTest' },
  })
  .put('/sites/:site_id/traffic_splits/:split_test_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateSplitTestParams,
    body: 'SplitTestSetup',
    response: { 201: 'SplitTest', default: 'Error' },
    detail: { tags: ['splitTest'], summary: 'Update a split test', operationId: 'updateSplitTest' },
  })
  .post('/sites/:site_id/traffic_splits/:split_test_id/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.enableSplitTestParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['splitTest'],
      summary: 'Publish a split test',
      operationId: 'enableSplitTest',
    },
  })
  .post('/sites/:site_id/traffic_splits/:split_test_id/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.disableSplitTestParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['splitTest'],
      summary: 'Unpublish a split test',
      operationId: 'disableSplitTest',
    },
  })
  .get('/sites/:site_id/dev_servers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteDevServersParams,
    query: SitesModel.listSiteDevServersQuery,
    response: { 200: SitesModel.listSiteDevServersResponse200, default: 'Error' },
    detail: {
      tags: ['devServer'],
      summary: "List a site's dev servers",
      operationId: 'listSiteDevServers',
    },
  })
  .post('/sites/:site_id/dev_servers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteDevServerParams,
    query: SitesModel.createSiteDevServerQuery,
    response: { 200: SitesModel.createSiteDevServerResponse200, default: 'Error' },
    detail: {
      tags: ['devServer'],
      summary: 'Start a dev server',
      operationId: 'createSiteDevServer',
    },
  })
  .delete('/sites/:site_id/dev_servers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteDevServersParams,
    query: SitesModel.deleteSiteDevServersQuery,
    response: { 202: t.Void(), default: 'Error' },
    detail: {
      tags: ['devServer'],
      summary: "Stop a branch's dev servers",
      description: 'Stops all dev servers for a branch. Stopping happens in the background.',
      operationId: 'deleteSiteDevServers',
    },
  })
  .get('/sites/:site_id/dev_servers/:dev_server_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteDevServerParams,
    response: { 200: 'DevServer' },
    detail: { tags: ['devServer'], summary: 'Get a dev server', operationId: 'getSiteDevServer' },
  })
  .post('/sites/:site_id/dev_servers/:dev_server_id/state', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateDevServerStateParams,
    body: SitesModel.updateDevServerStateBody,
    response: { 200: 'DevServer', 409: t.Void() },
    detail: {
      tags: ['devServer'],
      summary: "Update a dev server's state",
      operationId: 'updateDevServerState',
    },
  })
  .get('/sites/:site_id/dev_server_hooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteDevServerHooksParams,
    response: { 200: SitesModel.listSiteDevServerHooksResponse200, default: 'Error' },
    detail: {
      tags: ['devServerHook'],
      summary: "List a site's dev server hooks",
      operationId: 'listSiteDevServerHooks',
    },
  })
  .post('/sites/:site_id/dev_server_hooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteDevServerHookParams,
    body: 'DevServerHookSetup',
    response: { 201: 'DevServerHook', default: 'Error' },
    detail: {
      tags: ['devServerHook'],
      summary: 'Create a dev server hook',
      operationId: 'createSiteDevServerHook',
    },
  })
  .get('/sites/:site_id/dev_server_hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteDevServerHookParams,
    response: { 200: 'DevServerHook', default: 'Error' },
    detail: {
      tags: ['devServerHook'],
      summary: 'Get a dev server hook',
      operationId: 'getSiteDevServerHook',
    },
  })
  .put('/sites/:site_id/dev_server_hooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.updateSiteDevServerHookParams,
    body: 'DevServerHookSetup',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['devServerHook'],
      summary: 'Update a dev server hook',
      operationId: 'updateSiteDevServerHook',
    },
  })
  .delete('/sites/:site_id/dev_server_hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteDevServerHookParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['devServerHook'],
      summary: 'Delete a dev server hook',
      operationId: 'deleteSiteDevServerHook',
    },
  })
  .get('/sites/:site_id/ai-gateway/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getAIGatewayTokenParams,
    response: { 200: 'AiGatewayToken', 404: t.Void(), default: 'Error' },
    detail: {
      tags: ['aiGateway'],
      summary: "Get a site's AI Gateway token",
      description: 'Returns an AI Gateway token for a specific site',
      operationId: 'getAIGatewayToken',
    },
  })
  .get('/sites/:site_id/database', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteDatabaseParams,
    query: SitesModel.getSiteDatabaseQuery,
    response: { 200: 'DatabaseResponse', default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Get a site database',
      description: 'Returns the database connection string for the specified site.',
      operationId: 'getSiteDatabase',
    },
  })
  .post('/sites/:site_id/database', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteDatabaseParams,
    body: 'CreateDatabaseRequest',
    response: { 200: 'DatabaseResponse', 201: 'DatabaseResponse', default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Create a site database',
      description:
        "Creates a new database for the specified site. If a database already exists, returns the existing connection string. The database region defaults to the site's functions region if not specified.",
      operationId: 'createSiteDatabase',
    },
  })
  .delete('/sites/:site_id/database', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteDatabaseParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Delete a site database',
      description:
        'Deletes the database and all associated branches and snapshots for the specified site.',
      operationId: 'deleteSiteDatabase',
    },
  })
  .post('/sites/:site_id/database/branch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteDatabaseBranchParams,
    body: 'CreateDatabaseBranchRequest',
    response: { 200: 'DatabaseBranchResponse', 201: 'DatabaseBranchResponse', default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Create a database branch',
      description:
        'Creates a new database branch. If a branch already exists for the specified branch ID, returns the existing connection string.',
      operationId: 'createSiteDatabaseBranch',
    },
  })
  .get('/sites/:site_id/database/branches', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteDatabaseBranchesParams,
    response: { 200: 'DatabaseBranchesResponse', default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'List database branches',
      description: "Returns all branches for the site's database with compute status and metadata.",
      operationId: 'listSiteDatabaseBranches',
    },
  })
  .get('/sites/:site_id/database/branch/:branch_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteDatabaseBranchParams,
    query: SitesModel.getSiteDatabaseBranchQuery,
    response: { 200: 'DatabaseBranchResponse', 404: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Get a database branch',
      description: 'Returns the database branch connection string for a specific branch.',
      operationId: 'getSiteDatabaseBranch',
    },
  })
  .delete('/sites/:site_id/database/branch/:branch_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteDatabaseBranchParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Delete a database branch',
      description: 'Deletes a database branch.',
      operationId: 'deleteSiteDatabaseBranch',
    },
  })
  .post('/sites/:site_id/database/branch/:branch_id/reset', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.resetSiteDatabaseBranchParams,
    query: SitesModel.resetSiteDatabaseBranchQuery,
    body: 'ResetDatabaseBranchRequest',
    response: {
      200: 'ResetDatabaseBranchResponse',
      400: t.Void(),
      404: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['database'],
      summary: 'Reset a database branch',
      description:
        'Resets a non-production database branch by re-forking it from a source branch (defaults to the production branch). If the target branch is already in sync with the source, returns the existing connection string without performing a reset, unless `force=true` is passed. The production branch cannot be reset.',
      operationId: 'resetSiteDatabaseBranch',
    },
  })
  .put('/sites/:site_id/database/branch/:branch_id/compute/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.setSiteDatabaseBranchComputeSettingsParams,
    body: 'DatabaseComputeSettingsRequest',
    response: { 200: 'DatabaseComputeSettings', 403: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: "Set a database branch's compute settings",
      description:
        'Sets compute settings for a specific database branch, overriding project-level settings. Requires a Pro or higher plan.',
      operationId: 'setSiteDatabaseBranchComputeSettings',
    },
  })
  .get('/sites/:site_id/database/compute/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteDatabaseComputeSettingsParams,
    response: { 200: 'DatabaseComputeSettings', 403: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Get database compute settings',
      description:
        'Returns the project-level compute settings for the database. Returns effective settings (custom or tier defaults). Requires a Pro or higher plan.',
      operationId: 'getSiteDatabaseComputeSettings',
    },
  })
  .put('/sites/:site_id/database/compute/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.setSiteDatabaseComputeSettingsParams,
    body: 'DatabaseComputeSettingsRequest',
    response: { 200: 'DatabaseComputeSettings', 403: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Set database compute settings',
      description:
        'Sets project-level compute settings for the database. Applied to new branches. Can be overridden per-branch. Requires a Pro or higher plan.',
      operationId: 'setSiteDatabaseComputeSettings',
    },
  })
  .delete('/sites/:site_id/database/compute/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.clearSiteDatabaseComputeSettingsParams,
    response: { 204: t.Void(), 403: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Reset database compute settings to defaults',
      description:
        'Resets project-level compute settings to tier defaults. Requires a Pro or higher plan.',
      operationId: 'clearSiteDatabaseComputeSettings',
    },
  })
  .get('/sites/:site_id/database/migrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteDatabaseMigrationsParams,
    query: SitesModel.listSiteDatabaseMigrationsQuery,
    response: {
      200: 'ListDatabaseMigrationsResponse',
      404: t.Void(),
      423: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['database'],
      summary: 'List database migrations',
      description:
        'Returns the list of migrations available for the specified branch, indicating which ones have been applied to the database.',
      operationId: 'listSiteDatabaseMigrations',
    },
  })
  .get('/sites/:site_id/database/migrations/:deploy_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSiteDatabaseMigrationParams,
    query: SitesModel.getSiteDatabaseMigrationQuery,
    response: { 200: 'DatabaseMigrationDetail', 404: t.Void(), 423: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Get a database migration',
      description: 'Returns the contents of a named migration for the specified branch.',
      operationId: 'getSiteDatabaseMigration',
    },
  })
  .post('/sites/:site_id/database/migrations/:deploy_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.runSiteDatabaseMigrationsParams,
    body: 'RunDatabaseMigrationsRequest',
    response: { 200: t.Void(), 409: t.Void(), 422: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Run database migrations for a deploy',
      description:
        'Runs database migrations for the specified deploy. Finds the deploy and determines the appropriate branch.',
      operationId: 'runSiteDatabaseMigrations',
    },
  })
  .post('/sites/:site_id/database/snapshot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.createSiteDatabaseSnapshotParams,
    body: 'CreateDatabaseSnapshotRequest',
    response: { 201: 'DatabaseSnapshot', default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Create a database snapshot',
      description:
        'Creates a point-in-time snapshot of a database branch. Defaults to the production branch if no branch name is specified.',
      operationId: 'createSiteDatabaseSnapshot',
    },
  })
  .get('/sites/:site_id/database/snapshots', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.listSiteDatabaseSnapshotsParams,
    response: { 200: 'DatabaseSnapshotsResponse', default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'List database snapshots',
      description: "Returns all snapshots for the site's database.",
      operationId: 'listSiteDatabaseSnapshots',
    },
  })
  .delete('/sites/:site_id/database/snapshot/:snapshot_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SitesModel.deleteSiteDatabaseSnapshotParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Delete a database snapshot',
      description: 'Deletes a database snapshot.',
      operationId: 'deleteSiteDatabaseSnapshot',
    },
  })
  .post('/sites/:site_id/database/snapshot/:snapshot_id/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.restoreSiteDatabaseSnapshotParams,
    body: 'RestoreDatabaseSnapshotRequest',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['database'],
      summary: 'Restore a database snapshot',
      description:
        'Restores a snapshot to a database branch. Defaults to the production branch if no branch_name is specified.',
      operationId: 'restoreSiteDatabaseSnapshot',
    },
  })
