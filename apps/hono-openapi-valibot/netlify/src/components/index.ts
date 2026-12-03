import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CreateDatabaseRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        region: v.pipe(
          v.string(),
          v.description(
            "The region where the database should be created. Defaults to the site's functions region if not specified.",
          ),
        ),
      }),
    ),
    v.description('Request body for creating a database'),
  ),
  v.metadata({ ref: 'createDatabaseRequest' }),
)

export type CreateDatabaseRequest = v.InferOutput<typeof CreateDatabaseRequestSchema>

export const DatabaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        connection_string: v.pipe(
          v.string(),
          v.description('The connection string for the database'),
        ),
      }),
    ),
    v.description('Response containing the database connection string'),
  ),
  v.metadata({ ref: 'databaseResponse' }),
)

export type DatabaseResponse = v.InferOutput<typeof DatabaseResponseSchema>

export const CreateDatabaseBranchRequestSchema = v.pipe(
  v.pipe(
    v.object({
      parent_branch_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
          ),
        ),
      ),
      branch_id: v.pipe(v.string(), v.description('The branch identifier')),
      metadata: v.optional(
        v.pipe(v.any(), v.description('Arbitrary metadata to associate with the branch')),
      ),
    }),
    v.description('Request body for creating a database branch'),
  ),
  v.metadata({ ref: 'createDatabaseBranchRequest' }),
)

export type CreateDatabaseBranchRequest = v.InferOutput<typeof CreateDatabaseBranchRequestSchema>

export const DatabaseBranchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        connection_string: v.pipe(
          v.string(),
          v.description('The connection string for the database branch'),
        ),
        metadata: v.pipe(v.any(), v.description('Metadata associated with the branch')),
      }),
    ),
    v.description('Response containing the database branch connection string'),
  ),
  v.metadata({ ref: 'databaseBranchResponse' }),
)

export type DatabaseBranchResponse = v.InferOutput<typeof DatabaseBranchResponseSchema>

export const DatabaseBranchComputeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_state: v.pipe(
          v.picklist(['active', 'idle']),
          v.description('The current state of the compute endpoint'),
        ),
        autoscaling_limit_min_cu: v.pipe(
          v.number(),
          v.description('Minimum compute units for autoscaling'),
        ),
        autoscaling_limit_max_cu: v.pipe(
          v.number(),
          v.description('Maximum compute units for autoscaling'),
        ),
        suspend_timeout_seconds: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Seconds of inactivity before the compute endpoint is suspended'),
        ),
        last_active: v.pipe(v.string(), v.description('When the compute endpoint was last active')),
      }),
    ),
    v.description('Compute endpoint status for a branch'),
  ),
  v.metadata({ ref: 'databaseBranchCompute' }),
)

export type DatabaseBranchCompute = v.InferOutput<typeof DatabaseBranchComputeSchema>

export const DatabaseBranchDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branch_id: v.pipe(v.string(), v.description('The branch identifier')),
        name: v.pipe(v.string(), v.description('The branch name')),
        connection_string: v.pipe(
          v.string(),
          v.description('The connection string for the branch'),
        ),
        state: v.pipe(
          v.picklist(['init', 'creating', 'resetting', 'ready', 'archived']),
          v.description('The current state of the branch'),
        ),
        logical_size_bytes: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The logical size of the branch in bytes'),
        ),
        created_at: v.pipe(v.string(), v.description('When the branch was created')),
        updated_at: v.pipe(v.string(), v.description('When the branch was last updated')),
        last_active_at: v.pipe(v.string(), v.description('When the branch was last active')),
        compute: DatabaseBranchComputeSchema,
        metadata: v.pipe(v.any(), v.description('Metadata associated with the branch')),
      }),
    ),
    v.description('Detailed information about a database branch'),
  ),
  v.metadata({ ref: 'databaseBranchDetail' }),
)

export type DatabaseBranchDetail = v.InferOutput<typeof DatabaseBranchDetailSchema>

export const DatabaseBranchesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branches: v.pipe(
          v.array(DatabaseBranchDetailSchema),
          v.description('List of database branches'),
        ),
      }),
    ),
    v.description('Response containing a list of database branches'),
  ),
  v.metadata({ ref: 'databaseBranchesResponse' }),
)

export type DatabaseBranchesResponse = v.InferOutput<typeof DatabaseBranchesResponseSchema>

export const DatabaseSnapshotMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deploy: v.pipe(v.any(), v.description('Deploy information associated with the snapshot')),
        source: v.pipe(v.string(), v.description('The source that created the snapshot')),
      }),
    ),
    v.description('Metadata associated with a snapshot'),
  ),
  v.metadata({ ref: 'databaseSnapshotMetadata' }),
)

export type DatabaseSnapshotMetadata = v.InferOutput<typeof DatabaseSnapshotMetadataSchema>

export const CreateDatabaseSnapshotRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branch_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the branch to snapshot. Defaults to "production" if not specified.',
          ),
        ),
        name: v.pipe(v.string(), v.description('A name for the snapshot')),
        metadata: DatabaseSnapshotMetadataSchema,
      }),
    ),
    v.description('Request body for creating a database snapshot'),
  ),
  v.metadata({ ref: 'createDatabaseSnapshotRequest' }),
)

export type CreateDatabaseSnapshotRequest = v.InferOutput<
  typeof CreateDatabaseSnapshotRequestSchema
>

export const DatabaseSnapshotSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier of the snapshot')),
        source_branch_id: v.pipe(
          v.string(),
          v.description('The ID of the branch that was snapshotted'),
        ),
        manual: v.pipe(v.boolean(), v.description('Whether this snapshot was manually created')),
        created_at: v.pipe(v.string(), v.description('When the snapshot was created')),
        expires_at: v.pipe(v.string(), v.description('When the snapshot expires')),
        timestamp: v.pipe(v.string(), v.description('The point-in-time timestamp of the snapshot')),
        metadata: DatabaseSnapshotMetadataSchema,
      }),
    ),
    v.description('A point-in-time snapshot of a database branch'),
  ),
  v.metadata({ ref: 'databaseSnapshot' }),
)

export type DatabaseSnapshot = v.InferOutput<typeof DatabaseSnapshotSchema>

export const DatabaseSnapshotsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        snapshots: v.pipe(
          v.array(DatabaseSnapshotSchema),
          v.description('List of database snapshots'),
        ),
      }),
    ),
    v.description('Response containing a list of database snapshots'),
  ),
  v.metadata({ ref: 'databaseSnapshotsResponse' }),
)

export type DatabaseSnapshotsResponse = v.InferOutput<typeof DatabaseSnapshotsResponseSchema>

export const RestoreDatabaseSnapshotRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branch_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
          ),
        ),
      }),
    ),
    v.description('Request body for restoring a database snapshot'),
  ),
  v.metadata({ ref: 'restoreDatabaseSnapshotRequest' }),
)

export type RestoreDatabaseSnapshotRequest = v.InferOutput<
  typeof RestoreDatabaseSnapshotRequestSchema
>

export const DatabaseComputeSettingsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        min_cu: v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0.25), v.maxValue(16))),
          v.description(
            'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
          ),
        ),
        max_cu: v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0.25), v.maxValue(16))),
          v.description(
            'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
          ),
        ),
        sleep_timeout_seconds: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-1n),
            ),
          ),
          v.description(
            'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
          ),
        ),
      }),
    ),
    v.description(
      'Request body for setting compute settings. All fields are optional; only provided fields are updated.',
    ),
  ),
  v.metadata({ ref: 'databaseComputeSettingsRequest' }),
)

export type DatabaseComputeSettingsRequest = v.InferOutput<
  typeof DatabaseComputeSettingsRequestSchema
>

export const DatabaseComputeSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        min_cu: v.pipe(v.number(), v.description('Minimum compute units')),
        max_cu: v.pipe(v.number(), v.description('Maximum compute units')),
        sleep_timeout_seconds: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Seconds of inactivity before suspension'),
        ),
      }),
    ),
    v.description('Compute settings for a database or branch'),
  ),
  v.metadata({ ref: 'databaseComputeSettings' }),
)

export type DatabaseComputeSettings = v.InferOutput<typeof DatabaseComputeSettingsSchema>

export const RunDatabaseMigrationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dry_run: v.pipe(
          v.boolean(),
          v.description('If true, validates migrations without applying them.'),
        ),
      }),
    ),
    v.description('Request body for running database migrations'),
  ),
  v.metadata({ ref: 'runDatabaseMigrationsRequest' }),
)

export type RunDatabaseMigrationsRequest = v.InferOutput<typeof RunDatabaseMigrationsRequestSchema>

export const ResetDatabaseBranchRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source_branch_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
          ),
        ),
      }),
    ),
    v.description('Request body for resetting a database branch'),
  ),
  v.metadata({ ref: 'resetDatabaseBranchRequest' }),
)

export type ResetDatabaseBranchRequest = v.InferOutput<typeof ResetDatabaseBranchRequestSchema>

export const ResetDatabaseBranchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reset: v.pipe(
          v.boolean(),
          v.description(
            'Whether the branch was actually re-forked. False when the target was already in sync with the source and `force=true` was not set.',
          ),
        ),
        connection_string: v.pipe(
          v.string(),
          v.description('The connection string for the reset (or unchanged) branch'),
        ),
        metadata: v.pipe(v.any(), v.description('Metadata associated with the branch')),
      }),
    ),
    v.description('Response for a database branch reset'),
  ),
  v.metadata({ ref: 'resetDatabaseBranchResponse' }),
)

export type ResetDatabaseBranchResponse = v.InferOutput<typeof ResetDatabaseBranchResponseSchema>

export const DatabaseMigrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The migration version number'),
        ),
        name: v.pipe(v.string(), v.description('The migration name')),
        path: v.pipe(
          v.string(),
          v.description('The path to the migration file in the deploy bundle'),
        ),
        applied: v.pipe(
          v.boolean(),
          v.description('Whether this migration has been applied to the branch'),
        ),
      }),
    ),
    v.description('A migration available to a database branch'),
  ),
  v.metadata({ ref: 'databaseMigration' }),
)

export type DatabaseMigration = v.InferOutput<typeof DatabaseMigrationSchema>

export const ListDatabaseMigrationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        migrations: v.pipe(v.array(DatabaseMigrationSchema), v.description('List of migrations')),
      }),
    ),
    v.description('Response containing the list of migrations for a branch'),
  ),
  v.metadata({ ref: 'listDatabaseMigrationsResponse' }),
)

export type ListDatabaseMigrationsResponse = v.InferOutput<
  typeof ListDatabaseMigrationsResponseSchema
>

export const DatabaseMigrationDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The migration version number'),
        ),
        name: v.pipe(v.string(), v.description('The migration name')),
        path: v.pipe(
          v.string(),
          v.description('The path to the migration file in the deploy bundle'),
        ),
        content: v.pipe(v.string(), v.description('The raw contents of the migration file')),
      }),
    ),
    v.description('A migration with its file contents'),
  ),
  v.metadata({ ref: 'databaseMigrationDetail' }),
)

export type DatabaseMigrationDetail = v.InferOutput<typeof DatabaseMigrationDetailSchema>

export const DeployValidationsReportSecretScanResultSchema = v.pipe(
  v.partial(
    v.object({
      scannedFilesCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of files scanned'),
      ),
      secretsScanMatches: v.pipe(
        v.array(v.string()),
        v.description('The list of secrets scan matches'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeployValidationsReport_SecretScanResult' }),
)

export type DeployValidationsReportSecretScanResult = v.InferOutput<
  typeof DeployValidationsReportSecretScanResultSchema
>

export const DeployValidationsReportSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The id of the deploy validations report')),
      deploy_id: v.pipe(v.string(), v.description('The id of the deploy')),
      secret_scan_result: DeployValidationsReportSecretScanResultSchema,
    }),
  ),
  v.metadata({ ref: 'DeployValidationsReport' }),
)

export type DeployValidationsReport = v.InferOutput<typeof DeployValidationsReportSchema>

export const SplitTestSetupSchema = v.pipe(
  v.partial(v.object({ branch_tests: v.object({}) })),
  v.metadata({ ref: 'splitTestSetup' }),
)

export type SplitTestSetup = v.InferOutput<typeof SplitTestSetupSchema>

export const SplitTestSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      site_id: v.string(),
      name: v.string(),
      path: v.string(),
      branches: v.array(v.object({})),
      active: v.boolean(),
      created_at: v.string(),
      updated_at: v.string(),
      unpublished_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'splitTest' }),
)

export type SplitTest = v.InferOutput<typeof SplitTestSchema>

export const SplitTestsSchema = v.pipe(v.array(SplitTestSchema), v.metadata({ ref: 'splitTests' }))

export type SplitTests = v.InferOutput<typeof SplitTestsSchema>

export const ServiceInstanceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      url: v.string(),
      config: v.object({}),
      external_attributes: v.object({}),
      service_slug: v.string(),
      service_path: v.string(),
      service_name: v.string(),
      env: v.object({}),
      snippets: v.array(v.object({})),
      auth_url: v.string(),
      created_at: v.string(),
      updated_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'serviceInstance' }),
)

