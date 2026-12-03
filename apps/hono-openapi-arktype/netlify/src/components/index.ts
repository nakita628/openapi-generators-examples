import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CreateDatabaseRequestSchema = type({
  'region?': type('string').describe(
    "The region where the database should be created. Defaults to the site's functions region if not specified.",
  ),
})
  .describe('Request body for creating a database')
  .configure({ ref: 'createDatabaseRequest' })

export type CreateDatabaseRequest = typeof CreateDatabaseRequestSchema.infer

export const DatabaseResponseSchema = type({
  'connection_string?': type('string').describe('The connection string for the database'),
})
  .describe('Response containing the database connection string')
  .configure({ ref: 'databaseResponse' })

export type DatabaseResponse = typeof DatabaseResponseSchema.infer

export const CreateDatabaseBranchRequestSchema = type({
  'parent_branch_id?': type('string').describe(
    'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
  ),
  branch_id: type('string').describe('The branch identifier'),
  'metadata?': type('unknown').describe('Arbitrary metadata to associate with the branch'),
})
  .describe('Request body for creating a database branch')
  .configure({ ref: 'createDatabaseBranchRequest' })

export type CreateDatabaseBranchRequest = typeof CreateDatabaseBranchRequestSchema.infer

export const DatabaseBranchResponseSchema = type({
  'connection_string?': type('string').describe('The connection string for the database branch'),
  'metadata?': type('unknown').describe('Metadata associated with the branch'),
})
  .describe('Response containing the database branch connection string')
  .configure({ ref: 'databaseBranchResponse' })

export type DatabaseBranchResponse = typeof DatabaseBranchResponseSchema.infer

export const DatabaseBranchComputeSchema = type({
  'current_state?': type("'active' | 'idle'").describe('The current state of the compute endpoint'),
  'autoscaling_limit_min_cu?': type('number').describe('Minimum compute units for autoscaling'),
  'autoscaling_limit_max_cu?': type('number').describe('Maximum compute units for autoscaling'),
  'suspend_timeout_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Seconds of inactivity before the compute endpoint is suspended'),
  'last_active?': type('string').describe('When the compute endpoint was last active'),
})
  .describe('Compute endpoint status for a branch')
  .configure({ ref: 'databaseBranchCompute' })

export type DatabaseBranchCompute = typeof DatabaseBranchComputeSchema.infer

export const DatabaseBranchDetailSchema = type({
  'branch_id?': type('string').describe('The branch identifier'),
  'name?': type('string').describe('The branch name'),
  'connection_string?': type('string').describe('The connection string for the branch'),
  'state?': type("'init' | 'creating' | 'resetting' | 'ready' | 'archived'").describe(
    'The current state of the branch',
  ),
  'logical_size_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The logical size of the branch in bytes'),
  'created_at?': type('string').describe('When the branch was created'),
  'updated_at?': type('string').describe('When the branch was last updated'),
  'last_active_at?': type('string').describe('When the branch was last active'),
  'compute?': DatabaseBranchComputeSchema,
  'metadata?': type('unknown').describe('Metadata associated with the branch'),
})
  .describe('Detailed information about a database branch')
  .configure({ ref: 'databaseBranchDetail' })

export type DatabaseBranchDetail = typeof DatabaseBranchDetailSchema.infer

export const DatabaseBranchesResponseSchema = type({
  'branches?': type(DatabaseBranchDetailSchema).array().describe('List of database branches'),
})
  .describe('Response containing a list of database branches')
  .configure({ ref: 'databaseBranchesResponse' })

export type DatabaseBranchesResponse = typeof DatabaseBranchesResponseSchema.infer

export const DatabaseSnapshotMetadataSchema = type({
  'deploy?': type('unknown').describe('Deploy information associated with the snapshot'),
  'source?': type('string').describe('The source that created the snapshot'),
})
  .describe('Metadata associated with a snapshot')
  .configure({ ref: 'databaseSnapshotMetadata' })

export type DatabaseSnapshotMetadata = typeof DatabaseSnapshotMetadataSchema.infer

export const CreateDatabaseSnapshotRequestSchema = type({
  'branch_id?': type('string').describe(
    'The ID of the branch to snapshot. Defaults to "production" if not specified.',
  ),
  'name?': type('string').describe('A name for the snapshot'),
  'metadata?': DatabaseSnapshotMetadataSchema,
})
  .describe('Request body for creating a database snapshot')
  .configure({ ref: 'createDatabaseSnapshotRequest' })

export type CreateDatabaseSnapshotRequest = typeof CreateDatabaseSnapshotRequestSchema.infer

export const DatabaseSnapshotSchema = type({
  'id?': type('string').describe('The unique identifier of the snapshot'),
  'source_branch_id?': type('string').describe('The ID of the branch that was snapshotted'),
  'manual?': type('boolean').describe('Whether this snapshot was manually created'),
  'created_at?': type('string').describe('When the snapshot was created'),
  'expires_at?': type('string').describe('When the snapshot expires'),
  'timestamp?': type('string').describe('The point-in-time timestamp of the snapshot'),
  'metadata?': DatabaseSnapshotMetadataSchema,
})
  .describe('A point-in-time snapshot of a database branch')
  .configure({ ref: 'databaseSnapshot' })

export type DatabaseSnapshot = typeof DatabaseSnapshotSchema.infer

export const DatabaseSnapshotsResponseSchema = type({
  'snapshots?': type(DatabaseSnapshotSchema).array().describe('List of database snapshots'),
})
  .describe('Response containing a list of database snapshots')
  .configure({ ref: 'databaseSnapshotsResponse' })

export type DatabaseSnapshotsResponse = typeof DatabaseSnapshotsResponseSchema.infer

export const RestoreDatabaseSnapshotRequestSchema = type({
  'branch_id?': type('string').describe(
    'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
  ),
})
  .describe('Request body for restoring a database snapshot')
  .configure({ ref: 'restoreDatabaseSnapshotRequest' })

export type RestoreDatabaseSnapshotRequest = typeof RestoreDatabaseSnapshotRequestSchema.infer

