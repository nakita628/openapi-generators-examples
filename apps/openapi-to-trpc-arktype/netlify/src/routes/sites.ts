import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentRunnerSchema,
  AiGatewayTokenSchema,
  AssetPublicSignatureSchema,
  AssetSchema,
  AssetSignatureSchema,
  BuildHookSchema,
  BuildSchema,
  DatabaseBranchResponseSchema,
  DatabaseBranchesResponseSchema,
  DatabaseComputeSettingsSchema,
  DatabaseMigrationDetailSchema,
  DatabaseResponseSchema,
  DatabaseSnapshotMetadataSchema,
  DatabaseSnapshotSchema,
  DatabaseSnapshotsResponseSchema,
  DeployEnvironmentVariableSchema,
  DeploySchema,
  DeployedBranchSchema,
  DevServerHookSchema,
  DevServerSchema,
  DnsZoneSchema,
  ExcludedFunctionRouteSchema,
  FileSchema,
  FormSchema,
  FunctionConfigSchema,
  FunctionRouteSchema,
  FunctionScheduleSchema,
  IdentityUserSchema,
  ListDatabaseMigrationsResponseSchema,
  MetadataSchema,
  ResetDatabaseBranchResponseSchema,
  ServiceInstanceSchema,
  SiteFunctionSchema,
  SiteSchema,
  SiteSetupSchema,
  SniCertificateSchema,
  SnippetSchema,
  SplitTestSchema,
  SplitTestsSchema,
  SubmissionSchema,
} from '../components'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSites: t.procedure
    .input(
      type({
        'name?': 'string',
        'filter?': "'all' | 'owner' | 'guest'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SiteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSites: t.procedure
    .input(type({ 'configure_dns?': 'boolean', body: SiteSetupSchema }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteId: t.procedure
    .input(type({ site_id: 'string' }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteId: t.procedure.input(type({ site_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSitesSiteId: t.procedure
    .input(type({ site_id: 'string', body: SiteSetupSchema }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSsl: t.procedure
    .input(type({ site_id: 'string' }))
    .output(SniCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdSsl: t.procedure
    .input(
      type({
        site_id: 'string',
        'certificate?': 'string',
        'key?': 'string',
        'ca_certificates?': 'string',
      }),
    )
    .output(SniCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSslCertificates: t.procedure
    .input(type({ site_id: 'string', domain: 'string' }))
    .output(type(SniCertificateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFunctions: t.procedure
    .input(type({ site_id: 'string', 'filter?': 'string' }))
    .output(type(SiteFunctionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdForms: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(FormSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdFormsFormId: t.procedure
    .input(type({ site_id: 'string', form_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSubmissions: t.procedure
    .input(
      type({
        site_id: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SubmissionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFiles: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(FileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssets: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(AssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdAssets: t.procedure
    .input(
      type({
        site_id: 'string',
        name: 'string',
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        content_type: 'string',
        'visibility?': 'string',
      }),
    )
    .output(AssetSignatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssetsAssetId: t.procedure
    .input(type({ site_id: 'string', asset_id: 'string' }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdAssetsAssetId: t.procedure
    .input(type({ site_id: 'string', asset_id: 'string', state: 'string' }))
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdAssetsAssetId: t.procedure
    .input(type({ site_id: 'string', asset_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssetsAssetIdPublicSignature: t.procedure
    .input(type({ site_id: 'string', asset_id: 'string' }))
    .output(AssetPublicSignatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFilesFilePath: t.procedure
    .input(type({ site_id: 'string', file_path: 'string' }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSnippets: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(SnippetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdSnippets: t.procedure
    .input(
      type({
        site_id: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'title?': 'string',
        'general?': 'string',
        'general_position?': 'string',
        'goal?': 'string',
        'goal_position?': 'string',
      }),
    )
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSnippetsSnippetId: t.procedure
    .input(type({ site_id: 'string', snippet_id: 'string' }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdSnippetsSnippetId: t.procedure
    .input(
      type({
        site_id: 'string',
        snippet_id: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'title?': 'string',
        'general?': 'string',
        'general_position?': 'string',
        'goal?': 'string',
        'goal_position?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdSnippetsSnippetId: t.procedure
    .input(type({ site_id: 'string', snippet_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdMetadata: t.procedure
    .input(type({ site_id: 'string' }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdMetadata: t.procedure
    .input(type({ site_id: 'string', body: MetadataSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuildHooks: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(BuildHookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdBuildHooks: t.procedure
    .input(type({ site_id: 'string', 'title?': 'string', 'branch?': 'string' }))
    .output(BuildHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuildHooksId: t.procedure
    .input(type({ site_id: 'string', id: 'string' }))
    .output(BuildHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdBuildHooksId: t.procedure
    .input(type({ site_id: 'string', id: 'string', 'title?': 'string', 'branch?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdBuildHooksId: t.procedure
    .input(type({ site_id: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploys: t.procedure
    .input(
      type({
        site_id: 'string',
        'deploy-previews?': 'boolean',
        'production?': 'boolean',
        'state?':
          "'new' | 'pending_review' | 'accepted' | 'rejected' | 'enqueued' | 'building' | 'uploading' | 'uploaded' | 'preparing' | 'prepared' | 'processing' | 'processed' | 'ready' | 'error' | 'retrying'",
        'branch?': 'string',
        'latest-published?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(DeploySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploys: t.procedure
    .input(
      type({
        site_id: 'string',
        'deploy-previews?': 'boolean',
        'production?': 'boolean',
        'state?':
          "'new' | 'pending_review' | 'accepted' | 'rejected' | 'enqueued' | 'building' | 'uploading' | 'uploaded' | 'preparing' | 'prepared' | 'processing' | 'processed' | 'ready' | 'error' | 'retrying'",
        'branch?': 'string',
        'latest-published?': 'boolean',
        'title?': 'string',
        'files?': type({}).describe(
          'A hash mapping file paths to SHA1 digests of the file contents.',
        ),
        'zip?': type('File').describe(
          "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
        ),
        'draft?': 'boolean',
        'async?': 'boolean',
        'functions?': type({}),
        'edge_functions?': type({}).describe(
          "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
        ),
        'server?': type({
          sha: type('string').describe('The SHA256 digest of the server bundle.'),
          'region?': type('string').describe(
            'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
          ),
          'instance_size?': type("'small' | 'medium' | 'large'").describe(
            'The size of the instances the server runs on. A default size is used when\nabsent.\n',
          ),
          'routes?': type(FunctionRouteSchema).array().describe('The paths the server handles.'),
          'excluded_routes?': type(ExcludedFunctionRouteSchema)
            .array()
            .describe('Paths within `routes` that the server does not handle.'),
          'runtime_version?': type('string').describe(
            'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
          ),
          'scale?': type({
            'min?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            )
              .or('null')
              .describe(
                'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
              ),
            'max?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            )
              .or('null')
              .describe(
                "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
              ),
          }).describe('How many instances of the server run.'),
        }).describe(
          "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
        ),
        'function_schedules?': type(FunctionScheduleSchema).array(),
        'functions_config?': type({ '[string]': FunctionConfigSchema }),
        'framework?': 'string',
        'framework_version?': 'string',
        'environment?': type(DeployEnvironmentVariableSchema)
          .array()
          .describe(
            'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
          ),
      }),
    )
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploysDeployId: t.procedure
    .input(type({ site_id: 'string', deploy_id: 'string' }))
    .output(DeploySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDeploysDeployId: t.procedure
    .input(
      type({
        site_id: 'string',
        deploy_id: 'string',
        'commit_ref?': 'string',
        'files?': type({}).describe(
          'A hash mapping file paths to SHA1 digests of the file contents.',
        ),
        'zip?': type('File').describe(
          "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
        ),
        'draft?': 'boolean',
        'async?': 'boolean',
        'functions?': type({}),
        'edge_functions?': type({}).describe(
          "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
        ),
        'server?': type({
          sha: type('string').describe('The SHA256 digest of the server bundle.'),
          'region?': type('string').describe(
            'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
          ),
          'instance_size?': type("'small' | 'medium' | 'large'").describe(
            'The size of the instances the server runs on. A default size is used when\nabsent.\n',
          ),
          'routes?': type(FunctionRouteSchema).array().describe('The paths the server handles.'),
          'excluded_routes?': type(ExcludedFunctionRouteSchema)
            .array()
            .describe('Paths within `routes` that the server does not handle.'),
          'runtime_version?': type('string').describe(
            'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
          ),
          'scale?': type({
            'min?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            )
              .or('null')
              .describe(
                'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
              ),
            'max?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            )
              .or('null')
              .describe(
                "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
              ),
          }).describe('How many instances of the server run.'),
        }).describe(
          "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
        ),
        'function_schedules?': type(FunctionScheduleSchema).array(),
        'functions_config?': type({ '[string]': FunctionConfigSchema }),
        'branch?': 'string',
        'framework?': 'string',
        'framework_version?': 'string',
        'environment?': type(DeployEnvironmentVariableSchema)
          .array()
          .describe(
            'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
          ),
      }),
    )
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDeploysDeployId: t.procedure
    .input(type({ deploy_id: 'string', site_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploysDeployIdRestore: t.procedure
    .input(type({ site_id: 'string', deploy_id: 'string' }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuilds: t.procedure
    .input(
      type({
        site_id: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BuildSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdBuilds: t.procedure
    .input(
      type({
        site_id: 'string',
        'branch?': 'string',
        'clear_cache?': 'boolean',
        'commit_sha?': 'string',
        'draft?': 'boolean',
        'image?': 'string',
        'review_id?': 'number.integer',
        'template_id?': 'string',
        'title?': 'string',
      }),
    )
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeployedBranches: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(DeployedBranchSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdUnlinkRepo: t.procedure
    .input(type({ site_id: 'string' }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdEnable: t.procedure.input(type({ site_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSitesSiteIdDisable: t.procedure
    .input(type({ site_id: 'string', reason: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDns: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(DnsZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDns: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(DnsZoneSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdRollback: t.procedure.input(type({ site_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSitesSiteIdAgentRunners: t.procedure
    .input(
      type({
        site_id: 'string',
        prompt: 'string',
        'branch?': type('string').describe(
          "Branch to start from. Defaults to the site's production branch.",
        ),
        'deploy_id?': type('string').describe(
          'Deploy to start from. Takes precedence over `branch`.',
        ),
        'agent?': type('string').describe('Agent to run, for example `claude` or `codex`.'),
        'model?': type('string').describe(
          'Model for the agent to use. Omit to let Netlify choose.',
        ),
        'effort?': type("'low' | 'medium' | 'high'").describe(
          'Reasoning effort. Omit to let the agent decide.',
        ),
        'mode?': type("'normal' | 'ask'").describe(
          '`normal` (the default) changes code; `ask` answers questions without changing code.',
        ),
      }),
    )
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdServiceInstances: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(ServiceInstanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdServicesAddonInstances: t.procedure
    .input(type({ site_id: 'string', addon: 'string', body: type({}) }))
    .output(ServiceInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(type({ site_id: 'string', addon: 'string', instance_id: 'string' }))
    .output(ServiceInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(type({ site_id: 'string', addon: 'string', instance_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(type({ site_id: 'string', addon: 'string', instance_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdIdentityIdentityIdUsersUserId: t.procedure
    .input(type({ site_id: 'string', identity_id: 'string', user_id: 'string' }))
    .output(IdentityUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdIdentityIdentityIdUsersLookup: t.procedure
    .input(type({ site_id: 'string', identity_id: 'string', email: 'string' }))
    .output(IdentityUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTrafficSplits: t.procedure
    .input(type({ site_id: 'string' }))
    .output(SplitTestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplits: t.procedure
    .input(type({ site_id: 'string', 'branch_tests?': type({}) }))
    .output(SplitTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTrafficSplitsSplitTestId: t.procedure
    .input(type({ site_id: 'string', split_test_id: 'string' }))
    .output(SplitTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdTrafficSplitsSplitTestId: t.procedure
    .input(type({ site_id: 'string', split_test_id: 'string', 'branch_tests?': type({}) }))
    .output(SplitTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplitsSplitTestIdPublish: t.procedure
    .input(type({ site_id: 'string', split_test_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublish: t.procedure
    .input(type({ site_id: 'string', split_test_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServers: t.procedure
    .input(
      type({
        site_id: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(DevServerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServers: t.procedure
    .input(type({ site_id: 'string', 'branch?': 'string' }))
    .output(type(DevServerSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDevServers: t.procedure
    .input(type({ site_id: 'string', 'branch?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServersDevServerId: t.procedure
    .input(type({ site_id: 'string', dev_server_id: 'string' }))
    .output(DevServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServersDevServerIdState: t.procedure
    .input(
      type({
        site_id: 'string',
        dev_server_id: 'string',
        state: "'starting' | 'live' | 'error' | 'done'",
        'task_id?': 'string',
        'error?': 'string',
      }),
    )
    .output(DevServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServerHooks: t.procedure
    .input(type({ site_id: 'string' }))
    .output(type(DevServerHookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServerHooks: t.procedure
    .input(
      type({
        site_id: 'string',
        'title?': 'string',
        'branch?': 'string',
        'type?': "'new_dev_server' | 'content_refresh'",
      }),
    )
    .output(DevServerHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServerHooksId: t.procedure
    .input(type({ site_id: 'string', id: 'string' }))
    .output(DevServerHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDevServerHooksId: t.procedure
    .input(
      type({
        site_id: 'string',
        id: 'string',
        'title?': 'string',
        'branch?': 'string',
        'type?': "'new_dev_server' | 'content_refresh'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDevServerHooksId: t.procedure
    .input(type({ site_id: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAiGatewayToken: t.procedure
    .input(type({ site_id: 'string' }))
    .output(AiGatewayTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabase: t.procedure
    .input(type({ site_id: 'string', 'role?': "'netlifydb_owner' | 'netlifydb_readonly'" }))
    .output(DatabaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabase: t.procedure
    .input(
      type({
        site_id: 'string',
        'region?': type('string').describe(
          "The region where the database should be created. Defaults to the site's functions region if not specified.",
        ),
      }),
    )
    .output(DatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabase: t.procedure.input(type({ site_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSitesSiteIdDatabaseBranch: t.procedure
    .input(
      type({
        site_id: 'string',
        'parent_branch_id?': type('string').describe(
          'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
        ),
        branch_id: type('string').describe('The branch identifier'),
        'metadata?': type('unknown').describe('Arbitrary metadata to associate with the branch'),
      }),
    )
    .output(DatabaseBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseBranches: t.procedure
    .input(type({ site_id: 'string' }))
    .output(DatabaseBranchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseBranchBranchId: t.procedure
    .input(
      type({
        site_id: 'string',
        branch_id: 'string',
        'role?': "'netlifydb_owner' | 'netlifydb_readonly'",
      }),
    )
    .output(DatabaseBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseBranchBranchId: t.procedure
    .input(type({ site_id: 'string', branch_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseBranchBranchIdReset: t.procedure
    .input(
      type({
        site_id: 'string',
        branch_id: 'string',
        'force?': 'boolean',
        'role?': "'netlifydb_owner' | 'netlifydb_readonly'",
        'source_branch_id?': type('string').describe(
          'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
        ),
      }),
    )
    .output(ResetDatabaseBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDatabaseBranchBranchIdComputeSettings: t.procedure
    .input(
      type({
        site_id: 'string',
        branch_id: 'string',
        'min_cu?': type('number >= 0.25 & number <= 16 | null').describe(
          'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
        ),
        'max_cu?': type('number >= 0.25 & number <= 16 | null').describe(
          'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
        ),
        'sleep_timeout_seconds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        )
          .or('null')
          .describe(
            'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
          ),
      }),
    )
    .output(DatabaseComputeSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(type({ site_id: 'string' }))
    .output(DatabaseComputeSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(
      type({
        site_id: 'string',
        'min_cu?': type('number >= 0.25 & number <= 16 | null').describe(
          'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
        ),
        'max_cu?': type('number >= 0.25 & number <= 16 | null').describe(
          'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
        ),
        'sleep_timeout_seconds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        )
          .or('null')
          .describe(
            'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
          ),
      }),
    )
    .output(DatabaseComputeSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(type({ site_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseMigrations: t.procedure
    .input(type({ site_id: 'string', 'branch?': 'string' }))
    .output(ListDatabaseMigrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseMigrationsName: t.procedure
    .input(type({ site_id: 'string', name: 'string', 'branch?': 'string' }))
    .output(DatabaseMigrationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseMigrationsDeployId: t.procedure
    .input(
      type({
        site_id: 'string',
        deploy_id: 'string',
        'dry_run?': type('boolean').describe(
          'If true, validates migrations without applying them.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseSnapshot: t.procedure
    .input(
      type({
        site_id: 'string',
        'branch_id?': type('string').describe(
          'The ID of the branch to snapshot. Defaults to "production" if not specified.',
        ),
        'name?': type('string').describe('A name for the snapshot'),
        'metadata?': DatabaseSnapshotMetadataSchema,
      }),
    )
    .output(DatabaseSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseSnapshots: t.procedure
    .input(type({ site_id: 'string' }))
    .output(DatabaseSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseSnapshotSnapshotId: t.procedure
    .input(type({ site_id: 'string', snapshot_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseSnapshotSnapshotIdRestore: t.procedure
    .input(
      type({
        site_id: 'string',
        snapshot_id: 'string',
        'branch_id?': type('string').describe(
          'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