export type ServiceInstance = v.InferOutput<typeof ServiceInstanceSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      service_path: v.string(),
      long_description: v.string(),
      description: v.string(),
      events: v.array(v.object({})),
      tags: v.array(v.string()),
      icon: v.string(),
      manifest_url: v.string(),
      environments: v.array(v.string()),
      created_at: v.string(),
      updated_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const FunctionScheduleSchema = v.pipe(
  v.partial(v.object({ name: v.string(), cron: v.string() })),
  v.metadata({ ref: 'functionSchedule' }),
)

export type FunctionSchedule = v.InferOutput<typeof FunctionScheduleSchema>

export const DeploySchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      site_id: v.string(),
      user_id: v.string(),
      build_id: v.string(),
      state: v.string(),
      name: v.string(),
      url: v.string(),
      ssl_url: v.string(),
      admin_url: v.string(),
      deploy_url: v.string(),
      deploy_ssl_url: v.string(),
      screenshot_url: v.string(),
      review_id: v.number(),
      draft: v.boolean(),
      required: v.array(v.string()),
      required_functions: v.array(v.string()),
      required_edge_functions: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of code_shas for the edge-function bundles that need to be uploaded to\ncomplete the deploy.\n',
        ),
      ),
      required_server: v.pipe(
        v.array(v.string()),
        v.description(
          "The SHA256 digest of the deploy's Netlify Server bundle, when it still needs to\nbe uploaded to complete the deploy. A deploy has at most one server, so this\nholds either nothing or a single digest.\n",
        ),
      ),
      error_message: v.string(),
      branch: v.string(),
      commit_ref: v.string(),
      commit_url: v.string(),
      skipped: v.boolean(),
      created_at: v.string(),
      updated_at: v.string(),
      published_at: v.string(),
      title: v.string(),
      context: v.string(),
      locked: v.boolean(),
      review_url: v.string(),
      framework: v.string(),
      skew_protection_token: v.string(),
      function_schedules: v.array(FunctionScheduleSchema),
      functions_region: v.pipe(
        v.string(),
        v.description('The functions region for this deploy as an airport code.\n'),
      ),
      functions_region_overrides: v.pipe(
        v.array(v.partial(v.object({ name: v.string(), region: v.string() }))),
        v.description(
          'Functions in the deploy that explicitly specify their own region\n(airport code).\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'deploy' }),
)

export type Deploy = v.InferOutput<typeof DeploySchema>

export const RepoInfoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      provider: v.string(),
      deploy_key_id: v.string(),
      repo_path: v.string(),
      repo_branch: v.string(),
      dir: v.string(),
      functions_dir: v.pipe(
        v.string(),
        v.description(
          'The directory where Netlify can find your compiled functions to deploy them. Defaults to netlify/functions if not set. You can also define and override this setting in your project’s netlify.toml file.',
        ),
      ),
      cmd: v.pipe(
        v.string(),
        v.description(
          'The build command to run. This is the command that Netlify runs to build your site. If a site has a netlify.toml file with a build command it will override this value.',
        ),
      ),
      allowed_branches: v.array(v.string()),
      public_repo: v.boolean(),
      private_logs: v.boolean(),
      repo_url: v.string(),
      env: v.record(v.string(), v.string()),
      installation_id: v.pipe(v.number(), v.integer()),
      stop_builds: v.pipe(
        v.boolean(),
        v.description(
          'When true, Netlify will not build your project automatically. You can build locally via the CLI and then publish new deploys manually via the CLI or the API.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'repoInfo' }),
)

export type RepoInfo = v.InferOutput<typeof RepoInfoSchema>

export const SiteSchema = v.pipe(
  v.object({
    id: v.optional(v.string()),
    state: v.optional(v.string()),
    plan: v.optional(v.string()),
    name: v.optional(v.string()),
    custom_domain: v.optional(v.string()),
    domain_aliases: v.optional(v.array(v.string())),
    branch_deploy_custom_domain: v.optional(v.string()),
    deploy_preview_custom_domain: v.optional(v.string()),
    password: v.optional(v.string()),
    notification_email: v.optional(v.string()),
    url: v.optional(v.string()),
    ssl_url: v.optional(v.string()),
    admin_url: v.optional(v.string()),
    screenshot_url: v.optional(v.string()),
    created_at: v.optional(v.string()),
    updated_at: v.optional(v.string()),
    user_id: v.optional(v.string()),
    session_id: v.optional(v.string()),
    ssl: v.optional(v.boolean()),
    force_ssl: v.optional(v.boolean()),
    managed_dns: v.optional(v.boolean()),
    deploy_url: v.optional(v.string()),
    published_deploy: v.optional(DeploySchema),
    account_id: v.optional(v.string()),
    account_name: v.optional(v.string()),
    account_slug: v.optional(v.string()),
    git_provider: v.optional(v.string()),
    deploy_hook: v.optional(v.string()),
    capabilities: v.optional(v.record(v.string(), v.object({}))),
    processing_settings: v.optional(
      v.partial(v.object({ html: v.partial(v.object({ pretty_urls: v.boolean() })) })),
    ),
    build_settings: v.optional(RepoInfoSchema),
    id_domain: v.optional(v.string()),
    default_hooks_data: v.optional(v.partial(v.object({ access_token: v.string() }))),
    build_image: v.optional(v.string()),
    prerender: v.optional(v.string()),
    functions_region: v.optional(v.string()),
    prevent_non_git_prod_deploys: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'site' }),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const SiteSetupSchema = v.pipe(
  v.intersect([SiteSchema, v.partial(v.object({ repo: RepoInfoSchema }))]),
  v.metadata({ ref: 'siteSetup' }),
)

export type SiteSetup = v.InferOutput<typeof SiteSetupSchema>

export const SubmissionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      email: v.string(),
      name: v.string(),
      first_name: v.string(),
      last_name: v.string(),
      company: v.string(),
      summary: v.string(),
      body: v.string(),
      data: v.object({}),
      created_at: v.string(),
      site_url: v.string(),
    }),
  ),
  v.metadata({ ref: 'submission' }),
)

export type Submission = v.InferOutput<typeof SubmissionSchema>

export const EnvVarValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description("The environment variable value's universally unique ID"),
        ),
        value: v.pipe(v.string(), v.description("The environment variable's unencrypted value")),
        context: v.pipe(
          v.picklist([
            'all',
            'dev',
            'dev-server',
            'branch-deploy',
            'deploy-preview',
            'production',
            'branch',
          ]),
          v.description(
            'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`.',
          ),
        ),
        context_parameter: v.pipe(
          v.string(),
          v.description(
            'An additional parameter for custom branches. Currently, this is used for specifying a branch name when `context=branch`.',
          ),
        ),
      }),
    ),
    v.description('Environment variable value model definition'),
  ),
  v.metadata({ ref: 'envVarValue' }),
)