export const DatabaseComputeSettingsRequestSchema = type({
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
  )
    .or('null')
    .describe(
      'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
    ),
})
  .describe(
    'Request body for setting compute settings. All fields are optional; only provided fields are updated.',
  )
  .configure({ ref: 'databaseComputeSettingsRequest' })

export type DatabaseComputeSettingsRequest = typeof DatabaseComputeSettingsRequestSchema.infer

export const DatabaseComputeSettingsSchema = type({
  'min_cu?': type('number').describe('Minimum compute units'),
  'max_cu?': type('number').describe('Maximum compute units'),
  'sleep_timeout_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Seconds of inactivity before suspension'),
})
  .describe('Compute settings for a database or branch')
  .configure({ ref: 'databaseComputeSettings' })

export type DatabaseComputeSettings = typeof DatabaseComputeSettingsSchema.infer

export const RunDatabaseMigrationsRequestSchema = type({
  'dry_run?': type('boolean').describe('If true, validates migrations without applying them.'),
})
  .describe('Request body for running database migrations')
  .configure({ ref: 'runDatabaseMigrationsRequest' })

export type RunDatabaseMigrationsRequest = typeof RunDatabaseMigrationsRequestSchema.infer

export const ResetDatabaseBranchRequestSchema = type({
  'source_branch_id?': type('string').describe(
    'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
  ),
})
  .describe('Request body for resetting a database branch')
  .configure({ ref: 'resetDatabaseBranchRequest' })

export type ResetDatabaseBranchRequest = typeof ResetDatabaseBranchRequestSchema.infer

export const ResetDatabaseBranchResponseSchema = type({
  'reset?': type('boolean').describe(
    'Whether the branch was actually re-forked. False when the target was already in sync with the source and `force=true` was not set.',
  ),
  'connection_string?': type('string').describe(
    'The connection string for the reset (or unchanged) branch',
  ),
  'metadata?': type('unknown').describe('Metadata associated with the branch'),
})
  .describe('Response for a database branch reset')
  .configure({ ref: 'resetDatabaseBranchResponse' })

export type ResetDatabaseBranchResponse = typeof ResetDatabaseBranchResponseSchema.infer

export const DatabaseMigrationSchema = type({
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The migration version number'),
  'name?': type('string').describe('The migration name'),
  'path?': type('string').describe('The path to the migration file in the deploy bundle'),
  'applied?': type('boolean').describe('Whether this migration has been applied to the branch'),
})
  .describe('A migration available to a database branch')
  .configure({ ref: 'databaseMigration' })

export type DatabaseMigration = typeof DatabaseMigrationSchema.infer

export const ListDatabaseMigrationsResponseSchema = type({
  'migrations?': type(DatabaseMigrationSchema).array().describe('List of migrations'),
})
  .describe('Response containing the list of migrations for a branch')
  .configure({ ref: 'listDatabaseMigrationsResponse' })

export type ListDatabaseMigrationsResponse = typeof ListDatabaseMigrationsResponseSchema.infer

export const DatabaseMigrationDetailSchema = type({
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The migration version number'),
  'name?': type('string').describe('The migration name'),
  'path?': type('string').describe('The path to the migration file in the deploy bundle'),
  'content?': type('string').describe('The raw contents of the migration file'),
})
  .describe('A migration with its file contents')
  .configure({ ref: 'databaseMigrationDetail' })

export type DatabaseMigrationDetail = typeof DatabaseMigrationDetailSchema.infer

export const DeployValidationsReportSecretScanResultSchema = type({
  'scannedFilesCount?': type('number.integer').describe('The number of files scanned'),
  'secretsScanMatches?': type('string[]').describe('The list of secrets scan matches'),
}).configure({ ref: 'DeployValidationsReport_SecretScanResult' })

export type DeployValidationsReportSecretScanResult =
  typeof DeployValidationsReportSecretScanResultSchema.infer

export const DeployValidationsReportSchema = type({
  'id?': type('string').describe('The id of the deploy validations report'),
  'deploy_id?': type('string').describe('The id of the deploy'),
  'secret_scan_result?': DeployValidationsReportSecretScanResultSchema,
}).configure({ ref: 'DeployValidationsReport' })

export type DeployValidationsReport = typeof DeployValidationsReportSchema.infer

export const SplitTestSetupSchema = type({ 'branch_tests?': type({}) }).configure({
  ref: 'splitTestSetup',
})

export type SplitTestSetup = typeof SplitTestSetupSchema.infer

export const SplitTestSchema = type({
  'id?': 'string',
  'site_id?': 'string',
  'name?': 'string',
  'path?': 'string',
  'branches?': type(type({})).array(),
  'active?': 'boolean',
  'created_at?': 'string',
  'updated_at?': 'string',
  'unpublished_at?': 'string',
}).configure({ ref: 'splitTest' })

export type SplitTest = typeof SplitTestSchema.infer

export const SplitTestsSchema = type(SplitTestSchema).array().configure({ ref: 'splitTests' })

export type SplitTests = typeof SplitTestsSchema.infer

export const ServiceInstanceSchema = type({
  'id?': 'string',
  'url?': 'string',
  'config?': type({}),
  'external_attributes?': type({}),
  'service_slug?': 'string',
  'service_path?': 'string',
  'service_name?': 'string',
  'env?': type({}),
  'snippets?': type(type({})).array(),
  'auth_url?': 'string',
  'created_at?': 'string',
  'updated_at?': 'string',
}).configure({ ref: 'serviceInstance' })

export type ServiceInstance = typeof ServiceInstanceSchema.infer

export const ServiceSchema = type({
  'id?': 'string',
  'name?': 'string',
  'slug?': 'string',
  'service_path?': 'string',
  'long_description?': 'string',
  'description?': 'string',
  'events?': type(type({})).array(),
  'tags?': 'string[]',
  'icon?': 'string',
  'manifest_url?': 'string',
  'environments?': 'string[]',
  'created_at?': 'string',
  'updated_at?': 'string',
}).configure({ ref: 'service' })

export type Service = typeof ServiceSchema.infer

export const FunctionScheduleSchema = type({ 'name?': 'string', 'cron?': 'string' }).configure({
  ref: 'functionSchedule',
})

export type FunctionSchedule = typeof FunctionScheduleSchema.infer

