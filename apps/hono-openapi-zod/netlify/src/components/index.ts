import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CreateDatabaseRequestSchema = z
  .object({
    region: z
      .string()
      .meta({
        description:
          "The region where the database should be created. Defaults to the site's functions region if not specified.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating a database' })
  .meta({ ref: 'createDatabaseRequest' })

export type CreateDatabaseRequest = z.infer<typeof CreateDatabaseRequestSchema>

export const DatabaseResponseSchema = z
  .object({
    connection_string: z
      .string()
      .meta({ description: 'The connection string for the database' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing the database connection string' })
  .meta({ ref: 'databaseResponse' })

export type DatabaseResponse = z.infer<typeof DatabaseResponseSchema>

export const CreateDatabaseBranchRequestSchema = z
  .object({
    parent_branch_id: z
      .string()
      .meta({
        description:
          'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
      })
      .exactOptional(),
    branch_id: z.string().meta({ description: 'The branch identifier' }),
    metadata: z
      .any()
      .meta({ description: 'Arbitrary metadata to associate with the branch' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating a database branch' })
  .meta({ ref: 'createDatabaseBranchRequest' })

export type CreateDatabaseBranchRequest = z.infer<typeof CreateDatabaseBranchRequestSchema>

export const DatabaseBranchResponseSchema = z
  .object({
    connection_string: z
      .string()
      .meta({ description: 'The connection string for the database branch' })
      .exactOptional(),
    metadata: z.any().meta({ description: 'Metadata associated with the branch' }).exactOptional(),
  })
  .meta({ description: 'Response containing the database branch connection string' })
  .meta({ ref: 'databaseBranchResponse' })

export type DatabaseBranchResponse = z.infer<typeof DatabaseBranchResponseSchema>

export const DatabaseBranchComputeSchema = z
  .object({
    current_state: z
      .enum(['active', 'idle'])
      .meta({ description: 'The current state of the compute endpoint' })
      .exactOptional(),
    autoscaling_limit_min_cu: z
      .number()
      .meta({ description: 'Minimum compute units for autoscaling' })
      .exactOptional(),
    autoscaling_limit_max_cu: z
      .number()
      .meta({ description: 'Maximum compute units for autoscaling' })
      .exactOptional(),
    suspend_timeout_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Seconds of inactivity before the compute endpoint is suspended' })
      .exactOptional(),
    last_active: z
      .string()
      .meta({ description: 'When the compute endpoint was last active' })
      .exactOptional(),
  })
  .meta({ description: 'Compute endpoint status for a branch' })
  .meta({ ref: 'databaseBranchCompute' })

export type DatabaseBranchCompute = z.infer<typeof DatabaseBranchComputeSchema>

export const DatabaseBranchDetailSchema = z
  .object({
    branch_id: z.string().meta({ description: 'The branch identifier' }).exactOptional(),
    name: z.string().meta({ description: 'The branch name' }).exactOptional(),
    connection_string: z
      .string()
      .meta({ description: 'The connection string for the branch' })
      .exactOptional(),
    state: z
      .enum(['init', 'creating', 'resetting', 'ready', 'archived'])
      .meta({ description: 'The current state of the branch' })
      .exactOptional(),
    logical_size_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The logical size of the branch in bytes' })
      .exactOptional(),
    created_at: z.string().meta({ description: 'When the branch was created' }).exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'When the branch was last updated' })
      .exactOptional(),
    last_active_at: z
      .string()
      .meta({ description: 'When the branch was last active' })
      .exactOptional(),
    compute: DatabaseBranchComputeSchema.exactOptional(),
    metadata: z.any().meta({ description: 'Metadata associated with the branch' }).exactOptional(),
  })
  .meta({ description: 'Detailed information about a database branch' })
  .meta({ ref: 'databaseBranchDetail' })

export type DatabaseBranchDetail = z.infer<typeof DatabaseBranchDetailSchema>

export const DatabaseBranchesResponseSchema = z
  .object({
    branches: z
      .array(DatabaseBranchDetailSchema)
      .meta({ description: 'List of database branches' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing a list of database branches' })
  .meta({ ref: 'databaseBranchesResponse' })

export type DatabaseBranchesResponse = z.infer<typeof DatabaseBranchesResponseSchema>

export const DatabaseSnapshotMetadataSchema = z
  .object({
    deploy: z
      .any()
      .meta({ description: 'Deploy information associated with the snapshot' })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'The source that created the snapshot' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with a snapshot' })
  .meta({ ref: 'databaseSnapshotMetadata' })

export type DatabaseSnapshotMetadata = z.infer<typeof DatabaseSnapshotMetadataSchema>

export const CreateDatabaseSnapshotRequestSchema = z
  .object({
    branch_id: z
      .string()
      .meta({
        description: 'The ID of the branch to snapshot. Defaults to "production" if not specified.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'A name for the snapshot' }).exactOptional(),
    metadata: DatabaseSnapshotMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Request body for creating a database snapshot' })
  .meta({ ref: 'createDatabaseSnapshotRequest' })

export type CreateDatabaseSnapshotRequest = z.infer<typeof CreateDatabaseSnapshotRequestSchema>

export const DatabaseSnapshotSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of the snapshot' }).exactOptional(),
    source_branch_id: z
      .string()
      .meta({ description: 'The ID of the branch that was snapshotted' })
      .exactOptional(),
    manual: z
      .boolean()
      .meta({ description: 'Whether this snapshot was manually created' })
      .exactOptional(),
    created_at: z.string().meta({ description: 'When the snapshot was created' }).exactOptional(),
    expires_at: z.string().meta({ description: 'When the snapshot expires' }).exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'The point-in-time timestamp of the snapshot' })
      .exactOptional(),
    metadata: DatabaseSnapshotMetadataSchema.exactOptional(),
  })
  .meta({ description: 'A point-in-time snapshot of a database branch' })
  .meta({ ref: 'databaseSnapshot' })

export type DatabaseSnapshot = z.infer<typeof DatabaseSnapshotSchema>

export const DatabaseSnapshotsResponseSchema = z
  .object({
    snapshots: z
      .array(DatabaseSnapshotSchema)
      .meta({ description: 'List of database snapshots' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing a list of database snapshots' })
  .meta({ ref: 'databaseSnapshotsResponse' })

export type DatabaseSnapshotsResponse = z.infer<typeof DatabaseSnapshotsResponseSchema>

export const RestoreDatabaseSnapshotRequestSchema = z
  .object({
    branch_id: z
      .string()
      .meta({
        description:
          'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for restoring a database snapshot' })
  .meta({ ref: 'restoreDatabaseSnapshotRequest' })

export type RestoreDatabaseSnapshotRequest = z.infer<typeof RestoreDatabaseSnapshotRequestSchema>

export const DatabaseComputeSettingsRequestSchema = z
  .object({
    min_cu: z
      .number()
      .min(0.25)
      .max(16)
      .nullable()
      .meta({
        description: 'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
      })
      .exactOptional(),
    max_cu: z
      .number()
      .min(0.25)
      .max(16)
      .nullable()
      .meta({
        description:
          'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
      })
      .exactOptional(),
    sleep_timeout_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-1n))
      .nullable()
      .meta({
        description:
          'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request body for setting compute settings. All fields are optional; only provided fields are updated.',
  })
  .meta({ ref: 'databaseComputeSettingsRequest' })

export type DatabaseComputeSettingsRequest = z.infer<typeof DatabaseComputeSettingsRequestSchema>

export const DatabaseComputeSettingsSchema = z
  .object({
    min_cu: z.number().meta({ description: 'Minimum compute units' }).exactOptional(),
    max_cu: z.number().meta({ description: 'Maximum compute units' }).exactOptional(),
    sleep_timeout_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Seconds of inactivity before suspension' })
      .exactOptional(),
  })
  .meta({ description: 'Compute settings for a database or branch' })
  .meta({ ref: 'databaseComputeSettings' })

export type DatabaseComputeSettings = z.infer<typeof DatabaseComputeSettingsSchema>

export const RunDatabaseMigrationsRequestSchema = z
  .object({
    dry_run: z
      .boolean()
      .meta({ description: 'If true, validates migrations without applying them.' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for running database migrations' })
  .meta({ ref: 'runDatabaseMigrationsRequest' })

export type RunDatabaseMigrationsRequest = z.infer<typeof RunDatabaseMigrationsRequestSchema>

export const ResetDatabaseBranchRequestSchema = z
  .object({
    source_branch_id: z
      .string()
      .meta({
        description:
          'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for resetting a database branch' })
  .meta({ ref: 'resetDatabaseBranchRequest' })

export type ResetDatabaseBranchRequest = z.infer<typeof ResetDatabaseBranchRequestSchema>

export const ResetDatabaseBranchResponseSchema = z
  .object({
    reset: z
      .boolean()
      .meta({
        description:
          'Whether the branch was actually re-forked. False when the target was already in sync with the source and `force=true` was not set.',
      })
      .exactOptional(),
    connection_string: z
      .string()
      .meta({ description: 'The connection string for the reset (or unchanged) branch' })
      .exactOptional(),
    metadata: z.any().meta({ description: 'Metadata associated with the branch' }).exactOptional(),
  })
  .meta({ description: 'Response for a database branch reset' })
  .meta({ ref: 'resetDatabaseBranchResponse' })

export type ResetDatabaseBranchResponse = z.infer<typeof ResetDatabaseBranchResponseSchema>

export const DatabaseMigrationSchema = z
  .object({
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The migration version number' })
      .exactOptional(),
    name: z.string().meta({ description: 'The migration name' }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'The path to the migration file in the deploy bundle' })
      .exactOptional(),
    applied: z
      .boolean()
      .meta({ description: 'Whether this migration has been applied to the branch' })
      .exactOptional(),
  })
  .meta({ description: 'A migration available to a database branch' })
  .meta({ ref: 'databaseMigration' })

export type DatabaseMigration = z.infer<typeof DatabaseMigrationSchema>

export const ListDatabaseMigrationsResponseSchema = z
  .object({
    migrations: z
      .array(DatabaseMigrationSchema)
      .meta({ description: 'List of migrations' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing the list of migrations for a branch' })
  .meta({ ref: 'listDatabaseMigrationsResponse' })

export type ListDatabaseMigrationsResponse = z.infer<typeof ListDatabaseMigrationsResponseSchema>

export const DatabaseMigrationDetailSchema = z
  .object({
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The migration version number' })
      .exactOptional(),
    name: z.string().meta({ description: 'The migration name' }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'The path to the migration file in the deploy bundle' })
      .exactOptional(),
    content: z
      .string()
      .meta({ description: 'The raw contents of the migration file' })
      .exactOptional(),
  })
  .meta({ description: 'A migration with its file contents' })
  .meta({ ref: 'databaseMigrationDetail' })

export type DatabaseMigrationDetail = z.infer<typeof DatabaseMigrationDetailSchema>

export const DeployValidationsReportSecretScanResultSchema = z
  .object({
    scannedFilesCount: z.int().meta({ description: 'The number of files scanned' }).exactOptional(),
    secretsScanMatches: z
      .array(z.string())
      .meta({ description: 'The list of secrets scan matches' })
      .exactOptional(),
  })
  .meta({ ref: 'DeployValidationsReport_SecretScanResult' })

export type DeployValidationsReportSecretScanResult = z.infer<
  typeof DeployValidationsReportSecretScanResultSchema
>

export const DeployValidationsReportSchema = z
  .object({
    id: z.string().meta({ description: 'The id of the deploy validations report' }).exactOptional(),
    deploy_id: z.string().meta({ description: 'The id of the deploy' }).exactOptional(),
    secret_scan_result: DeployValidationsReportSecretScanResultSchema.exactOptional(),
  })
  .meta({ ref: 'DeployValidationsReport' })

export type DeployValidationsReport = z.infer<typeof DeployValidationsReportSchema>

export const SplitTestSetupSchema = z
  .object({ branch_tests: z.object({}).exactOptional() })
  .meta({ ref: 'splitTestSetup' })

export type SplitTestSetup = z.infer<typeof SplitTestSetupSchema>

export const SplitTestSchema = z
  .object({
    id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    path: z.string().exactOptional(),
    branches: z.array(z.object({})).exactOptional(),
    active: z.boolean().exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    unpublished_at: z.string().exactOptional(),
  })
  .meta({ ref: 'splitTest' })

export type SplitTest = z.infer<typeof SplitTestSchema>

export const SplitTestsSchema = z.array(SplitTestSchema).meta({ ref: 'splitTests' })

export type SplitTests = z.infer<typeof SplitTestsSchema>

export const ServiceInstanceSchema = z
  .object({
    id: z.string().exactOptional(),
    url: z.string().exactOptional(),
    config: z.object({}).exactOptional(),
    external_attributes: z.object({}).exactOptional(),
    service_slug: z.string().exactOptional(),
    service_path: z.string().exactOptional(),
    service_name: z.string().exactOptional(),
    env: z.object({}).exactOptional(),
    snippets: z.array(z.object({})).exactOptional(),
    auth_url: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({ ref: 'serviceInstance' })

export type ServiceInstance = z.infer<typeof ServiceInstanceSchema>

export const ServiceSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    service_path: z.string().exactOptional(),
    long_description: z.string().exactOptional(),
    description: z.string().exactOptional(),
    events: z.array(z.object({})).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    icon: z.string().exactOptional(),
    manifest_url: z.string().exactOptional(),
    environments: z.array(z.string()).exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({ ref: 'service' })

export type Service = z.infer<typeof ServiceSchema>

export const FunctionScheduleSchema = z
  .object({ name: z.string().exactOptional(), cron: z.string().exactOptional() })
  .meta({ ref: 'functionSchedule' })

export type FunctionSchedule = z.infer<typeof FunctionScheduleSchema>

export const DeploySchema = z
  .object({
    id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    build_id: z.string().exactOptional(),
    state: z.string().exactOptional(),
    name: z.string().exactOptional(),
    url: z.string().exactOptional(),
    ssl_url: z.string().exactOptional(),
    admin_url: z.string().exactOptional(),
    deploy_url: z.string().exactOptional(),
    deploy_ssl_url: z.string().exactOptional(),
    screenshot_url: z.string().exactOptional(),
    review_id: z.number().exactOptional(),
    draft: z.boolean().exactOptional(),
    required: z.array(z.string()).exactOptional(),
    required_functions: z.array(z.string()).exactOptional(),
    required_edge_functions: z
      .array(z.string())
      .meta({
        description:
          'An array of code_shas for the edge-function bundles that need to be uploaded to\ncomplete the deploy.\n',
      })
      .exactOptional(),
    required_server: z
      .array(z.string())
      .meta({
        description:
          "The SHA256 digest of the deploy's Netlify Server bundle, when it still needs to\nbe uploaded to complete the deploy. A deploy has at most one server, so this\nholds either nothing or a single digest.\n",
      })
      .exactOptional(),
    error_message: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    commit_ref: z.string().exactOptional(),
    commit_url: z.string().exactOptional(),
    skipped: z.boolean().exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    published_at: z.string().exactOptional(),
    title: z.string().exactOptional(),
    context: z.string().exactOptional(),
    locked: z.boolean().exactOptional(),
    review_url: z.string().exactOptional(),
    framework: z.string().exactOptional(),
    skew_protection_token: z.string().exactOptional(),
    function_schedules: z.array(FunctionScheduleSchema).exactOptional(),
    functions_region: z
      .string()
      .meta({ description: 'The functions region for this deploy as an airport code.\n' })
      .exactOptional(),
    functions_region_overrides: z
      .array(z.object({ name: z.string().exactOptional(), region: z.string().exactOptional() }))
      .meta({
        description:
          'Functions in the deploy that explicitly specify their own region\n(airport code).\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'deploy' })

export type Deploy = z.infer<typeof DeploySchema>

export const RepoInfoSchema = z
  .object({
    id: z.int().exactOptional(),
    provider: z.string().exactOptional(),
    deploy_key_id: z.string().exactOptional(),
    repo_path: z.string().exactOptional(),
    repo_branch: z.string().exactOptional(),
    dir: z.string().exactOptional(),
    functions_dir: z
      .string()
      .meta({
        description:
          'The directory where Netlify can find your compiled functions to deploy them. Defaults to netlify/functions if not set. You can also define and override this setting in your project’s netlify.toml file.',
      })
      .exactOptional(),
    cmd: z
      .string()
      .meta({
        description:
          'The build command to run. This is the command that Netlify runs to build your site. If a site has a netlify.toml file with a build command it will override this value.',
      })
      .exactOptional(),
    allowed_branches: z.array(z.string()).exactOptional(),
    public_repo: z.boolean().exactOptional(),
    private_logs: z.boolean().exactOptional(),
    repo_url: z.string().exactOptional(),
    env: z.record(z.string(), z.string()).exactOptional(),
    installation_id: z.int().exactOptional(),
    stop_builds: z
      .boolean()
      .meta({
        description:
          'When true, Netlify will not build your project automatically. You can build locally via the CLI and then publish new deploys manually via the CLI or the API.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'repoInfo' })

export type RepoInfo = z.infer<typeof RepoInfoSchema>

export const SiteSchema = z
  .object({
    id: z.string().exactOptional(),
    state: z.string().exactOptional(),
    plan: z.string().exactOptional(),
    name: z.string().exactOptional(),
    custom_domain: z.string().exactOptional(),
    domain_aliases: z.array(z.string()).exactOptional(),
    branch_deploy_custom_domain: z.string().exactOptional(),
    deploy_preview_custom_domain: z.string().exactOptional(),
    password: z.string().exactOptional(),
    notification_email: z.string().exactOptional(),
    url: z.string().exactOptional(),
    ssl_url: z.string().exactOptional(),
    admin_url: z.string().exactOptional(),
    screenshot_url: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    session_id: z.string().exactOptional(),
    ssl: z.boolean().exactOptional(),
    force_ssl: z.boolean().exactOptional(),
    managed_dns: z.boolean().exactOptional(),
    deploy_url: z.string().exactOptional(),
    published_deploy: DeploySchema.exactOptional(),
    account_id: z.string().exactOptional(),
    account_name: z.string().exactOptional(),
    account_slug: z.string().exactOptional(),
    git_provider: z.string().exactOptional(),
    deploy_hook: z.string().exactOptional(),
    capabilities: z.record(z.string(), z.object({})).exactOptional(),
    processing_settings: z
      .object({ html: z.object({ pretty_urls: z.boolean().exactOptional() }).exactOptional() })
      .exactOptional(),
    build_settings: RepoInfoSchema.exactOptional(),
    id_domain: z.string().exactOptional(),
    default_hooks_data: z.object({ access_token: z.string().exactOptional() }).exactOptional(),
    build_image: z.string().exactOptional(),
    prerender: z.string().exactOptional(),
    functions_region: z.string().exactOptional(),
    prevent_non_git_prod_deploys: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'site' })

export type Site = z.infer<typeof SiteSchema>

export const SiteSetupSchema = z
  .intersection(SiteSchema, z.object({ repo: RepoInfoSchema.exactOptional() }))
  .meta({ ref: 'siteSetup' })

export type SiteSetup = z.infer<typeof SiteSetupSchema>

export const SubmissionSchema = z
  .object({
    id: z.string().exactOptional(),
    number: z.int32().exactOptional(),
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    company: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    body: z.string().exactOptional(),
    data: z.object({}).exactOptional(),
    created_at: z.string().exactOptional(),
    site_url: z.string().exactOptional(),
  })
  .meta({ ref: 'submission' })

export type Submission = z.infer<typeof SubmissionSchema>

export const EnvVarValueSchema = z
  .object({
    id: z
      .string()
      .meta({ description: "The environment variable value's universally unique ID" })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: "The environment variable's unencrypted value" })
      .exactOptional(),
    context: z
      .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production', 'branch'])
      .meta({
        description:
          'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`.',
      })
      .exactOptional(),
    context_parameter: z
      .string()
      .meta({
        description:
          'An additional parameter for custom branches. Currently, this is used for specifying a branch name when `context=branch`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Environment variable value model definition' })
  .meta({ ref: 'envVarValue' })

export type EnvVarValue = z.infer<typeof EnvVarValueSchema>

export const EnvVarUserSchema = z
  .object({
    id: z.string().meta({ description: "The user's unique identifier" }).exactOptional(),
    full_name: z
      .string()
      .meta({ description: "The user's full name (first and last)" })
      .exactOptional(),
    email: z.string().meta({ description: "The user's email address" }).exactOptional(),
    avatar_url: z
      .string()
      .meta({ description: "A URL pointing to the user's avatar" })
      .exactOptional(),
  })
  .meta({ ref: 'envVarUser' })

export type EnvVarUser = z.infer<typeof EnvVarUserSchema>

export const EnvVarSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The environment variable key, like ALGOLIA_ID (case-sensitive)' })
      .exactOptional(),
    scopes: z
      .array(z.enum(['builds', 'functions', 'runtime', 'post-processing']))
      .meta({ description: 'The scopes that this environment variable is set to' })
      .exactOptional(),
    values: z
      .array(EnvVarValueSchema)
      .meta({ description: 'An array of Value objects containing values and metadata' })
      .exactOptional(),
    is_secret: z
      .boolean()
      .meta({
        description:
          "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of when the value was last updated' })
      .exactOptional(),
    updated_by: EnvVarUserSchema.exactOptional(),
  })
  .meta({ description: 'Environment variable model definition' })
  .meta({ ref: 'envVar' })

export type EnvVar = z.infer<typeof EnvVarSchema>

export const FormSchema = z
  .object({
    id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    paths: z.array(z.string()).exactOptional(),
    submission_count: z.int32().exactOptional(),
    fields: z.array(z.object({})).exactOptional(),
    created_at: z.string().exactOptional(),
  })
  .meta({ ref: 'form' })

export type Form = z.infer<typeof FormSchema>

export const IdentityUserSchema = z
  .object({
    id: z.string().exactOptional(),
    email: z.string().exactOptional(),
    aud: z.string().exactOptional(),
    role: z.string().exactOptional(),
    confirmed_at: z.string().exactOptional(),
    invited_at: z.string().exactOptional(),
    confirmation_sent_at: z.string().exactOptional(),
    recovery_sent_at: z.string().exactOptional(),
    email_change_sent_at: z.string().exactOptional(),
    last_sign_in_at: z.string().exactOptional(),
    app_metadata: z
      .object({ provider: z.string().exactOptional(), roles: z.array(z.string()).exactOptional() })
      .exactOptional(),
    user_metadata: z.object({}).exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({ ref: 'identityUser' })

export type IdentityUser = z.infer<typeof IdentityUserSchema>

export const HookTypeSchema = z
  .object({
    name: z.string().exactOptional(),
    events: z.array(z.string()).exactOptional(),
    fields: z.array(z.object({})).exactOptional(),
  })
  .meta({ ref: 'hookType' })

export type HookType = z.infer<typeof HookTypeSchema>

export const HookSchema = z
  .object({
    id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    event: z.string().exactOptional(),
    data: z.object({}).exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    disabled: z.boolean().exactOptional(),
  })
  .meta({ ref: 'hook' })

export type Hook = z.infer<typeof HookSchema>

export const FileSchema = z
  .object({
    id: z.string().exactOptional(),
    path: z.string().exactOptional(),
    sha: z.string().exactOptional(),
    mime_type: z.string().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'file' })

export type File = z.infer<typeof FileSchema>

export const FunctionSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    sha: z.string().exactOptional(),
    region: z.string().exactOptional(),
  })
  .meta({ ref: 'function' })

export type Function = z.infer<typeof FunctionSchema>

export const SnippetSchema = z
  .object({
    id: z.int32().exactOptional(),
    site_id: z.string().exactOptional(),
    title: z.string().exactOptional(),
    general: z.string().exactOptional(),
    general_position: z.string().exactOptional(),
    goal: z.string().exactOptional(),
    goal_position: z.string().exactOptional(),
  })
  .meta({ ref: 'snippet' })

export type Snippet = z.infer<typeof SnippetSchema>

export const PurgeSchema = z
  .object({
    site_id: z.string().exactOptional(),
    site_slug: z.string().exactOptional(),
    cache_tags: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'purge' })

export type Purge = z.infer<typeof PurgeSchema>

export const DeployEnvironmentVariableSchema = z
  .object({
    key: z.string(),
    value: z.string(),
    is_secret: z.boolean(),
    scopes: z.array(z.enum(['builds', 'functions', 'runtime', 'post-processing'])),
  })
  .meta({ ref: 'deployEnvironmentVariable' })

export type DeployEnvironmentVariable = z.infer<typeof DeployEnvironmentVariableSchema>

export const FunctionRouteSchema = z
  .object({
    pattern: z.string().exactOptional(),
    literal: z.string().exactOptional(),
    expression: z.string().exactOptional(),
    methods: z.array(z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])).exactOptional(),
    prefer_static: z.boolean().exactOptional(),
  })
  .meta({ ref: 'functionRoute' })

export type FunctionRoute = z.infer<typeof FunctionRouteSchema>

export const ExcludedFunctionRouteSchema = z
  .object({
    pattern: z.string().exactOptional(),
    literal: z.string().exactOptional(),
    expression: z.string().exactOptional(),
  })
  .meta({ ref: 'excludedFunctionRoute' })

export type ExcludedFunctionRoute = z.infer<typeof ExcludedFunctionRouteSchema>

export const TrafficRulesRateLimitConfigSchema = z
  .object({
    algorithm: z.literal('sliding_window').exactOptional(),
    window_size: z.int().exactOptional(),
    window_limit: z.int().exactOptional(),
  })
  .meta({ ref: 'trafficRulesRateLimitConfig' })

export type TrafficRulesRateLimitConfig = z.infer<typeof TrafficRulesRateLimitConfigSchema>

export const TrafficRulesAggregateConfigSchema = z
  .object({
    keys: z.array(z.object({ type: z.enum(['ip', 'domain']).exactOptional() })).exactOptional(),
  })
  .meta({ ref: 'trafficRulesAggregateConfig' })

export type TrafficRulesAggregateConfig = z.infer<typeof TrafficRulesAggregateConfigSchema>

export const TrafficRulesConfigSchema = z
  .object({
    action: z
      .object({
        type: z.string().exactOptional(),
        config: z
          .object({
            to: z.string().exactOptional(),
            rate_limit_config: TrafficRulesRateLimitConfigSchema.exactOptional(),
            aggregate: TrafficRulesAggregateConfigSchema.exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'trafficRulesConfig' })

export type TrafficRulesConfig = z.infer<typeof TrafficRulesConfigSchema>

export const FunctionConfigSchema = z
  .object({
    display_name: z.string().exactOptional(),
    generator: z.string().exactOptional(),
    build_data: z.object({}).exactOptional(),
    memory: z
      .int()
      .meta({
        description: "The function's memory allocation in MB. Mutually exclusive with `vcpu`.\n",
      })
      .exactOptional(),
    routes: z.array(FunctionRouteSchema).exactOptional(),
    excluded_routes: z.array(ExcludedFunctionRouteSchema).exactOptional(),
    priority: z.int().exactOptional(),
    region: z.string().exactOptional(),
    traffic_rules: TrafficRulesConfigSchema.exactOptional(),
    vcpu: z
      .float32()
      .meta({
        description: 'Number of vCPUs to provision for the function. Allowed range is\n0.5–2.\n',
      })
      .exactOptional(),
    event_subscriptions: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'functionConfig' })

export type FunctionConfig = z.infer<typeof FunctionConfigSchema>

export const DeployFilesSchema = z
  .object({
    files: z
      .object({})
      .meta({ description: 'A hash mapping file paths to SHA1 digests of the file contents.' })
      .exactOptional(),
    zip: z
      .file()
      .meta({
        description:
          "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
      })
      .exactOptional(),
    draft: z.boolean().exactOptional(),
    async: z.boolean().exactOptional(),
    functions: z.object({}).exactOptional(),
    edge_functions: z
      .object({})
      .meta({
        description:
          "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
      })
      .exactOptional(),
    server: z
      .object({
        sha: z.string().meta({ description: 'The SHA256 digest of the server bundle.' }),
        region: z
          .string()
          .meta({
            description:
              'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
          })
          .exactOptional(),
        instance_size: z
          .enum(['small', 'medium', 'large'])
          .meta({
            description:
              'The size of the instances the server runs on. A default size is used when\nabsent.\n',
          })
          .exactOptional(),
        routes: z
          .array(FunctionRouteSchema)
          .meta({ description: 'The paths the server handles.' })
          .exactOptional(),
        excluded_routes: z
          .array(ExcludedFunctionRouteSchema)
          .meta({ description: 'Paths within `routes` that the server does not handle.' })
          .exactOptional(),
        runtime_version: z
          .string()
          .meta({
            description:
              'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
          })
          .exactOptional(),
        scale: z
          .object({
            min: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
              })
              .exactOptional(),
            max: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
              })
              .exactOptional(),
          })
          .meta({ description: 'How many instances of the server run.' })
          .exactOptional(),
      })
      .meta({
        description:
          "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
      })
      .exactOptional(),
    function_schedules: z.array(FunctionScheduleSchema).exactOptional(),
    functions_config: z.record(z.string(), FunctionConfigSchema).exactOptional(),
    branch: z.string().exactOptional(),
    framework: z.string().exactOptional(),
    framework_version: z.string().exactOptional(),
    environment: z
      .array(DeployEnvironmentVariableSchema)
      .meta({
        description:
          'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Deploy files can be provided in two ways:\n1. As a JSON object using 'files' (a hash mapping file paths to SHA1 digests), OR\n2. As a zip file using one of these methods:\n   - Set Content-Type to 'application/zip' and send the zip file as the raw request body\n   - Include the zip file content in the 'zip' field of this JSON object with Content-Type 'application/json'\n",
  })
  .meta({ ref: 'deployFiles' })

export type DeployFiles = z.infer<typeof DeployFilesSchema>

export const PluginParamsSchema = z
  .object({ pinned_version: z.string().exactOptional() })
  .meta({ ref: 'pluginParams' })

export type PluginParams = z.infer<typeof PluginParamsSchema>

export const PluginSchema = z
  .object({ package: z.string().exactOptional(), pinned_version: z.string().exactOptional() })
  .meta({ ref: 'plugin' })

export type Plugin = z.infer<typeof PluginSchema>

export const BuildStatusSchema = z
  .object({
    active: z.int().exactOptional(),
    pending_concurrency: z.int().exactOptional(),
    enqueued: z.int().exactOptional(),
    build_count: z.int().exactOptional(),
    minutes: z
      .object({
        current: z.int().exactOptional(),
        current_average_sec: z.int().exactOptional(),
        previous: z.int().exactOptional(),
        period_start_date: z.string().exactOptional(),
        period_end_date: z.string().exactOptional(),
        last_updated_at: z.string().exactOptional(),
        included_minutes: z.string().exactOptional(),
        included_minutes_with_packs: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'buildStatus' })

export type BuildStatus = z.infer<typeof BuildStatusSchema>

export const BuildSchema = z
  .object({
    id: z.string().exactOptional(),
    deploy_id: z.string().exactOptional(),
    sha: z.string().exactOptional(),
    done: z.boolean().exactOptional(),
    error: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
  })
  .meta({ ref: 'build' })

export type Build = z.infer<typeof BuildSchema>

export const BuildLogMsgSchema = z
  .object({
    message: z.string().exactOptional(),
    error: z.boolean().exactOptional(),
    section: z
      .enum(['initializing', 'building', 'deploying', 'cleanup', 'postprocessing'])
      .exactOptional(),
  })
  .meta({ ref: 'buildLogMsg' })

export type BuildLogMsg = z.infer<typeof BuildLogMsgSchema>

export const PluginRunDataSchema = z
  .object({
    package: z.string().exactOptional(),
    version: z.string().exactOptional(),
    state: z.string().exactOptional(),
    reporting_event: z.string().exactOptional(),
    title: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    text: z.string().exactOptional(),
  })
  .meta({ ref: 'pluginRunData' })

export type PluginRunData = z.infer<typeof PluginRunDataSchema>

export const PluginRunSchema = z
  .intersection(PluginRunDataSchema, z.object({ deploy_id: z.string().exactOptional() }))
  .meta({ ref: 'pluginRun' })

export type PluginRun = z.infer<typeof PluginRunSchema>

export const MetadataSchema = z.object({}).meta({ ref: 'metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const DnsZoneSetupSchema = z
  .object({
    account_slug: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'dnsZoneSetup' })

export type DnsZoneSetup = z.infer<typeof DnsZoneSetupSchema>

export const DnsRecordSchema = z
  .object({
    id: z.string().exactOptional(),
    hostname: z.string().exactOptional(),
    type: z.string().exactOptional(),
    value: z.string().exactOptional(),
    ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    dns_zone_id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    flag: z.int().exactOptional(),
    tag: z.string().exactOptional(),
    managed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'dnsRecord' })

export type DnsRecord = z.infer<typeof DnsRecordSchema>

export const DnsZoneSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    errors: z.array(z.string()).exactOptional(),
    supported_record_types: z.array(z.string()).exactOptional(),
    user_id: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    records: z.array(DnsRecordSchema).exactOptional(),
    dns_servers: z.array(z.string()).exactOptional(),
    account_id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    account_slug: z.string().exactOptional(),
    account_name: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    ipv6_enabled: z.boolean().exactOptional(),
    dedicated: z.boolean().exactOptional(),
  })
  .meta({ ref: 'dnsZone' })

export type DnsZone = z.infer<typeof DnsZoneSchema>

export const DnsZonesSchema = z.array(DnsZoneSchema).meta({ ref: 'dnsZones' })

export type DnsZones = z.infer<typeof DnsZonesSchema>

export const DnsRecordCreateSchema = z
  .object({
    type: z.string().exactOptional(),
    hostname: z.string().exactOptional(),
    value: z.string().exactOptional(),
    ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    weight: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    port: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    flag: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    tag: z.string().exactOptional(),
  })
  .meta({ ref: 'dnsRecordCreate' })

export type DnsRecordCreate = z.infer<typeof DnsRecordCreateSchema>

export const DnsRecordsSchema = z.array(DnsRecordSchema).meta({ ref: 'dnsRecords' })

export type DnsRecords = z.infer<typeof DnsRecordsSchema>

export const SniCertificateSchema = z
  .object({
    state: z.string().exactOptional(),
    domains: z.array(z.string()).exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    expires_at: z.string().exactOptional(),
  })
  .meta({ ref: 'sniCertificate' })

export type SniCertificate = z.infer<typeof SniCertificateSchema>

export const TicketSchema = z
  .object({
    id: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    authorized: z.boolean().exactOptional(),
    created_at: z.string().exactOptional(),
  })
  .meta({ ref: 'ticket' })

export type Ticket = z.infer<typeof TicketSchema>

export const AccessTokenSchema = z
  .object({
    id: z.string().exactOptional(),
    access_token: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    user_email: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
  })
  .meta({ ref: 'accessToken' })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AssetSchema = z
  .object({
    id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    creator_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    state: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    url: z.string().exactOptional(),
    key: z.string().exactOptional(),
    visibility: z.string().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({ ref: 'asset' })

export type Asset = z.infer<typeof AssetSchema>

export const AssetFormSchema = z
  .object({
    url: z.string().exactOptional(),
    fields: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'assetForm' })

export type AssetForm = z.infer<typeof AssetFormSchema>

export const AssetSignatureSchema = z
  .object({ form: AssetFormSchema.exactOptional(), asset: AssetSchema.exactOptional() })
  .meta({ ref: 'assetSignature' })

export type AssetSignature = z.infer<typeof AssetSignatureSchema>

export const AssetPublicSignatureSchema = z
  .object({ url: z.string().exactOptional() })
  .meta({ ref: 'assetPublicSignature' })

export type AssetPublicSignature = z.infer<typeof AssetPublicSignatureSchema>

export const DeployKeySchema = z
  .object({
    id: z.string().exactOptional(),
    public_key: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
  })
  .meta({ ref: 'deployKey' })

export type DeployKey = z.infer<typeof DeployKeySchema>

export const MemberSchema = z
  .object({
    id: z.string().exactOptional(),
    full_name: z.string().exactOptional(),
    email: z.string().exactOptional(),
    avatar: z.string().exactOptional(),
    role: z.string().exactOptional(),
  })
  .meta({ ref: 'member' })

export type Member = z.infer<typeof MemberSchema>

export const PaymentMethodSchema = z
  .object({
    id: z.string().exactOptional(),
    method_name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    state: z.string().exactOptional(),
    data: z
      .object({
        card_type: z.string().exactOptional(),
        last4: z.string().exactOptional(),
        email: z.string().exactOptional(),
      })
      .exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({ ref: 'paymentMethod' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const AccountTypeSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    capabilities: z.object({}).exactOptional(),
    monthly_dollar_price: z.int().exactOptional(),
    yearly_dollar_price: z.int().exactOptional(),
    monthly_seats_addon_dollar_price: z.int().exactOptional(),
    yearly_seats_addon_dollar_price: z.int().exactOptional(),
  })
  .meta({ ref: 'accountType' })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const AccountSetupSchema = z
  .object({
    name: z.string(),
    type_id: z.string(),
    payment_method_id: z.string().exactOptional(),
    period: z.enum(['monthly', 'yearly']).exactOptional(),
    extra_seats_block: z.int().exactOptional(),
  })
  .meta({ ref: 'accountSetup' })

export type AccountSetup = z.infer<typeof AccountSetupSchema>

export const AccountUpdateSetupSchema = z
  .object({
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    type_id: z.string().exactOptional(),
    extra_seats_block: z.int().exactOptional(),
    billing_name: z.string().exactOptional(),
    billing_email: z.string().exactOptional(),
    billing_details: z.string().exactOptional(),
  })
  .meta({ ref: 'accountUpdateSetup' })

export type AccountUpdateSetup = z.infer<typeof AccountUpdateSetupSchema>

export const AccountAddMemberSetupSchema = z
  .object({
    role: z.enum(['Owner', 'Developer', 'Billing Admin', 'Reviewer']).exactOptional(),
    email: z.string().exactOptional(),
  })
  .meta({ ref: 'accountAddMemberSetup' })

export type AccountAddMemberSetup = z.infer<typeof AccountAddMemberSetupSchema>

export const AccountUpdateMemberSetupSchema = z
  .object({
    role: z.enum(['Owner', 'Developer', 'Billing Admin', 'Reviewer']).exactOptional(),
    site_access: z.enum(['all', 'none', 'selected']).exactOptional(),
    site_ids: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'accountUpdateMemberSetup' })

export type AccountUpdateMemberSetup = z.infer<typeof AccountUpdateMemberSetupSchema>

export const AccountUsageCapabilitySchema = z
  .object({ included: z.int().exactOptional(), used: z.int().exactOptional() })
  .meta({ ref: 'accountUsageCapability' })

export type AccountUsageCapability = z.infer<typeof AccountUsageCapabilitySchema>

export const AccountMembershipSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    type: z.string().exactOptional(),
    capabilities: z
      .object({
        sites: AccountUsageCapabilitySchema.exactOptional(),
        collaborators: AccountUsageCapabilitySchema.exactOptional(),
      })
      .exactOptional(),
    billing_name: z.string().exactOptional(),
    billing_email: z.string().exactOptional(),
    billing_details: z.string().exactOptional(),
    billing_period: z.string().exactOptional(),
    payment_method_id: z.string().exactOptional(),
    type_name: z.string().exactOptional(),
    type_id: z.string().exactOptional(),
    owner_ids: z.array(z.string()).exactOptional(),
    roles_allowed: z.array(z.string()).exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({ ref: 'accountMembership' })

export type AccountMembership = z.infer<typeof AccountMembershipSchema>

export const AuditLogSchema = z
  .object({
    id: z.string().exactOptional(),
    account_id: z.string().exactOptional(),
    payload: z
      .looseObject({
        actor_id: z.string().exactOptional(),
        actor_name: z.string().exactOptional(),
        actor_email: z.string().exactOptional(),
        action: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
        log_type: z.string().exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['actor_id', 'actor_name', 'actor_email', 'action', 'timestamp', 'log_type'].includes(
              key,
            ) || z.object({}).safeParse(value).success,
        ),
      )
      .exactOptional(),
  })
  .meta({ ref: 'auditLog' })

export type AuditLog = z.infer<typeof AuditLogSchema>

export const AgentRunnerUserSchema = z
  .object({
    id: z.string().exactOptional(),
    full_name: z.string().exactOptional(),
    email: z.string().exactOptional(),
    avatar_url: z.string().exactOptional(),
  })
  .meta({ ref: 'agentRunnerUser' })

export type AgentRunnerUser = z.infer<typeof AgentRunnerUserSchema>

export const AgentRunnerSchema = z
  .object({
    id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    parent_agent_runner_id: z.string().exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done`, `cancelled` or `archived`.',
      })
      .exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    done_at: z.string().exactOptional(),
    title: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    result_branch: z.string().exactOptional(),
    pr_url: z.string().exactOptional(),
    pr_branch: z.string().exactOptional(),
    pr_state: z
      .string()
      .meta({ description: 'One of `open`, `draft`, `merged` or `closed`.' })
      .exactOptional(),
    pr_number: z.int().exactOptional(),
    pr_is_being_created: z.boolean().exactOptional(),
    pr_error: z.string().exactOptional(),
    current_task: z
      .string()
      .meta({ description: 'What the agent is working on in the active session.' })
      .exactOptional(),
    result_diff: z.string().exactOptional(),
    sha: z.string().exactOptional(),
    merge_commit_sha: z.string().exactOptional(),
    merge_commit_error: z.string().exactOptional(),
    merge_commit_is_being_created: z.boolean().exactOptional(),
    base_deploy_id: z.string().exactOptional(),
    attached_file_keys: z.array(z.string()).exactOptional(),
    active_session_created_at: z.string().exactOptional(),
    has_result_diff: z
      .boolean()
      .meta({
        description:
          'Whether the run has changes, available from `GET /agent_runners/{agent_runner_id}/diff`.',
      })
      .exactOptional(),
    latest_session_deploy_id: z.string().exactOptional(),
    latest_session_deploy_url: z.string().exactOptional(),
    preview_state: z
      .string()
      .meta({
        description:
          'State of the deploy building the latest preview. Null until that deploy exists; `ready` once the preview is live.',
      })
      .exactOptional(),
    user: AgentRunnerUserSchema.exactOptional(),
  })
  .meta({ ref: 'agentRunner' })

export type AgentRunner = z.infer<typeof AgentRunnerSchema>

export const AgentRunnerSetupSchema = z
  .object({
    prompt: z.string(),
    branch: z
      .string()
      .meta({ description: "Branch to start from. Defaults to the site's production branch." })
      .exactOptional(),
    deploy_id: z
      .string()
      .meta({ description: 'Deploy to start from. Takes precedence over `branch`.' })
      .exactOptional(),
    agent: z
      .string()
      .meta({ description: 'Agent to run, for example `claude` or `codex`.' })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Model for the agent to use. Omit to let Netlify choose.' })
      .exactOptional(),
    effort: z
      .enum(['low', 'medium', 'high'])
      .meta({ description: 'Reasoning effort. Omit to let the agent decide.' })
      .exactOptional(),
    mode: z
      .enum(['normal', 'ask'])
      .meta({
        description:
          '`normal` (the default) changes code; `ask` answers questions without changing code.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'agentRunnerSetup' })

export type AgentRunnerSetup = z.infer<typeof AgentRunnerSetupSchema>

export const AgentRunnerSessionConfigSchema = z
  .object({ agent: z.string().exactOptional(), model: z.string().exactOptional() })
  .meta({ ref: 'agentRunnerSessionConfig' })

export type AgentRunnerSessionConfig = z.infer<typeof AgentRunnerSessionConfigSchema>

export const AgentRunnerSessionUsageSchema = z
  .object({
    total_input_tokens: z.int().exactOptional(),
    total_output_tokens: z.int().exactOptional(),
    total_cached_input_tokens: z.int().exactOptional(),
    total_cached_output_tokens: z.int().exactOptional(),
    total_tokens: z.int().exactOptional(),
    total_credits_cost: z
      .number()
      .meta({ description: 'Credits the session used.' })
      .exactOptional(),
  })
  .meta({ ref: 'agentRunnerSessionUsage' })

export type AgentRunnerSessionUsage = z.infer<typeof AgentRunnerSessionUsageSchema>

export const AgentRunnerSessionInteractionSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'One of `question`, `authorization` or `setup_request`. Only questions can be answered; the others can only be skipped.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'One of `pending`, `answered` or `skipped`.' })
      .exactOptional(),
    payload: z
      .any()
      .meta({
        description:
          'For a question, an array of questions, each with `question`, an optional `header`, `multiSelect` and `options` (each with `label` and an optional `description`). For `authorization` and `setup_request`, an object describing the request.',
      })
      .exactOptional(),
    response: z
      .array(z.any())
      .meta({ description: 'Answers aligned to `payload`; null entries were skipped.' })
      .exactOptional(),
  })
  .meta({ ref: 'agentRunnerSessionInteraction' })

export type AgentRunnerSessionInteraction = z.infer<typeof AgentRunnerSessionInteractionSchema>

export const AgentRunnerSessionStepSchema = z
  .object({ title: z.string().exactOptional(), message: z.string().exactOptional() })
  .meta({ ref: 'agentRunnerSessionStep' })

export type AgentRunnerSessionStep = z.infer<typeof AgentRunnerSessionStepSchema>

export const AgentRunnerSessionSchema = z
  .object({
    id: z.string().exactOptional(),
    agent_runner_id: z.string().exactOptional(),
    dev_server_id: z.string().exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done` or `cancelled`.',
      })
      .exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    done_at: z.string().exactOptional(),
    paused_at: z
      .string()
      .meta({
        description: 'When the session paused waiting on an interaction. Null once it resumes.',
      })
      .exactOptional(),
    title: z.string().exactOptional(),
    prompt: z.string().exactOptional(),
    agent_config: AgentRunnerSessionConfigSchema.exactOptional(),
    result: z.string().meta({ description: "The agent's summary of what it did." }).exactOptional(),
    result_diff: z.string().exactOptional(),
    commit_sha: z.string().exactOptional(),
    deploy_id: z.string().exactOptional(),
    deploy_url: z
      .string()
      .meta({ description: "URL of the session's deploy preview." })
      .exactOptional(),
    duration: z.int().exactOptional(),
    usage: AgentRunnerSessionUsageSchema.exactOptional(),
    interactions: z
      .record(z.string(), AgentRunnerSessionInteractionSchema)
      .meta({
        description:
          "Questions and requests from the agent, keyed by reference ID. A pending one pauses the session in `await_input` until it's answered or skipped.",
      })
      .exactOptional(),
    steps: z.array(AgentRunnerSessionStepSchema).exactOptional(),
    user: AgentRunnerUserSchema.exactOptional(),
    attached_file_keys: z.array(z.string()).exactOptional(),
    result_zip_file_name: z.string().exactOptional(),
    is_published: z.boolean().exactOptional(),
  })
  .meta({ ref: 'agentRunnerSession' })

export type AgentRunnerSession = z.infer<typeof AgentRunnerSessionSchema>

export const AgentRunnerSessionSetupSchema = z
  .object({
    prompt: z.string().meta({ description: 'What the agent should do. Required.' }).exactOptional(),
    agent: z.string().exactOptional(),
    model: z
      .string()
      .meta({ description: 'Model for the agent to use. Omit to let Netlify choose.' })
      .exactOptional(),
    mode: z
      .enum(['normal', 'ask'])
      .meta({
        description:
          '`normal` (the default) changes code; `ask` answers questions without changing code.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'agentRunnerSessionSetup' })

export type AgentRunnerSessionSetup = z.infer<typeof AgentRunnerSessionSetupSchema>

export const AgentRunnerSessionAnswerSchema = z
  .object({
    refId: z
      .string()
      .meta({ description: "Key of the pending interaction in the session's `interactions`." }),
    response: z
      .array(z.any())
      .meta({
        description:
          "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
      })
      .exactOptional(),
    skipped: z
      .boolean()
      .meta({ description: 'Skip the whole interaction instead of answering it.' })
      .exactOptional(),
    instruction: z
      .string()
      .meta({ description: 'Instruction for the agent when skipping.' })
      .exactOptional(),
  })
  .meta({ ref: 'agentRunnerSessionAnswer' })

export type AgentRunnerSessionAnswer = z.infer<typeof AgentRunnerSessionAnswerSchema>

export const ErrorSchema = z
  .object({
    code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    message: z.string(),
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const AgentRunnerErrorSchema = z
  .intersection(
    ErrorSchema,
    z.object({
      error_code: z
        .string()
        .meta({
          description: 'Machine-readable reason. Each operation lists the codes it can return.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'agentRunnerError' })

export type AgentRunnerError = z.infer<typeof AgentRunnerErrorSchema>

export const AgentRunnerHookSchema = z
  .object({
    id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    title: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    prompt: z.string().exactOptional(),
    agent: z.string().exactOptional(),
    url: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
  })
  .meta({ ref: 'agentRunnerHook' })

export type AgentRunnerHook = z.infer<typeof AgentRunnerHookSchema>

export const AgentRunnerHookSetupSchema = z
  .object({
    title: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    prompt: z.string().exactOptional(),
    agent: z.string().exactOptional(),
  })
  .meta({ ref: 'agentRunnerHookSetup' })

export type AgentRunnerHookSetup = z.infer<typeof AgentRunnerHookSetupSchema>

export const AgentRunnerHookCreatedSchema = z
  .intersection(AgentRunnerHookSchema, z.object({ secret: z.string().exactOptional() }))
  .meta({ ref: 'agentRunnerHookCreated' })

export type AgentRunnerHookCreated = z.infer<typeof AgentRunnerHookCreatedSchema>

export const BuildSetupSchema = z
  .object({ image: z.string().exactOptional(), clear_cache: z.boolean().exactOptional() })
  .meta({ ref: 'buildSetup' })

export type BuildSetup = z.infer<typeof BuildSetupSchema>

export const BuildHookSetupSchema = z
  .object({ title: z.string().exactOptional(), branch: z.string().exactOptional() })
  .meta({ ref: 'buildHookSetup' })

export type BuildHookSetup = z.infer<typeof BuildHookSetupSchema>

export const BuildHookSchema = z
  .object({
    id: z.string().exactOptional(),
    title: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    url: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
  })
  .meta({ ref: 'buildHook' })

export type BuildHook = z.infer<typeof BuildHookSchema>

export const DeployedBranchSchema = z
  .object({
    id: z.string().exactOptional(),
    deploy_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    url: z.string().exactOptional(),
    ssl_url: z.string().exactOptional(),
  })
  .meta({ ref: 'deployedBranch' })

export type DeployedBranch = z.infer<typeof DeployedBranchSchema>

export const UserSchema = z
  .object({
    id: z.string().exactOptional(),
    uid: z.string().exactOptional(),
    full_name: z.string().exactOptional(),
    avatar_url: z.string().exactOptional(),
    email: z.string().exactOptional(),
    affiliate_id: z.string().exactOptional(),
    site_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    created_at: z.string().exactOptional(),
    last_login: z.string().exactOptional(),
    login_providers: z.array(z.string()).exactOptional(),
    onboarding_progress: z.object({ slides: z.string().exactOptional() }).exactOptional(),
  })
  .meta({ ref: 'user' })

export type User = z.infer<typeof UserSchema>

export const SiteFunctionSchema = z
  .object({
    branch: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    functions: z.array(z.object({})).exactOptional(),
    id: z.string().exactOptional(),
    log_type: z.string().exactOptional(),
    provider: z.string().exactOptional(),
  })
  .meta({ ref: 'siteFunction' })

export type SiteFunction = z.infer<typeof SiteFunctionSchema>

export const DevServerSchema = z
  .object({
    id: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    url: z.string().exactOptional(),
    state: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    starting_at: z.string().exactOptional(),
    error_at: z.string().exactOptional(),
    live_at: z.string().exactOptional(),
    done_at: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ ref: 'devServer' })

export type DevServer = z.infer<typeof DevServerSchema>

export const DevServerHookSchema = z
  .object({
    id: z.string().exactOptional(),
    title: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    url: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    type: z.enum(['new_dev_server', 'content_refresh']).exactOptional(),
  })
  .meta({ ref: 'devServerHook' })

export type DevServerHook = z.infer<typeof DevServerHookSchema>

export const DevServerHookSetupSchema = z
  .object({
    title: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    type: z.enum(['new_dev_server', 'content_refresh']).exactOptional(),
  })
  .meta({ ref: 'devServerHookSetup' })

export type DevServerHookSetup = z.infer<typeof DevServerHookSetupSchema>

export const ProviderDefinitionSchema = z
  .object({
    token_env_var: z.string().exactOptional(),
    url_env_var: z.string().exactOptional(),
    models: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'providerDefinition' })

export type ProviderDefinition = z.infer<typeof ProviderDefinitionSchema>

export const AiGatewayTokenSchema = z
  .object({
    token: z.string().meta({ description: 'The AI Gateway authentication token' }).exactOptional(),
    url: z.string().meta({ description: 'AI gateway base url' }).exactOptional(),
    expires_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp when the token expires' })
      .exactOptional(),
  })
  .meta({ ref: 'aiGatewayToken' })

export type AiGatewayToken = z.infer<typeof AiGatewayTokenSchema>

export const PageParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
)
export const PerPageParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
)
export const RetryCountParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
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
  content: { 'application/json': { schema: resolver(z.object({})) } },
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
  content: { 'application/octet-stream': { schema: resolver(z.file()) } },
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