export type EnvVarValue = v.InferOutput<typeof EnvVarValueSchema>

export const EnvVarUserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description("The user's unique identifier")),
      full_name: v.pipe(v.string(), v.description("The user's full name (first and last)")),
      email: v.pipe(v.string(), v.description("The user's email address")),
      avatar_url: v.pipe(v.string(), v.description("A URL pointing to the user's avatar")),
    }),
  ),
  v.metadata({ ref: 'envVarUser' }),
)

export type EnvVarUser = v.InferOutput<typeof EnvVarUserSchema>

export const EnvVarSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description('The environment variable key, like ALGOLIA_ID (case-sensitive)'),
        ),
        scopes: v.pipe(
          v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
          v.description('The scopes that this environment variable is set to'),
        ),
        values: v.pipe(
          v.array(EnvVarValueSchema),
          v.description('An array of Value objects containing values and metadata'),
        ),
        is_secret: v.pipe(
          v.boolean(),
          v.description(
            "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp of when the value was last updated'),
        ),
        updated_by: EnvVarUserSchema,
      }),
    ),
    v.description('Environment variable model definition'),
  ),
  v.metadata({ ref: 'envVar' }),
)

export type EnvVar = v.InferOutput<typeof EnvVarSchema>

export const FormSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      site_id: v.string(),
      name: v.string(),
      paths: v.array(v.string()),
      submission_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.array(v.object({})),
      created_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'form' }),
)

export type Form = v.InferOutput<typeof FormSchema>

export const IdentityUserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      email: v.string(),
      aud: v.string(),
      role: v.string(),
      confirmed_at: v.string(),
      invited_at: v.string(),
      confirmation_sent_at: v.string(),
      recovery_sent_at: v.string(),
      email_change_sent_at: v.string(),
      last_sign_in_at: v.string(),
      app_metadata: v.partial(v.object({ provider: v.string(), roles: v.array(v.string()) })),
      user_metadata: v.object({}),
      created_at: v.string(),
      updated_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'identityUser' }),
)

export type IdentityUser = v.InferOutput<typeof IdentityUserSchema>

export const HookTypeSchema = v.pipe(
  v.partial(
    v.object({ name: v.string(), events: v.array(v.string()), fields: v.array(v.object({})) }),
  ),
  v.metadata({ ref: 'hookType' }),
)

export type HookType = v.InferOutput<typeof HookTypeSchema>

export const HookSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      site_id: v.string(),
      type: v.string(),
      event: v.string(),
      data: v.object({}),
      created_at: v.string(),
      updated_at: v.string(),
      disabled: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'hook' }),
)

export type Hook = v.InferOutput<typeof HookSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      path: v.string(),
      sha: v.string(),
      mime_type: v.string(),
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'file' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const FunctionSchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string(), sha: v.string(), region: v.string() })),
  v.metadata({ ref: 'function' }),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const SnippetSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      site_id: v.string(),
      title: v.string(),
      general: v.string(),
      general_position: v.string(),
      goal: v.string(),
      goal_position: v.string(),
    }),
  ),
  v.metadata({ ref: 'snippet' }),
)

export type Snippet = v.InferOutput<typeof SnippetSchema>

export const PurgeSchema = v.pipe(
  v.partial(
    v.object({ site_id: v.string(), site_slug: v.string(), cache_tags: v.array(v.string()) }),
  ),
  v.metadata({ ref: 'purge' }),
)

export type Purge = v.InferOutput<typeof PurgeSchema>

export const DeployEnvironmentVariableSchema = v.pipe(
  v.object({
    key: v.string(),
    value: v.string(),
    is_secret: v.boolean(),
    scopes: v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
  }),
  v.metadata({ ref: 'deployEnvironmentVariable' }),
)

export type DeployEnvironmentVariable = v.InferOutput<typeof DeployEnvironmentVariableSchema>

export const FunctionRouteSchema = v.pipe(
  v.partial(
    v.object({
      pattern: v.string(),
      literal: v.string(),
      expression: v.string(),
      methods: v.array(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])),
      prefer_static: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'functionRoute' }),
)

export type FunctionRoute = v.InferOutput<typeof FunctionRouteSchema>

export const ExcludedFunctionRouteSchema = v.pipe(
  v.partial(v.object({ pattern: v.string(), literal: v.string(), expression: v.string() })),
  v.metadata({ ref: 'excludedFunctionRoute' }),
)

export type ExcludedFunctionRoute = v.InferOutput<typeof ExcludedFunctionRouteSchema>

export const TrafficRulesRateLimitConfigSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.literal('sliding_window'),
      window_size: v.pipe(v.number(), v.integer()),
      window_limit: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'trafficRulesRateLimitConfig' }),
)

export type TrafficRulesRateLimitConfig = v.InferOutput<typeof TrafficRulesRateLimitConfigSchema>

export const TrafficRulesAggregateConfigSchema = v.pipe(
  v.partial(
    v.object({ keys: v.array(v.partial(v.object({ type: v.picklist(['ip', 'domain']) }))) }),
  ),
  v.metadata({ ref: 'trafficRulesAggregateConfig' }),
)

export type TrafficRulesAggregateConfig = v.InferOutput<typeof TrafficRulesAggregateConfigSchema>