export const DeploySchema = type({
  'id?': 'string',
  'site_id?': 'string',
  'user_id?': 'string',
  'build_id?': 'string',
  'state?': 'string',
  'name?': 'string',
  'url?': 'string',
  'ssl_url?': 'string',
  'admin_url?': 'string',
  'deploy_url?': 'string',
  'deploy_ssl_url?': 'string',
  'screenshot_url?': 'string',
  'review_id?': 'number',
  'draft?': 'boolean',
  'required?': 'string[]',
  'required_functions?': 'string[]',
  'required_edge_functions?': type('string[]').describe(
    'An array of code_shas for the edge-function bundles that need to be uploaded to\ncomplete the deploy.\n',
  ),
  'required_server?': type('string[]').describe(
    "The SHA256 digest of the deploy's Netlify Server bundle, when it still needs to\nbe uploaded to complete the deploy. A deploy has at most one server, so this\nholds either nothing or a single digest.\n",
  ),
  'error_message?': 'string',
  'branch?': 'string',
  'commit_ref?': 'string',
  'commit_url?': 'string',
  'skipped?': 'boolean',
  'created_at?': 'string',
  'updated_at?': 'string',
  'published_at?': 'string',
  'title?': 'string',
  'context?': 'string',
  'locked?': 'boolean',
  'review_url?': 'string',
  'framework?': 'string',
  'skew_protection_token?': 'string',
  'function_schedules?': type(FunctionScheduleSchema).array(),
  'functions_region?': type('string').describe(
    'The functions region for this deploy as an airport code.\n',
  ),
  'functions_region_overrides?': type(type({ 'name?': 'string', 'region?': 'string' }))
    .array()
    .describe(
      'Functions in the deploy that explicitly specify their own region\n(airport code).\n',
    ),
}).configure({ ref: 'deploy' })

export type Deploy = typeof DeploySchema.infer

export const RepoInfoSchema = type({
  'id?': 'number.integer',
  'provider?': 'string',
  'deploy_key_id?': 'string',
  'repo_path?': 'string',
  'repo_branch?': 'string',
  'dir?': 'string',
  'functions_dir?': type('string').describe(
    'The directory where Netlify can find your compiled functions to deploy them. Defaults to netlify/functions if not set. You can also define and override this setting in your project’s netlify.toml file.',
  ),
  'cmd?': type('string').describe(
    'The build command to run. This is the command that Netlify runs to build your site. If a site has a netlify.toml file with a build command it will override this value.',
  ),
  'allowed_branches?': 'string[]',
  'public_repo?': 'boolean',
  'private_logs?': 'boolean',
  'repo_url?': 'string',
  'env?': type({ '[string]': 'string' }),
  'installation_id?': 'number.integer',
  'stop_builds?': type('boolean').describe(
    'When true, Netlify will not build your project automatically. You can build locally via the CLI and then publish new deploys manually via the CLI or the API.',
  ),
}).configure({ ref: 'repoInfo' })

export type RepoInfo = typeof RepoInfoSchema.infer

export const SiteSchema = type({
  'id?': 'string',
  'state?': 'string',
  'plan?': 'string',
  'name?': 'string',
  'custom_domain?': 'string',
  'domain_aliases?': 'string[]',
  'branch_deploy_custom_domain?': 'string',
  'deploy_preview_custom_domain?': 'string',
  'password?': 'string',
  'notification_email?': 'string',
  'url?': 'string',
  'ssl_url?': 'string',
  'admin_url?': 'string',
  'screenshot_url?': 'string',
  'created_at?': 'string',
  'updated_at?': 'string',
  'user_id?': 'string',
  'session_id?': 'string',
  'ssl?': 'boolean',
  'force_ssl?': 'boolean',
  'managed_dns?': 'boolean',
  'deploy_url?': 'string',
  'published_deploy?': DeploySchema,
  'account_id?': 'string',
  'account_name?': 'string',
  'account_slug?': 'string',
  'git_provider?': 'string',
  'deploy_hook?': 'string',
  'capabilities?': type({ '[string]': type({}) }),
  'processing_settings?': type({ 'html?': type({ 'pretty_urls?': 'boolean' }) }),
  'build_settings?': RepoInfoSchema,
  'id_domain?': 'string',
  'default_hooks_data?': type({ 'access_token?': 'string' }),
  'build_image?': 'string',
  'prerender?': 'string',
  'functions_region?': 'string',
  'prevent_non_git_prod_deploys?': 'boolean',
}).configure({ ref: 'site' })

export type Site = typeof SiteSchema.infer

export const SiteSetupSchema = type(SiteSchema)
  .and(type({ 'repo?': RepoInfoSchema }))
  .configure({ ref: 'siteSetup' })

export type SiteSetup = typeof SiteSetupSchema.infer

export const SubmissionSchema = type({
  'id?': 'string',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'email?': 'string',
  'name?': 'string',
  'first_name?': 'string',
  'last_name?': 'string',
  'company?': 'string',
  'summary?': 'string',
  'body?': 'string',
  'data?': type({}),
  'created_at?': 'string',
  'site_url?': 'string',
}).configure({ ref: 'submission' })

export type Submission = typeof SubmissionSchema.infer

export const EnvVarValueSchema = type({
  'id?': type('string').describe("The environment variable value's universally unique ID"),
  'value?': type('string').describe("The environment variable's unencrypted value"),
  'context?': type(
    "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production' | 'branch'",
  ).describe(
    'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`.',
  ),
  'context_parameter?': type('string').describe(
    'An additional parameter for custom branches. Currently, this is used for specifying a branch name when `context=branch`.',
  ),
})
  .describe('Environment variable value model definition')
  .configure({ ref: 'envVarValue' })

export type EnvVarValue = typeof EnvVarValueSchema.infer

export const EnvVarUserSchema = type({
  'id?': type('string').describe("The user's unique identifier"),
  'full_name?': type('string').describe("The user's full name (first and last)"),
  'email?': type('string').describe("The user's email address"),
  'avatar_url?': type('string').describe("A URL pointing to the user's avatar"),
}).configure({ ref: 'envVarUser' })

export type EnvVarUser = typeof EnvVarUserSchema.infer

export const EnvVarSchema = type({
  'key?': type('string').describe('The environment variable key, like ALGOLIA_ID (case-sensitive)'),
  'scopes?': type("'builds' | 'functions' | 'runtime' | 'post-processing'")
    .array()
    .describe('The scopes that this environment variable is set to'),
  'values?': type(EnvVarValueSchema)
    .array()
    .describe('An array of Value objects containing values and metadata'),
  'is_secret?': type('boolean').describe(
    "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the value was last updated'),
  'updated_by?': EnvVarUserSchema,
})
  .describe('Environment variable model definition')
  .configure({ ref: 'envVar' })

export type EnvVar = typeof EnvVarSchema.infer

export const FormSchema = type({
  'id?': 'string',
  'site_id?': 'string',
  'name?': 'string',
  'paths?': 'string[]',
  'submission_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fields?': type(type({})).array(),
  'created_at?': 'string',
}).configure({ ref: 'form' })

export type Form = typeof FormSchema.infer

export const IdentityUserSchema = type({
  'id?': 'string',
  'email?': 'string',
  'aud?': 'string',
  'role?': 'string',
  'confirmed_at?': 'string',
  'invited_at?': 'string',
  'confirmation_sent_at?': 'string',
  'recovery_sent_at?': 'string',
  'email_change_sent_at?': 'string',
  'last_sign_in_at?': 'string',
  'app_metadata?': type({ 'provider?': 'string', 'roles?': 'string[]' }),
  'user_metadata?': type({}),
  'created_at?': 'string',
  'updated_at?': 'string',
}).configure({ ref: 'identityUser' })

export type IdentityUser = typeof IdentityUserSchema.infer

export const HookTypeSchema = type({
  'name?': 'string',
  'events?': 'string[]',
  'fields?': type(type({})).array(),
}).configure({ ref: 'hookType' })

export type HookType = typeof HookTypeSchema.infer

export const HookSchema = type({
  'id?': 'string',
  'site_id?': 'string',
  'type?': 'string',
  'event?': 'string',
  'data?': type({}),
  'created_at?': 'string',
  'updated_at?': 'string',
  'disabled?': 'boolean',
}).configure({ ref: 'hook' })

export type Hook = typeof HookSchema.infer

export const FileSchema = type({
  'id?': 'string',
  'path?': 'string',
  'sha?': 'string',
  'mime_type?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'file' })

export type File = typeof FileSchema.infer

export const FunctionSchema = type({
  'id?': 'string',
  'name?': 'string',
  'sha?': 'string',
  'region?': 'string',
}).configure({ ref: 'function' })

export type Function = typeof FunctionSchema.infer

export const SnippetSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'site_id?': 'string',
  'title?': 'string',
  'general?': 'string',
  'general_position?': 'string',
  'goal?': 'string',
  'goal_position?': 'string',
}).configure({ ref: 'snippet' })

export type Snippet = typeof SnippetSchema.infer

export const PurgeSchema = type({
  'site_id?': 'string',
  'site_slug?': 'string',
  'cache_tags?': 'string[]',
}).configure({ ref: 'purge' })

export type Purge = typeof PurgeSchema.infer

export const DeployEnvironmentVariableSchema = type({
  key: 'string',
  value: 'string',
  is_secret: 'boolean',
  scopes: type("'builds' | 'functions' | 'runtime' | 'post-processing'").array(),
}).configure({ ref: 'deployEnvironmentVariable' })

export type DeployEnvironmentVariable = typeof DeployEnvironmentVariableSchema.infer

export const FunctionRouteSchema = type({
  'pattern?': 'string',
  'literal?': 'string',
  'expression?': 'string',
  'methods?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS'").array(),
  'prefer_static?': 'boolean',
}).configure({ ref: 'functionRoute' })

export type FunctionRoute = typeof FunctionRouteSchema.infer

export const ExcludedFunctionRouteSchema = type({
  'pattern?': 'string',
  'literal?': 'string',
  'expression?': 'string',
}).configure({ ref: 'excludedFunctionRoute' })

export type ExcludedFunctionRoute = typeof ExcludedFunctionRouteSchema.infer

export const TrafficRulesRateLimitConfigSchema = type({
  'algorithm?': "'sliding_window'",
  'window_size?': 'number.integer',
  'window_limit?': 'number.integer',
}).configure({ ref: 'trafficRulesRateLimitConfig' })

export type TrafficRulesRateLimitConfig = typeof TrafficRulesRateLimitConfigSchema.infer

export const TrafficRulesAggregateConfigSchema = type({
  'keys?': type(type({ 'type?': "'ip' | 'domain'" })).array(),
}).configure({ ref: 'trafficRulesAggregateConfig' })

export type TrafficRulesAggregateConfig = typeof TrafficRulesAggregateConfigSchema.infer

export const TrafficRulesConfigSchema = type({
  'action?': type({
    'type?': 'string',
    'config?': type({
      'to?': 'string',
      'rate_limit_config?': TrafficRulesRateLimitConfigSchema,
      'aggregate?': TrafficRulesAggregateConfigSchema,
    }),
  }),
}).configure({ ref: 'trafficRulesConfig' })

export type TrafficRulesConfig = typeof TrafficRulesConfigSchema.infer

export const FunctionConfigSchema = type({
  'display_name?': 'string',
  'generator?': 'string',
  'build_data?': type({}),
  'memory?': type('number.integer').describe(
    "The function's memory allocation in MB. Mutually exclusive with `vcpu`.\n",
  ),
  'routes?': type(FunctionRouteSchema).array(),
  'excluded_routes?': type(ExcludedFunctionRouteSchema).array(),
  'priority?': 'number.integer',
  'region?': 'string',
  'traffic_rules?': TrafficRulesConfigSchema,
  'vcpu?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Number of vCPUs to provision for the function. Allowed range is\n0.5–2.\n'),
  'event_subscriptions?': 'string[]',
}).configure({ ref: 'functionConfig' })

export type FunctionConfig = typeof FunctionConfigSchema.infer

export const DeployFilesSchema = type({
  'files?': type({}).describe('A hash mapping file paths to SHA1 digests of the file contents.'),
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
})
  .describe(
    "Deploy files can be provided in two ways:\n1. As a JSON object using 'files' (a hash mapping file paths to SHA1 digests), OR\n2. As a zip file using one of these methods:\n   - Set Content-Type to 'application/zip' and send the zip file as the raw request body\n   - Include the zip file content in the 'zip' field of this JSON object with Content-Type 'application/json'\n",
  )
  .configure({ ref: 'deployFiles' })