export const TrafficRulesConfigSchema = v.pipe(
  v.partial(
    v.object({
      action: v.partial(
        v.object({
          type: v.string(),
          config: v.partial(
            v.object({
              to: v.string(),
              rate_limit_config: TrafficRulesRateLimitConfigSchema,
              aggregate: TrafficRulesAggregateConfigSchema,
            }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'trafficRulesConfig' }),
)

export type TrafficRulesConfig = v.InferOutput<typeof TrafficRulesConfigSchema>

export const FunctionConfigSchema = v.pipe(
  v.partial(
    v.object({
      display_name: v.string(),
      generator: v.string(),
      build_data: v.object({}),
      memory: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The function's memory allocation in MB. Mutually exclusive with `vcpu`.\n"),
      ),
      routes: v.array(FunctionRouteSchema),
      excluded_routes: v.array(ExcludedFunctionRouteSchema),
      priority: v.pipe(v.number(), v.integer()),
      region: v.string(),
      traffic_rules: TrafficRulesConfigSchema,
      vcpu: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Number of vCPUs to provision for the function. Allowed range is\n0.5–2.\n'),
      ),
      event_subscriptions: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'functionConfig' }),
)

export type FunctionConfig = v.InferOutput<typeof FunctionConfigSchema>

export const DeployFilesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        files: v.pipe(
          v.object({}),
          v.description('A hash mapping file paths to SHA1 digests of the file contents.'),
        ),
        zip: v.pipe(
          v.file(),
          v.description(
            "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
          ),
        ),
        draft: v.boolean(),
        async: v.boolean(),
        functions: v.object({}),
        edge_functions: v.pipe(
          v.object({}),
          v.description(
            "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
          ),
        ),
        server: v.pipe(
          v.object({
            sha: v.pipe(v.string(), v.description('The SHA256 digest of the server bundle.')),
            region: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
                ),
              ),
            ),
            instance_size: v.optional(
              v.pipe(
                v.picklist(['small', 'medium', 'large']),
                v.description(
                  'The size of the instances the server runs on. A default size is used when\nabsent.\n',
                ),
              ),
            ),
            routes: v.optional(
              v.pipe(v.array(FunctionRouteSchema), v.description('The paths the server handles.')),
            ),
            excluded_routes: v.optional(
              v.pipe(
                v.array(ExcludedFunctionRouteSchema),
                v.description('Paths within `routes` that the server does not handle.'),
              ),
            ),
            runtime_version: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
                ),
              ),
            ),
            scale: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    min: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(0n),
                        ),
                      ),
                      v.description(
                        'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                      ),
                    ),
                    max: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(1n),
                        ),
                      ),
                      v.description(
                        "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                      ),
                    ),
                  }),
                ),
                v.description('How many instances of the server run.'),
              ),
            ),
          }),
          v.description(
            "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
          ),
        ),
        function_schedules: v.array(FunctionScheduleSchema),
        functions_config: v.record(v.string(), FunctionConfigSchema),
        branch: v.string(),
        framework: v.string(),
        framework_version: v.string(),
        environment: v.pipe(
          v.array(DeployEnvironmentVariableSchema),
          v.description(
            'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
          ),
        ),
      }),
    ),
    v.description(
      "Deploy files can be provided in two ways:\n1. As a JSON object using 'files' (a hash mapping file paths to SHA1 digests), OR\n2. As a zip file using one of these methods:\n   - Set Content-Type to 'application/zip' and send the zip file as the raw request body\n   - Include the zip file content in the 'zip' field of this JSON object with Content-Type 'application/json'\n",
    ),
  ),
  v.metadata({ ref: 'deployFiles' }),
)

export type DeployFiles = v.InferOutput<typeof DeployFilesSchema>

export const PluginParamsSchema = v.pipe(
  v.partial(v.object({ pinned_version: v.string() })),
  v.metadata({ ref: 'pluginParams' }),
)

export type PluginParams = v.InferOutput<typeof PluginParamsSchema>

export const PluginSchema = v.pipe(
  v.partial(v.object({ package: v.string(), pinned_version: v.string() })),
  v.metadata({ ref: 'plugin' }),
)

export type Plugin = v.InferOutput<typeof PluginSchema>

export const BuildStatusSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(v.number(), v.integer()),
      pending_concurrency: v.pipe(v.number(), v.integer()),
      enqueued: v.pipe(v.number(), v.integer()),
      build_count: v.pipe(v.number(), v.integer()),
      minutes: v.partial(
        v.object({
          current: v.pipe(v.number(), v.integer()),
          current_average_sec: v.pipe(v.number(), v.integer()),
          previous: v.pipe(v.number(), v.integer()),
          period_start_date: v.string(),
          period_end_date: v.string(),
          last_updated_at: v.string(),
          included_minutes: v.string(),
          included_minutes_with_packs: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'buildStatus' }),
)

export type BuildStatus = v.InferOutput<typeof BuildStatusSchema>

export const BuildSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      deploy_id: v.string(),
      sha: v.string(),
      done: v.boolean(),
      error: v.string(),
      created_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'build' }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const BuildLogMsgSchema = v.pipe(
  v.partial(
    v.object({
      message: v.string(),
      error: v.boolean(),
      section: v.picklist(['initializing', 'building', 'deploying', 'cleanup', 'postprocessing']),
    }),
  ),
  v.metadata({ ref: 'buildLogMsg' }),
)

export type BuildLogMsg = v.InferOutput<typeof BuildLogMsgSchema>

export const PluginRunDataSchema = v.pipe(
  v.partial(
    v.object({
      package: v.string(),
      version: v.string(),
      state: v.string(),
      reporting_event: v.string(),
      title: v.string(),
      summary: v.string(),
      text: v.string(),
    }),
  ),
  v.metadata({ ref: 'pluginRunData' }),
)

export type PluginRunData = v.InferOutput<typeof PluginRunDataSchema>

export const PluginRunSchema = v.pipe(
  v.intersect([PluginRunDataSchema, v.partial(v.object({ deploy_id: v.string() }))]),
  v.metadata({ ref: 'pluginRun' }),
)

export type PluginRun = v.InferOutput<typeof PluginRunSchema>

export const MetadataSchema = v.pipe(v.object({}), v.metadata({ ref: 'metadata' }))

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const DnsZoneSetupSchema = v.pipe(
  v.partial(v.object({ account_slug: v.string(), site_id: v.string(), name: v.string() })),
  v.metadata({ ref: 'dnsZoneSetup' }),
)

export type DnsZoneSetup = v.InferOutput<typeof DnsZoneSetupSchema>

export const DnsRecordSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      hostname: v.string(),
      type: v.string(),
      value: v.string(),
      ttl: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      priority: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dns_zone_id: v.string(),
      site_id: v.string(),
      flag: v.pipe(v.number(), v.integer()),
      tag: v.string(),
      managed: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'dnsRecord' }),
)

export type DnsRecord = v.InferOutput<typeof DnsRecordSchema>

export const DnsZoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      errors: v.array(v.string()),
      supported_record_types: v.array(v.string()),
      user_id: v.string(),
      created_at: v.string(),
      updated_at: v.string(),
      records: v.array(DnsRecordSchema),
      dns_servers: v.array(v.string()),
      account_id: v.string(),
      site_id: v.string(),
      account_slug: v.string(),
      account_name: v.string(),
      domain: v.string(),
      ipv6_enabled: v.boolean(),
      dedicated: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'dnsZone' }),
)

export type DnsZone = v.InferOutput<typeof DnsZoneSchema>

export const DnsZonesSchema = v.pipe(v.array(DnsZoneSchema), v.metadata({ ref: 'dnsZones' }))

export type DnsZones = v.InferOutput<typeof DnsZonesSchema>

export const DnsRecordCreateSchema = v.pipe(
  v.partial(
    v.object({
      type: v.string(),
      hostname: v.string(),
      value: v.string(),
      ttl: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      priority: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      weight: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      port: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      flag: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tag: v.string(),
    }),
  ),
  v.metadata({ ref: 'dnsRecordCreate' }),
)