export type DeployFiles = typeof DeployFilesSchema.infer

export const PluginParamsSchema = type({ 'pinned_version?': 'string' }).configure({
  ref: 'pluginParams',
})

export type PluginParams = typeof PluginParamsSchema.infer

export const PluginSchema = type({ 'package?': 'string', 'pinned_version?': 'string' }).configure({
  ref: 'plugin',
})

export type Plugin = typeof PluginSchema.infer

export const BuildStatusSchema = type({
  'active?': 'number.integer',
  'pending_concurrency?': 'number.integer',
  'enqueued?': 'number.integer',
  'build_count?': 'number.integer',
  'minutes?': type({
    'current?': 'number.integer',
    'current_average_sec?': 'number.integer',
    'previous?': 'number.integer',
    'period_start_date?': 'string',
    'period_end_date?': 'string',
    'last_updated_at?': 'string',
    'included_minutes?': 'string',
    'included_minutes_with_packs?': 'string',
  }),
}).configure({ ref: 'buildStatus' })

export type BuildStatus = typeof BuildStatusSchema.infer

export const BuildSchema = type({
  'id?': 'string',
  'deploy_id?': 'string',
  'sha?': 'string',
  'done?': 'boolean',
  'error?': 'string',
  'created_at?': 'string',
}).configure({ ref: 'build' })

export type Build = typeof BuildSchema.infer

export const BuildLogMsgSchema = type({
  'message?': 'string',
  'error?': 'boolean',
  'section?': "'initializing' | 'building' | 'deploying' | 'cleanup' | 'postprocessing'",
}).configure({ ref: 'buildLogMsg' })

export type BuildLogMsg = typeof BuildLogMsgSchema.infer

export const PluginRunDataSchema = type({
  'package?': 'string',
  'version?': 'string',
  'state?': 'string',
  'reporting_event?': 'string',
  'title?': 'string',
  'summary?': 'string',
  'text?': 'string',
}).configure({ ref: 'pluginRunData' })

export type PluginRunData = typeof PluginRunDataSchema.infer

export const PluginRunSchema = type(PluginRunDataSchema)
  .and(type({ 'deploy_id?': 'string' }))
  .configure({ ref: 'pluginRun' })

export type PluginRun = typeof PluginRunSchema.infer

export const MetadataSchema = type({}).configure({ ref: 'metadata' })

export type Metadata = typeof MetadataSchema.infer

export const DnsZoneSetupSchema = type({
  'account_slug?': 'string',
  'site_id?': 'string',
  'name?': 'string',
}).configure({ ref: 'dnsZoneSetup' })

export type DnsZoneSetup = typeof DnsZoneSetupSchema.infer

export const DnsRecordSchema = type({
  'id?': 'string',
  'hostname?': 'string',
  'type?': 'string',
  'value?': 'string',
  'ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'priority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dns_zone_id?': 'string',
  'site_id?': 'string',
  'flag?': 'number.integer',
  'tag?': 'string',
  'managed?': 'boolean',
}).configure({ ref: 'dnsRecord' })

export type DnsRecord = typeof DnsRecordSchema.infer

export const DnsZoneSchema = type({
  'id?': 'string',
  'name?': 'string',
  'errors?': 'string[]',
  'supported_record_types?': 'string[]',
  'user_id?': 'string',
  'created_at?': 'string',
  'updated_at?': 'string',
  'records?': type(DnsRecordSchema).array(),
  'dns_servers?': 'string[]',
  'account_id?': 'string',
  'site_id?': 'string',
  'account_slug?': 'string',
  'account_name?': 'string',
  'domain?': 'string',
  'ipv6_enabled?': 'boolean',
  'dedicated?': 'boolean',
}).configure({ ref: 'dnsZone' })

export type DnsZone = typeof DnsZoneSchema.infer

export const DnsZonesSchema = type(DnsZoneSchema).array().configure({ ref: 'dnsZones' })

export type DnsZones = typeof DnsZonesSchema.infer

export const DnsRecordCreateSchema = type({
  'type?': 'string',
  'hostname?': 'string',
  'value?': 'string',
  'ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'priority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'weight?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'port?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'flag?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'tag?': 'string',
}).configure({ ref: 'dnsRecordCreate' })

export type DnsRecordCreate = typeof DnsRecordCreateSchema.infer

export const DnsRecordsSchema = type(DnsRecordSchema).array().configure({ ref: 'dnsRecords' })

export type DnsRecords = typeof DnsRecordsSchema.infer

export const SniCertificateSchema = type({
  'state?': 'string',
  'domains?': 'string[]',
  'created_at?': 'string',
  'updated_at?': 'string',
  'expires_at?': 'string',
}).configure({ ref: 'sniCertificate' })

export type SniCertificate = typeof SniCertificateSchema.infer

export const TicketSchema = type({
  'id?': 'string',
  'client_id?': 'string',
  'authorized?': 'boolean',
  'created_at?': 'string',
}).configure({ ref: 'ticket' })

export type Ticket = typeof TicketSchema.infer

export const AccessTokenSchema = type({
  'id?': 'string',
  'access_token?': 'string',
  'user_id?': 'string',
  'user_email?': 'string',
  'created_at?': 'string',
}).configure({ ref: 'accessToken' })

export type AccessToken = typeof AccessTokenSchema.infer

export const AssetSchema = type({
  'id?': 'string',
  'site_id?': 'string',
  'creator_id?': 'string',
  'name?': 'string',
  'state?': 'string',
  'content_type?': 'string',
  'url?': 'string',
  'key?': 'string',
  'visibility?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_at?': 'string',
  'updated_at?': 'string',
}).configure({ ref: 'asset' })

export type Asset = typeof AssetSchema.infer

export const AssetFormSchema = type({
  'url?': 'string',
  'fields?': type({ '[string]': 'string' }),
}).configure({ ref: 'assetForm' })

export type AssetForm = typeof AssetFormSchema.infer

export const AssetSignatureSchema = type({
  'form?': AssetFormSchema,
  'asset?': AssetSchema,
}).configure({ ref: 'assetSignature' })

export type AssetSignature = typeof AssetSignatureSchema.infer

export const AssetPublicSignatureSchema = type({ 'url?': 'string' }).configure({
  ref: 'assetPublicSignature',
})

export type AssetPublicSignature = typeof AssetPublicSignatureSchema.infer

export const DeployKeySchema = type({
  'id?': 'string',
  'public_key?': 'string',
  'created_at?': 'string',
}).configure({ ref: 'deployKey' })

export type DeployKey = typeof DeployKeySchema.infer

export const MemberSchema = type({
  'id?': 'string',
  'full_name?': 'string',
  'email?': 'string',
  'avatar?': 'string',
  'role?': 'string',
}).configure({ ref: 'member' })

export type Member = typeof MemberSchema.infer

export const PaymentMethodSchema = type({
  'id?': 'string',
  'method_name?': 'string',
  'type?': 'string',
  'state?': 'string',
  'data?': type({ 'card_type?': 'string', 'last4?': 'string', 'email?': 'string' }),
  'created_at?': 'string',
  'updated_at?': 'string',
}).configure({ ref: 'paymentMethod' })

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const AccountTypeSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'capabilities?': type({}),
  'monthly_dollar_price?': 'number.integer',
  'yearly_dollar_price?': 'number.integer',
  'monthly_seats_addon_dollar_price?': 'number.integer',
  'yearly_seats_addon_dollar_price?': 'number.integer',
}).configure({ ref: 'accountType' })

export type AccountType = typeof AccountTypeSchema.infer

export const AccountSetupSchema = type({
  name: 'string',
  type_id: 'string',
  'payment_method_id?': 'string',
  'period?': "'monthly' | 'yearly'",
  'extra_seats_block?': 'number.integer',
}).configure({ ref: 'accountSetup' })

export type AccountSetup = typeof AccountSetupSchema.infer

export const AccountUpdateSetupSchema = type({
  'name?': 'string',
  'slug?': 'string',
  'type_id?': 'string',
  'extra_seats_block?': 'number.integer',
  'billing_name?': 'string',
  'billing_email?': 'string',
  'billing_details?': 'string',
}).configure({ ref: 'accountUpdateSetup' })

export type AccountUpdateSetup = typeof AccountUpdateSetupSchema.infer

export const AccountAddMemberSetupSchema = type({
  'role?': "'Owner' | 'Developer' | 'Billing Admin' | 'Reviewer'",
  'email?': 'string',
}).configure({ ref: 'accountAddMemberSetup' })

export type AccountAddMemberSetup = typeof AccountAddMemberSetupSchema.infer

export const AccountUpdateMemberSetupSchema = type({
  'role?': "'Owner' | 'Developer' | 'Billing Admin' | 'Reviewer'",
  'site_access?': "'all' | 'none' | 'selected'",
  'site_ids?': 'string[]',
}).configure({ ref: 'accountUpdateMemberSetup' })

export type AccountUpdateMemberSetup = typeof AccountUpdateMemberSetupSchema.infer

export const AccountUsageCapabilitySchema = type({
  'included?': 'number.integer',
  'used?': 'number.integer',
}).configure({ ref: 'accountUsageCapability' })

export type AccountUsageCapability = typeof AccountUsageCapabilitySchema.infer

export const AccountMembershipSchema = type({
  'id?': 'string',
  'name?': 'string',
  'slug?': 'string',
  'type?': 'string',
  'capabilities?': type({
    'sites?': AccountUsageCapabilitySchema,
    'collaborators?': AccountUsageCapabilitySchema,
  }),
  'billing_name?': 'string',
  'billing_email?': 'string',
  'billing_details?': 'string',
  'billing_period?': 'string',
  'payment_method_id?': 'string',
  'type_name?': 'string',
  'type_id?': 'string',
  'owner_ids?': 'string[]',
  'roles_allowed?': 'string[]',
  'created_at?': 'string',
  'updated_at?': 'string',
}).configure({ ref: 'accountMembership' })

export type AccountMembership = typeof AccountMembershipSchema.infer

export const AuditLogSchema = type({
  'id?': 'string',
  'account_id?': 'string',
  'payload?': type({
    'actor_id?': 'string',
    'actor_name?': 'string',
    'actor_email?': 'string',
    'action?': 'string',
    'timestamp?': 'string',
    'log_type?': 'string',
  }).narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['actor_id', 'actor_name', 'actor_email', 'action', 'timestamp', 'log_type'].includes(
          key,
        ) || type({}).allows(value),
    ),
  ),
}).configure({ ref: 'auditLog' })

export type AuditLog = typeof AuditLogSchema.infer

export const AgentRunnerUserSchema = type({
  'id?': 'string',
  'full_name?': 'string',
  'email?': 'string',
  'avatar_url?': 'string',
}).configure({ ref: 'agentRunnerUser' })

export type AgentRunnerUser = typeof AgentRunnerUserSchema.infer

export const AgentRunnerSchema = type({
  'id?': 'string',
  'site_id?': 'string',
  'parent_agent_runner_id?': 'string',
  'state?': type('string').describe(
    'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done`, `cancelled` or `archived`.',
  ),
  'created_at?': 'string',
  'updated_at?': 'string',
  'done_at?': 'string',
  'title?': 'string',
  'branch?': 'string',
  'result_branch?': 'string',
  'pr_url?': 'string',
  'pr_branch?': 'string',
  'pr_state?': type('string').describe('One of `open`, `draft`, `merged` or `closed`.'),
  'pr_number?': 'number.integer',
  'pr_is_being_created?': 'boolean',
  'pr_error?': 'string',
  'current_task?': type('string').describe('What the agent is working on in the active session.'),
  'result_diff?': 'string',
  'sha?': 'string',
  'merge_commit_sha?': 'string',
  'merge_commit_error?': 'string',
  'merge_commit_is_being_created?': 'boolean',
  'base_deploy_id?': 'string',
  'attached_file_keys?': 'string[]',
  'active_session_created_at?': 'string',
  'has_result_diff?': type('boolean').describe(
    'Whether the run has changes, available from `GET /agent_runners/{agent_runner_id}/diff`.',
  ),
  'latest_session_deploy_id?': 'string',
  'latest_session_deploy_url?': 'string',
  'preview_state?': type('string').describe(
    'State of the deploy building the latest preview. Null until that deploy exists; `ready` once the preview is live.',
  ),
  'user?': AgentRunnerUserSchema,
}).configure({ ref: 'agentRunner' })