export type DnsRecordCreate = v.InferOutput<typeof DnsRecordCreateSchema>

export const DnsRecordsSchema = v.pipe(v.array(DnsRecordSchema), v.metadata({ ref: 'dnsRecords' }))

export type DnsRecords = v.InferOutput<typeof DnsRecordsSchema>

export const SniCertificateSchema = v.pipe(
  v.partial(
    v.object({
      state: v.string(),
      domains: v.array(v.string()),
      created_at: v.string(),
      updated_at: v.string(),
      expires_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'sniCertificate' }),
)

export type SniCertificate = v.InferOutput<typeof SniCertificateSchema>

export const TicketSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      client_id: v.string(),
      authorized: v.boolean(),
      created_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'ticket' }),
)

export type Ticket = v.InferOutput<typeof TicketSchema>

export const AccessTokenSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      access_token: v.string(),
      user_id: v.string(),
      user_email: v.string(),
      created_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'accessToken' }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AssetSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      site_id: v.string(),
      creator_id: v.string(),
      name: v.string(),
      state: v.string(),
      content_type: v.string(),
      url: v.string(),
      key: v.string(),
      visibility: v.string(),
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      created_at: v.string(),
      updated_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'asset' }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetFormSchema = v.pipe(
  v.partial(v.object({ url: v.string(), fields: v.record(v.string(), v.string()) })),
  v.metadata({ ref: 'assetForm' }),
)

export type AssetForm = v.InferOutput<typeof AssetFormSchema>

export const AssetSignatureSchema = v.pipe(
  v.partial(v.object({ form: AssetFormSchema, asset: AssetSchema })),
  v.metadata({ ref: 'assetSignature' }),
)

export type AssetSignature = v.InferOutput<typeof AssetSignatureSchema>

export const AssetPublicSignatureSchema = v.pipe(
  v.partial(v.object({ url: v.string() })),
  v.metadata({ ref: 'assetPublicSignature' }),
)

export type AssetPublicSignature = v.InferOutput<typeof AssetPublicSignatureSchema>

export const DeployKeySchema = v.pipe(
  v.partial(v.object({ id: v.string(), public_key: v.string(), created_at: v.string() })),
  v.metadata({ ref: 'deployKey' }),
)

export type DeployKey = v.InferOutput<typeof DeployKeySchema>

export const MemberSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      full_name: v.string(),
      email: v.string(),
      avatar: v.string(),
      role: v.string(),
    }),
  ),
  v.metadata({ ref: 'member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const PaymentMethodSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      method_name: v.string(),
      type: v.string(),
      state: v.string(),
      data: v.partial(v.object({ card_type: v.string(), last4: v.string(), email: v.string() })),
      created_at: v.string(),
      updated_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'paymentMethod' }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const AccountTypeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      capabilities: v.object({}),
      monthly_dollar_price: v.pipe(v.number(), v.integer()),
      yearly_dollar_price: v.pipe(v.number(), v.integer()),
      monthly_seats_addon_dollar_price: v.pipe(v.number(), v.integer()),
      yearly_seats_addon_dollar_price: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'accountType' }),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const AccountSetupSchema = v.pipe(
  v.object({
    name: v.string(),
    type_id: v.string(),
    payment_method_id: v.optional(v.string()),
    period: v.optional(v.picklist(['monthly', 'yearly'])),
    extra_seats_block: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'accountSetup' }),
)

export type AccountSetup = v.InferOutput<typeof AccountSetupSchema>

export const AccountUpdateSetupSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      slug: v.string(),
      type_id: v.string(),
      extra_seats_block: v.pipe(v.number(), v.integer()),
      billing_name: v.string(),
      billing_email: v.string(),
      billing_details: v.string(),
    }),
  ),
  v.metadata({ ref: 'accountUpdateSetup' }),
)

export type AccountUpdateSetup = v.InferOutput<typeof AccountUpdateSetupSchema>

export const AccountAddMemberSetupSchema = v.pipe(
  v.partial(
    v.object({
      role: v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer']),
      email: v.string(),
    }),
  ),
  v.metadata({ ref: 'accountAddMemberSetup' }),
)

export type AccountAddMemberSetup = v.InferOutput<typeof AccountAddMemberSetupSchema>

export const AccountUpdateMemberSetupSchema = v.pipe(
  v.partial(
    v.object({
      role: v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer']),
      site_access: v.picklist(['all', 'none', 'selected']),
      site_ids: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'accountUpdateMemberSetup' }),
)

export type AccountUpdateMemberSetup = v.InferOutput<typeof AccountUpdateMemberSetupSchema>

export const AccountUsageCapabilitySchema = v.pipe(
  v.partial(
    v.object({ included: v.pipe(v.number(), v.integer()), used: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({ ref: 'accountUsageCapability' }),
)

export type AccountUsageCapability = v.InferOutput<typeof AccountUsageCapabilitySchema>

export const AccountMembershipSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      slug: v.string(),
      type: v.string(),
      capabilities: v.partial(
        v.object({
          sites: AccountUsageCapabilitySchema,
          collaborators: AccountUsageCapabilitySchema,
        }),
      ),
      billing_name: v.string(),
      billing_email: v.string(),
      billing_details: v.string(),
      billing_period: v.string(),
      payment_method_id: v.string(),
      type_name: v.string(),
      type_id: v.string(),
      owner_ids: v.array(v.string()),
      roles_allowed: v.array(v.string()),
      created_at: v.string(),
      updated_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'accountMembership' }),
)

export type AccountMembership = v.InferOutput<typeof AccountMembershipSchema>

export const AuditLogSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      account_id: v.string(),
      payload: v.pipe(
        v.partial(
          v.looseObject({
            actor_id: v.string(),
            actor_name: v.string(),
            actor_email: v.string(),
            action: v.string(),
            timestamp: v.string(),
            log_type: v.string(),
          }),
        ),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['actor_id', 'actor_name', 'actor_email', 'action', 'timestamp', 'log_type'].includes(
                key,
              ) || v.safeParse(v.object({}), value).success,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'auditLog' }),
)

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const AgentRunnerUserSchema = v.pipe(
  v.partial(
    v.object({ id: v.string(), full_name: v.string(), email: v.string(), avatar_url: v.string() }),
  ),
  v.metadata({ ref: 'agentRunnerUser' }),
)

export type AgentRunnerUser = v.InferOutput<typeof AgentRunnerUserSchema>

export const AgentRunnerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      site_id: v.string(),
      parent_agent_runner_id: v.string(),
      state: v.pipe(
        v.string(),
        v.description(
          'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done`, `cancelled` or `archived`.',
        ),
      ),
      created_at: v.string(),
      updated_at: v.string(),
      done_at: v.string(),
      title: v.string(),
      branch: v.string(),
      result_branch: v.string(),
      pr_url: v.string(),
      pr_branch: v.string(),
      pr_state: v.pipe(v.string(), v.description('One of `open`, `draft`, `merged` or `closed`.')),
      pr_number: v.pipe(v.number(), v.integer()),
      pr_is_being_created: v.boolean(),
      pr_error: v.string(),
      current_task: v.pipe(
        v.string(),
        v.description('What the agent is working on in the active session.'),
      ),
      result_diff: v.string(),
      sha: v.string(),
      merge_commit_sha: v.string(),
      merge_commit_error: v.string(),
      merge_commit_is_being_created: v.boolean(),
      base_deploy_id: v.string(),
      attached_file_keys: v.array(v.string()),
      active_session_created_at: v.string(),
      has_result_diff: v.pipe(
        v.boolean(),
        v.description(
          'Whether the run has changes, available from `GET /agent_runners/{agent_runner_id}/diff`.',
        ),
      ),
      latest_session_deploy_id: v.string(),
      latest_session_deploy_url: v.string(),
      preview_state: v.pipe(
        v.string(),
        v.description(
          'State of the deploy building the latest preview. Null until that deploy exists; `ready` once the preview is live.',
        ),
      ),
      user: AgentRunnerUserSchema,
    }),
  ),
  v.metadata({ ref: 'agentRunner' }),
)

export type AgentRunner = v.InferOutput<typeof AgentRunnerSchema>

export const AgentRunnerSetupSchema = v.pipe(
  v.object({
    prompt: v.string(),
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description("Branch to start from. Defaults to the site's production branch."),
      ),
    ),
    deploy_id: v.optional(
      v.pipe(v.string(), v.description('Deploy to start from. Takes precedence over `branch`.')),
    ),
    agent: v.optional(
      v.pipe(v.string(), v.description('Agent to run, for example `claude` or `codex`.')),
    ),
    model: v.optional(
      v.pipe(v.string(), v.description('Model for the agent to use. Omit to let Netlify choose.')),
    ),
    effort: v.optional(
      v.pipe(
        v.picklist(['low', 'medium', 'high']),
        v.description('Reasoning effort. Omit to let the agent decide.'),
      ),
    ),
    mode: v.optional(
      v.pipe(
        v.picklist(['normal', 'ask']),
        v.description(
          '`normal` (the default) changes code; `ask` answers questions without changing code.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'agentRunnerSetup' }),
)

export type AgentRunnerSetup = v.InferOutput<typeof AgentRunnerSetupSchema>

export const AgentRunnerSessionConfigSchema = v.pipe(
  v.partial(v.object({ agent: v.string(), model: v.string() })),
  v.metadata({ ref: 'agentRunnerSessionConfig' }),
)

export type AgentRunnerSessionConfig = v.InferOutput<typeof AgentRunnerSessionConfigSchema>

export const AgentRunnerSessionUsageSchema = v.pipe(
  v.partial(
    v.object({
      total_input_tokens: v.pipe(v.number(), v.integer()),
      total_output_tokens: v.pipe(v.number(), v.integer()),
      total_cached_input_tokens: v.pipe(v.number(), v.integer()),
      total_cached_output_tokens: v.pipe(v.number(), v.integer()),
      total_tokens: v.pipe(v.number(), v.integer()),
      total_credits_cost: v.pipe(v.number(), v.description('Credits the session used.')),
    }),
  ),
  v.metadata({ ref: 'agentRunnerSessionUsage' }),
)

export type AgentRunnerSessionUsage = v.InferOutput<typeof AgentRunnerSessionUsageSchema>

export const AgentRunnerSessionInteractionSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          'One of `question`, `authorization` or `setup_request`. Only questions can be answered; the others can only be skipped.',
        ),
      ),
      status: v.pipe(v.string(), v.description('One of `pending`, `answered` or `skipped`.')),
      payload: v.pipe(
        v.any(),
        v.description(
          'For a question, an array of questions, each with `question`, an optional `header`, `multiSelect` and `options` (each with `label` and an optional `description`). For `authorization` and `setup_request`, an object describing the request.',
        ),
      ),
      response: v.pipe(
        v.array(v.any()),
        v.description('Answers aligned to `payload`; null entries were skipped.'),
      ),
    }),
  ),
  v.metadata({ ref: 'agentRunnerSessionInteraction' }),
)

export type AgentRunnerSessionInteraction = v.InferOutput<
  typeof AgentRunnerSessionInteractionSchema
>

export const AgentRunnerSessionStepSchema = v.pipe(
  v.partial(v.object({ title: v.string(), message: v.string() })),
  v.metadata({ ref: 'agentRunnerSessionStep' }),
)

export type AgentRunnerSessionStep = v.InferOutput<typeof AgentRunnerSessionStepSchema>

export const AgentRunnerSessionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      agent_runner_id: v.string(),
      dev_server_id: v.string(),
      state: v.pipe(
        v.string(),
        v.description(
          'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done` or `cancelled`.',
        ),
      ),
      created_at: v.string(),
      updated_at: v.string(),
      done_at: v.string(),
      paused_at: v.pipe(
        v.string(),
        v.description('When the session paused waiting on an interaction. Null once it resumes.'),
      ),
      title: v.string(),
      prompt: v.string(),
      agent_config: AgentRunnerSessionConfigSchema,
      result: v.pipe(v.string(), v.description("The agent's summary of what it did.")),
      result_diff: v.string(),
      commit_sha: v.string(),
      deploy_id: v.string(),
      deploy_url: v.pipe(v.string(), v.description("URL of the session's deploy preview.")),
      duration: v.pipe(v.number(), v.integer()),
      usage: AgentRunnerSessionUsageSchema,
      interactions: v.pipe(
        v.record(v.string(), AgentRunnerSessionInteractionSchema),
        v.description(
          "Questions and requests from the agent, keyed by reference ID. A pending one pauses the session in `await_input` until it's answered or skipped.",
        ),
      ),
      steps: v.array(AgentRunnerSessionStepSchema),
      user: AgentRunnerUserSchema,
      attached_file_keys: v.array(v.string()),
      result_zip_file_name: v.string(),
      is_published: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'agentRunnerSession' }),
)

export type AgentRunnerSession = v.InferOutput<typeof AgentRunnerSessionSchema>