export type AgentRunner = typeof AgentRunnerSchema.infer

export const AgentRunnerSetupSchema = type({
  prompt: 'string',
  'branch?': type('string').describe(
    "Branch to start from. Defaults to the site's production branch.",
  ),
  'deploy_id?': type('string').describe('Deploy to start from. Takes precedence over `branch`.'),
  'agent?': type('string').describe('Agent to run, for example `claude` or `codex`.'),
  'model?': type('string').describe('Model for the agent to use. Omit to let Netlify choose.'),
  'effort?': type("'low' | 'medium' | 'high'").describe(
    'Reasoning effort. Omit to let the agent decide.',
  ),
  'mode?': type("'normal' | 'ask'").describe(
    '`normal` (the default) changes code; `ask` answers questions without changing code.',
  ),
}).configure({ ref: 'agentRunnerSetup' })

export type AgentRunnerSetup = typeof AgentRunnerSetupSchema.infer

export const AgentRunnerSessionConfigSchema = type({
  'agent?': 'string',
  'model?': 'string',
}).configure({ ref: 'agentRunnerSessionConfig' })

export type AgentRunnerSessionConfig = typeof AgentRunnerSessionConfigSchema.infer

export const AgentRunnerSessionUsageSchema = type({
  'total_input_tokens?': 'number.integer',
  'total_output_tokens?': 'number.integer',
  'total_cached_input_tokens?': 'number.integer',
  'total_cached_output_tokens?': 'number.integer',
  'total_tokens?': 'number.integer',
  'total_credits_cost?': type('number').describe('Credits the session used.'),
}).configure({ ref: 'agentRunnerSessionUsage' })

export type AgentRunnerSessionUsage = typeof AgentRunnerSessionUsageSchema.infer

export const AgentRunnerSessionInteractionSchema = type({
  'type?': type('string').describe(
    'One of `question`, `authorization` or `setup_request`. Only questions can be answered; the others can only be skipped.',
  ),
  'status?': type('string').describe('One of `pending`, `answered` or `skipped`.'),
  'payload?': type('unknown').describe(
    'For a question, an array of questions, each with `question`, an optional `header`, `multiSelect` and `options` (each with `label` and an optional `description`). For `authorization` and `setup_request`, an object describing the request.',
  ),
  'response?': type('unknown[]').describe(
    'Answers aligned to `payload`; null entries were skipped.',
  ),
}).configure({ ref: 'agentRunnerSessionInteraction' })

export type AgentRunnerSessionInteraction = typeof AgentRunnerSessionInteractionSchema.infer

export const AgentRunnerSessionStepSchema = type({
  'title?': 'string',
  'message?': 'string',
}).configure({ ref: 'agentRunnerSessionStep' })

export type AgentRunnerSessionStep = typeof AgentRunnerSessionStepSchema.infer

export const AgentRunnerSessionSchema = type({
  'id?': 'string',
  'agent_runner_id?': 'string',
  'dev_server_id?': 'string',
  'state?': type('string').describe(
    'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done` or `cancelled`.',
  ),
  'created_at?': 'string',
  'updated_at?': 'string',
  'done_at?': 'string',
  'paused_at?': type('string').describe(
    'When the session paused waiting on an interaction. Null once it resumes.',
  ),
  'title?': 'string',
  'prompt?': 'string',
  'agent_config?': AgentRunnerSessionConfigSchema,
  'result?': type('string').describe("The agent's summary of what it did."),
  'result_diff?': 'string',
  'commit_sha?': 'string',
  'deploy_id?': 'string',
  'deploy_url?': type('string').describe("URL of the session's deploy preview."),
  'duration?': 'number.integer',
  'usage?': AgentRunnerSessionUsageSchema,
  'interactions?': type({ '[string]': AgentRunnerSessionInteractionSchema }).describe(
    "Questions and requests from the agent, keyed by reference ID. A pending one pauses the session in `await_input` until it's answered or skipped.",
  ),
  'steps?': type(AgentRunnerSessionStepSchema).array(),
  'user?': AgentRunnerUserSchema,
  'attached_file_keys?': 'string[]',
  'result_zip_file_name?': 'string',
  'is_published?': 'boolean',
}).configure({ ref: 'agentRunnerSession' })

export type AgentRunnerSession = typeof AgentRunnerSessionSchema.infer

export const AgentRunnerSessionSetupSchema = type({
  'prompt?': type('string').describe('What the agent should do. Required.'),
  'agent?': 'string',
  'model?': type('string').describe('Model for the agent to use. Omit to let Netlify choose.'),
  'mode?': type("'normal' | 'ask'").describe(
    '`normal` (the default) changes code; `ask` answers questions without changing code.',
  ),
}).configure({ ref: 'agentRunnerSessionSetup' })

export type AgentRunnerSessionSetup = typeof AgentRunnerSessionSetupSchema.infer

export const AgentRunnerSessionAnswerSchema = type({
  refId: type('string').describe("Key of the pending interaction in the session's `interactions`."),
  'response?': type('unknown[]').describe(
    "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
  ),
  'skipped?': type('boolean').describe('Skip the whole interaction instead of answering it.'),
  'instruction?': type('string').describe('Instruction for the agent when skipping.'),
}).configure({ ref: 'agentRunnerSessionAnswer' })

export type AgentRunnerSessionAnswer = typeof AgentRunnerSessionAnswerSchema.infer

export const ErrorSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  message: 'string',
}).configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const AgentRunnerErrorSchema = type(ErrorSchema)
  .and(
    type({
      'error_code?': type('string').describe(
        'Machine-readable reason. Each operation lists the codes it can return.',
      ),
    }),
  )
  .configure({ ref: 'agentRunnerError' })

export type AgentRunnerError = typeof AgentRunnerErrorSchema.infer