export const AgentRunnerSessionSetupSchema = v.pipe(
  v.partial(
    v.object({
      prompt: v.pipe(v.string(), v.description('What the agent should do. Required.')),
      agent: v.string(),
      model: v.pipe(
        v.string(),
        v.description('Model for the agent to use. Omit to let Netlify choose.'),
      ),
      mode: v.pipe(
        v.picklist(['normal', 'ask']),
        v.description(
          '`normal` (the default) changes code; `ask` answers questions without changing code.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'agentRunnerSessionSetup' }),
)

export type AgentRunnerSessionSetup = v.InferOutput<typeof AgentRunnerSessionSetupSchema>

export const AgentRunnerSessionAnswerSchema = v.pipe(
  v.object({
    refId: v.pipe(
      v.string(),
      v.description("Key of the pending interaction in the session's `interactions`."),
    ),
    response: v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(
          "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
        ),
      ),
    ),
    skipped: v.optional(
      v.pipe(v.boolean(), v.description('Skip the whole interaction instead of answering it.')),
    ),
    instruction: v.optional(
      v.pipe(v.string(), v.description('Instruction for the agent when skipping.')),
    ),
  }),
  v.metadata({ ref: 'agentRunnerSessionAnswer' }),
)

export type AgentRunnerSessionAnswer = v.InferOutput<typeof AgentRunnerSessionAnswerSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    message: v.string(),
  }),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const AgentRunnerErrorSchema = v.pipe(
  v.intersect([
    ErrorSchema,
    v.partial(
      v.object({
        error_code: v.pipe(
          v.string(),
          v.description('Machine-readable reason. Each operation lists the codes it can return.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'agentRunnerError' }),
)

export type AgentRunnerError = v.InferOutput<typeof AgentRunnerErrorSchema>

export const AgentRunnerHookSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      site_id: v.string(),
      title: v.string(),
      branch: v.string(),
      prompt: v.string(),
      agent: v.string(),
      url: v.string(),
      msg: v.string(),
      created_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'agentRunnerHook' }),
)

export type AgentRunnerHook = v.InferOutput<typeof AgentRunnerHookSchema>

export const AgentRunnerHookSetupSchema = v.pipe(
  v.partial(
    v.object({ title: v.string(), branch: v.string(), prompt: v.string(), agent: v.string() }),
  ),
  v.metadata({ ref: 'agentRunnerHookSetup' }),
)

export type AgentRunnerHookSetup = v.InferOutput<typeof AgentRunnerHookSetupSchema>

export const AgentRunnerHookCreatedSchema = v.pipe(
  v.intersect([AgentRunnerHookSchema, v.partial(v.object({ secret: v.string() }))]),
  v.metadata({ ref: 'agentRunnerHookCreated' }),
)

export type AgentRunnerHookCreated = v.InferOutput<typeof AgentRunnerHookCreatedSchema>

export const BuildSetupSchema = v.pipe(
  v.partial(v.object({ image: v.string(), clear_cache: v.boolean() })),
  v.metadata({ ref: 'buildSetup' }),
)

export type BuildSetup = v.InferOutput<typeof BuildSetupSchema>

export const BuildHookSetupSchema = v.pipe(
  v.partial(v.object({ title: v.string(), branch: v.string() })),
  v.metadata({ ref: 'buildHookSetup' }),
)

export type BuildHookSetup = v.InferOutput<typeof BuildHookSetupSchema>

export const BuildHookSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      title: v.string(),
      branch: v.string(),
      url: v.string(),
      site_id: v.string(),
      created_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'buildHook' }),
)

export type BuildHook = v.InferOutput<typeof BuildHookSchema>

export const DeployedBranchSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      deploy_id: v.string(),
      name: v.string(),
      slug: v.string(),
      url: v.string(),
      ssl_url: v.string(),
    }),
  ),
  v.metadata({ ref: 'deployedBranch' }),
)

export type DeployedBranch = v.InferOutput<typeof DeployedBranchSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      uid: v.string(),
      full_name: v.string(),
      avatar_url: v.string(),
      email: v.string(),
      affiliate_id: v.string(),
      site_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      created_at: v.string(),
      last_login: v.string(),
      login_providers: v.array(v.string()),
      onboarding_progress: v.partial(v.object({ slides: v.string() })),
    }),
  ),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const SiteFunctionSchema = v.pipe(
  v.partial(
    v.object({
      branch: v.string(),
      created_at: v.string(),
      functions: v.array(v.object({})),
      id: v.string(),
      log_type: v.string(),
      provider: v.string(),
    }),
  ),
  v.metadata({ ref: 'siteFunction' }),
)

export type SiteFunction = v.InferOutput<typeof SiteFunctionSchema>

export const DevServerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      site_id: v.string(),
      branch: v.string(),
      url: v.string(),
      state: v.string(),
      created_at: v.string(),
      updated_at: v.string(),
      starting_at: v.string(),
      error_at: v.string(),
      live_at: v.string(),
      done_at: v.string(),
      title: v.string(),
    }),
  ),
  v.metadata({ ref: 'devServer' }),
)

export type DevServer = v.InferOutput<typeof DevServerSchema>

export const DevServerHookSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      title: v.string(),
      branch: v.string(),
      url: v.string(),
      site_id: v.string(),
      created_at: v.string(),
      type: v.picklist(['new_dev_server', 'content_refresh']),
    }),
  ),
  v.metadata({ ref: 'devServerHook' }),
)

export type DevServerHook = v.InferOutput<typeof DevServerHookSchema>

export const DevServerHookSetupSchema = v.pipe(
  v.partial(
    v.object({
      title: v.string(),
      branch: v.string(),
      type: v.picklist(['new_dev_server', 'content_refresh']),
    }),
  ),
  v.metadata({ ref: 'devServerHookSetup' }),
)

export type DevServerHookSetup = v.InferOutput<typeof DevServerHookSetupSchema>

export const ProviderDefinitionSchema = v.pipe(
  v.partial(
    v.object({ token_env_var: v.string(), url_env_var: v.string(), models: v.array(v.string()) }),
  ),
  v.metadata({ ref: 'providerDefinition' }),
)

export type ProviderDefinition = v.InferOutput<typeof ProviderDefinitionSchema>

export const AiGatewayTokenSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(v.string(), v.description('The AI Gateway authentication token')),
      url: v.pipe(v.string(), v.description('AI gateway base url')),
      expires_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp when the token expires'),
      ),
    }),
  ),
  v.metadata({ ref: 'aiGatewayToken' }),
)

export type AiGatewayToken = v.InferOutput<typeof AiGatewayTokenSchema>

export const PageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
)
export const PerPageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
)
export const RetryCountParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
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
  content: { 'application/json': { schema: resolver(v.object({})) } },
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
  content: { 'application/octet-stream': { schema: resolver(v.file()) } },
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