export const AgentRunnerHookSchema = type({
  'id?': 'string',
  'site_id?': 'string',
  'title?': 'string',
  'branch?': 'string',
  'prompt?': 'string',
  'agent?': 'string',
  'url?': 'string',
  'msg?': 'string',
  'created_at?': 'string',
}).configure({ ref: 'agentRunnerHook' })

export type AgentRunnerHook = typeof AgentRunnerHookSchema.infer

export const AgentRunnerHookSetupSchema = type({
  'title?': 'string',
  'branch?': 'string',
  'prompt?': 'string',
  'agent?': 'string',
}).configure({ ref: 'agentRunnerHookSetup' })

export type AgentRunnerHookSetup = typeof AgentRunnerHookSetupSchema.infer

export const AgentRunnerHookCreatedSchema = type(AgentRunnerHookSchema)
  .and(type({ 'secret?': 'string' }))
  .configure({ ref: 'agentRunnerHookCreated' })

export type AgentRunnerHookCreated = typeof AgentRunnerHookCreatedSchema.infer

export const BuildSetupSchema = type({ 'image?': 'string', 'clear_cache?': 'boolean' }).configure({
  ref: 'buildSetup',
})

export type BuildSetup = typeof BuildSetupSchema.infer

export const BuildHookSetupSchema = type({ 'title?': 'string', 'branch?': 'string' }).configure({
  ref: 'buildHookSetup',
})

export type BuildHookSetup = typeof BuildHookSetupSchema.infer

export const BuildHookSchema = type({
  'id?': 'string',
  'title?': 'string',
  'branch?': 'string',
  'url?': 'string',
  'site_id?': 'string',
  'created_at?': 'string',
}).configure({ ref: 'buildHook' })

export type BuildHook = typeof BuildHookSchema.infer

export const DeployedBranchSchema = type({
  'id?': 'string',
  'deploy_id?': 'string',
  'name?': 'string',
  'slug?': 'string',
  'url?': 'string',
  'ssl_url?': 'string',
}).configure({ ref: 'deployedBranch' })

export type DeployedBranch = typeof DeployedBranchSchema.infer

export const UserSchema = type({
  'id?': 'string',
  'uid?': 'string',
  'full_name?': 'string',
  'avatar_url?': 'string',
  'email?': 'string',
  'affiliate_id?': 'string',
  'site_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_at?': 'string',
  'last_login?': 'string',
  'login_providers?': 'string[]',
  'onboarding_progress?': type({ 'slides?': 'string' }),
}).configure({ ref: 'user' })

export type User = typeof UserSchema.infer

export const SiteFunctionSchema = type({
  'branch?': 'string',
  'created_at?': 'string',
  'functions?': type(type({})).array(),
  'id?': 'string',
  'log_type?': 'string',
  'provider?': 'string',
}).configure({ ref: 'siteFunction' })

export type SiteFunction = typeof SiteFunctionSchema.infer

export const DevServerSchema = type({
  'id?': 'string',
  'site_id?': 'string',
  'branch?': 'string',
  'url?': 'string',
  'state?': 'string',
  'created_at?': 'string',
  'updated_at?': 'string',
  'starting_at?': 'string',
  'error_at?': 'string',
  'live_at?': 'string',
  'done_at?': 'string',
  'title?': 'string',
}).configure({ ref: 'devServer' })

export type DevServer = typeof DevServerSchema.infer

export const DevServerHookSchema = type({
  'id?': 'string',
  'title?': 'string',
  'branch?': 'string',
  'url?': 'string',
  'site_id?': 'string',
  'created_at?': 'string',
  'type?': "'new_dev_server' | 'content_refresh'",
}).configure({ ref: 'devServerHook' })

export type DevServerHook = typeof DevServerHookSchema.infer

export const DevServerHookSetupSchema = type({
  'title?': 'string',
  'branch?': 'string',
  'type?': "'new_dev_server' | 'content_refresh'",
}).configure({ ref: 'devServerHookSetup' })

export type DevServerHookSetup = typeof DevServerHookSetupSchema.infer

export const ProviderDefinitionSchema = type({
  'token_env_var?': 'string',
  'url_env_var?': 'string',
  'models?': 'string[]',
}).configure({ ref: 'providerDefinition' })

export type ProviderDefinition = typeof ProviderDefinitionSchema.infer

export const AiGatewayTokenSchema = type({
  'token?': type('string').describe('The AI Gateway authentication token'),
  'url?': type('string').describe('AI gateway base url'),
  'expires_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp when the token expires'),
}).configure({ ref: 'aiGatewayToken' })

export type AiGatewayToken = typeof AiGatewayTokenSchema.infer

export const PageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const PerPageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const RetryCountParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)

export const NetlifyAuthSecurityScheme = {
  type: 'oauth2',
  flows: { implicit: { authorizationUrl: 'https://app.netlify.com/authorize', scopes: {} } },
}

export const DevServerHookSetupRequestBody = {
  content: { 'application/json': { schema: resolver(DevServerHookSetupSchema) } },
  required: true,
}
export const CreateServiceInstanceConfigRequestBody = {
  content: { 'application/json': { schema: resolver(type({})) } },
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(SnippetSchema) } },
  required: true,
}
export const DeployFilesRequestBody = {
  content: { 'application/json': { schema: resolver(DeployFilesSchema) } },
  required: true,
}
export const UploadDeployFileFileBodyRequestBody = {
  content: { 'application/octet-stream': { schema: resolver(type('File')) } },
  required: true,
}
export const SiteSetupRequestBody = {
  content: { 'application/json': { schema: resolver(SiteSetupSchema) } },
  required: true,
}
export const BuildHookSetupRequestBody = {
  content: { 'application/json': { schema: resolver(BuildHookSetupSchema) } },
  required: true,
}
export const HookRequestBody = {
  content: { 'application/json': { schema: resolver(HookSchema) } },
  required: true,
}
export const SplitTestSetupRequestBody = {
  content: { 'application/json': { schema: resolver(SplitTestSetupSchema) } },
  required: true,
}
export const DatabaseComputeSettingsRequestRequestBody = {
  content: { 'application/json': { schema: resolver(DatabaseComputeSettingsRequestSchema) } },
  required: true,
}

export const ErrorResponse = {
  description: 'error',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
