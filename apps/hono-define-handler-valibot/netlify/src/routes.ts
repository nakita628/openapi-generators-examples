import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CreateDatabaseRequestSchema = v.pipe(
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
)

export type CreateDatabaseRequest = v.InferOutput<typeof CreateDatabaseRequestSchema>

export const DatabaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      connection_string: v.pipe(
        v.string(),
        v.description('The connection string for the database'),
      ),
    }),
  ),
  v.description('Response containing the database connection string'),
)

export type DatabaseResponse = v.InferOutput<typeof DatabaseResponseSchema>

export const CreateDatabaseBranchRequestSchema = v.pipe(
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
)

export type CreateDatabaseBranchRequest = v.InferOutput<typeof CreateDatabaseBranchRequestSchema>

export const DatabaseBranchResponseSchema = v.pipe(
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
)

export type DatabaseBranchResponse = v.InferOutput<typeof DatabaseBranchResponseSchema>

export const DatabaseBranchComputeSchema = v.pipe(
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
)

export type DatabaseBranchCompute = v.InferOutput<typeof DatabaseBranchComputeSchema>

export const DatabaseBranchDetailSchema = v.pipe(
  v.partial(
    v.object({
      branch_id: v.pipe(v.string(), v.description('The branch identifier')),
      name: v.pipe(v.string(), v.description('The branch name')),
      connection_string: v.pipe(v.string(), v.description('The connection string for the branch')),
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
)

export type DatabaseBranchDetail = v.InferOutput<typeof DatabaseBranchDetailSchema>

export const DatabaseBranchesResponseSchema = v.pipe(
  v.partial(
    v.object({
      branches: v.pipe(
        v.array(DatabaseBranchDetailSchema),
        v.description('List of database branches'),
      ),
    }),
  ),
  v.description('Response containing a list of database branches'),
)

export type DatabaseBranchesResponse = v.InferOutput<typeof DatabaseBranchesResponseSchema>

export const DatabaseSnapshotMetadataSchema = v.pipe(
  v.partial(
    v.object({
      deploy: v.pipe(v.any(), v.description('Deploy information associated with the snapshot')),
      source: v.pipe(v.string(), v.description('The source that created the snapshot')),
    }),
  ),
  v.description('Metadata associated with a snapshot'),
)

export type DatabaseSnapshotMetadata = v.InferOutput<typeof DatabaseSnapshotMetadataSchema>

export const CreateDatabaseSnapshotRequestSchema = v.pipe(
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
)

export type CreateDatabaseSnapshotRequest = v.InferOutput<
  typeof CreateDatabaseSnapshotRequestSchema
>

export const DatabaseSnapshotSchema = v.pipe(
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
)

export type DatabaseSnapshot = v.InferOutput<typeof DatabaseSnapshotSchema>

export const DatabaseSnapshotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      snapshots: v.pipe(
        v.array(DatabaseSnapshotSchema),
        v.description('List of database snapshots'),
      ),
    }),
  ),
  v.description('Response containing a list of database snapshots'),
)

export type DatabaseSnapshotsResponse = v.InferOutput<typeof DatabaseSnapshotsResponseSchema>

export const RestoreDatabaseSnapshotRequestSchema = v.pipe(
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
)

export type RestoreDatabaseSnapshotRequest = v.InferOutput<
  typeof RestoreDatabaseSnapshotRequestSchema
>

export const DatabaseComputeSettingsRequestSchema = v.pipe(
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
)

export type DatabaseComputeSettingsRequest = v.InferOutput<
  typeof DatabaseComputeSettingsRequestSchema
>

export const DatabaseComputeSettingsSchema = v.pipe(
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
)

export type DatabaseComputeSettings = v.InferOutput<typeof DatabaseComputeSettingsSchema>

export const RunDatabaseMigrationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      dry_run: v.pipe(
        v.boolean(),
        v.description('If true, validates migrations without applying them.'),
      ),
    }),
  ),
  v.description('Request body for running database migrations'),
)

export type RunDatabaseMigrationsRequest = v.InferOutput<typeof RunDatabaseMigrationsRequestSchema>

export const ResetDatabaseBranchRequestSchema = v.pipe(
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
)

export type ResetDatabaseBranchRequest = v.InferOutput<typeof ResetDatabaseBranchRequestSchema>

export const ResetDatabaseBranchResponseSchema = v.pipe(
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
)

export type ResetDatabaseBranchResponse = v.InferOutput<typeof ResetDatabaseBranchResponseSchema>

export const DatabaseMigrationSchema = v.pipe(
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
)

export type DatabaseMigration = v.InferOutput<typeof DatabaseMigrationSchema>

export const ListDatabaseMigrationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      migrations: v.pipe(v.array(DatabaseMigrationSchema), v.description('List of migrations')),
    }),
  ),
  v.description('Response containing the list of migrations for a branch'),
)

export type ListDatabaseMigrationsResponse = v.InferOutput<
  typeof ListDatabaseMigrationsResponseSchema
>

export const DatabaseMigrationDetailSchema = v.pipe(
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
)

export type DatabaseMigrationDetail = v.InferOutput<typeof DatabaseMigrationDetailSchema>

export const DeployValidationsReportSecretScanResultSchema = v.partial(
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
)

export type DeployValidationsReportSecretScanResult = v.InferOutput<
  typeof DeployValidationsReportSecretScanResultSchema
>

export const DeployValidationsReportSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('The id of the deploy validations report')),
    deploy_id: v.pipe(v.string(), v.description('The id of the deploy')),
    secret_scan_result: DeployValidationsReportSecretScanResultSchema,
  }),
)

export type DeployValidationsReport = v.InferOutput<typeof DeployValidationsReportSchema>

export const SplitTestSetupSchema = v.partial(v.object({ branch_tests: v.object({}) }))

export type SplitTestSetup = v.InferOutput<typeof SplitTestSetupSchema>

export const SplitTestSchema = v.partial(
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
)

export type SplitTest = v.InferOutput<typeof SplitTestSchema>

export const SplitTestsSchema = v.array(SplitTestSchema)

export type SplitTests = v.InferOutput<typeof SplitTestsSchema>

export const ServiceInstanceSchema = v.partial(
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
)

export type ServiceInstance = v.InferOutput<typeof ServiceInstanceSchema>

export const ServiceSchema = v.partial(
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
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const FunctionScheduleSchema = v.partial(v.object({ name: v.string(), cron: v.string() }))

export type FunctionSchedule = v.InferOutput<typeof FunctionScheduleSchema>

export const DeploySchema = v.partial(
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
)

export type Deploy = v.InferOutput<typeof DeploySchema>

export const RepoInfoSchema = v.partial(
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
)

export type RepoInfo = v.InferOutput<typeof RepoInfoSchema>

export const SiteSchema = v.object({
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
})

export type Site = v.InferOutput<typeof SiteSchema>

export const SiteSetupSchema = v.intersect([
  SiteSchema,
  v.partial(v.object({ repo: RepoInfoSchema })),
])

export type SiteSetup = v.InferOutput<typeof SiteSetupSchema>

export const SubmissionSchema = v.partial(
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
)

export type Submission = v.InferOutput<typeof SubmissionSchema>

export const EnvVarValueSchema = v.pipe(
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
)

export type EnvVarValue = v.InferOutput<typeof EnvVarValueSchema>

export const EnvVarUserSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description("The user's unique identifier")),
    full_name: v.pipe(v.string(), v.description("The user's full name (first and last)")),
    email: v.pipe(v.string(), v.description("The user's email address")),
    avatar_url: v.pipe(v.string(), v.description("A URL pointing to the user's avatar")),
  }),
)

export type EnvVarUser = v.InferOutput<typeof EnvVarUserSchema>

export const EnvVarSchema = v.pipe(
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
)

export type EnvVar = v.InferOutput<typeof EnvVarSchema>

export const FormSchema = v.partial(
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
)

export type Form = v.InferOutput<typeof FormSchema>

export const IdentityUserSchema = v.partial(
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
)

export type IdentityUser = v.InferOutput<typeof IdentityUserSchema>

export const HookTypeSchema = v.partial(
  v.object({ name: v.string(), events: v.array(v.string()), fields: v.array(v.object({})) }),
)

export type HookType = v.InferOutput<typeof HookTypeSchema>

export const HookSchema = v.partial(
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
)

export type Hook = v.InferOutput<typeof HookSchema>

export const FileSchema = v.partial(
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
)

export type File = v.InferOutput<typeof FileSchema>

export const FunctionSchema = v.partial(
  v.object({ id: v.string(), name: v.string(), sha: v.string(), region: v.string() }),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const SnippetSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    site_id: v.string(),
    title: v.string(),
    general: v.string(),
    general_position: v.string(),
    goal: v.string(),
    goal_position: v.string(),
  }),
)

export type Snippet = v.InferOutput<typeof SnippetSchema>

export const PurgeSchema = v.partial(
  v.object({ site_id: v.string(), site_slug: v.string(), cache_tags: v.array(v.string()) }),
)

export type Purge = v.InferOutput<typeof PurgeSchema>

export const DeployEnvironmentVariableSchema = v.object({
  key: v.string(),
  value: v.string(),
  is_secret: v.boolean(),
  scopes: v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
})

export type DeployEnvironmentVariable = v.InferOutput<typeof DeployEnvironmentVariableSchema>

export const FunctionRouteSchema = v.partial(
  v.object({
    pattern: v.string(),
    literal: v.string(),
    expression: v.string(),
    methods: v.array(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])),
    prefer_static: v.boolean(),
  }),
)

export type FunctionRoute = v.InferOutput<typeof FunctionRouteSchema>

export const ExcludedFunctionRouteSchema = v.partial(
  v.object({ pattern: v.string(), literal: v.string(), expression: v.string() }),
)

export type ExcludedFunctionRoute = v.InferOutput<typeof ExcludedFunctionRouteSchema>

export const TrafficRulesRateLimitConfigSchema = v.partial(
  v.object({
    algorithm: v.literal('sliding_window'),
    window_size: v.pipe(v.number(), v.integer()),
    window_limit: v.pipe(v.number(), v.integer()),
  }),
)

export type TrafficRulesRateLimitConfig = v.InferOutput<typeof TrafficRulesRateLimitConfigSchema>

export const TrafficRulesAggregateConfigSchema = v.partial(
  v.object({ keys: v.array(v.partial(v.object({ type: v.picklist(['ip', 'domain']) }))) }),
)

export type TrafficRulesAggregateConfig = v.InferOutput<typeof TrafficRulesAggregateConfigSchema>

export const TrafficRulesConfigSchema = v.partial(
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
)

export type TrafficRulesConfig = v.InferOutput<typeof TrafficRulesConfigSchema>

export const FunctionConfigSchema = v.partial(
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
)

export type FunctionConfig = v.InferOutput<typeof FunctionConfigSchema>

export const DeployFilesSchema = v.pipe(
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
)

export type DeployFiles = v.InferOutput<typeof DeployFilesSchema>

export const PluginParamsSchema = v.partial(v.object({ pinned_version: v.string() }))

export type PluginParams = v.InferOutput<typeof PluginParamsSchema>

export const PluginSchema = v.partial(v.object({ package: v.string(), pinned_version: v.string() }))

export type Plugin = v.InferOutput<typeof PluginSchema>

export const BuildStatusSchema = v.partial(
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
)

export type BuildStatus = v.InferOutput<typeof BuildStatusSchema>

export const BuildSchema = v.partial(
  v.object({
    id: v.string(),
    deploy_id: v.string(),
    sha: v.string(),
    done: v.boolean(),
    error: v.string(),
    created_at: v.string(),
  }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const BuildLogMsgSchema = v.partial(
  v.object({
    message: v.string(),
    error: v.boolean(),
    section: v.picklist(['initializing', 'building', 'deploying', 'cleanup', 'postprocessing']),
  }),
)

export type BuildLogMsg = v.InferOutput<typeof BuildLogMsgSchema>

export const PluginRunDataSchema = v.partial(
  v.object({
    package: v.string(),
    version: v.string(),
    state: v.string(),
    reporting_event: v.string(),
    title: v.string(),
    summary: v.string(),
    text: v.string(),
  }),
)

export type PluginRunData = v.InferOutput<typeof PluginRunDataSchema>

export const PluginRunSchema = v.intersect([
  PluginRunDataSchema,
  v.partial(v.object({ deploy_id: v.string() })),
])

export type PluginRun = v.InferOutput<typeof PluginRunSchema>

export const MetadataSchema = v.object({})

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const DnsZoneSetupSchema = v.partial(
  v.object({ account_slug: v.string(), site_id: v.string(), name: v.string() }),
)

export type DnsZoneSetup = v.InferOutput<typeof DnsZoneSetupSchema>

export const DnsRecordSchema = v.partial(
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
)

export type DnsRecord = v.InferOutput<typeof DnsRecordSchema>

export const DnsZoneSchema = v.partial(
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
)

export type DnsZone = v.InferOutput<typeof DnsZoneSchema>

export const DnsZonesSchema = v.array(DnsZoneSchema)

export type DnsZones = v.InferOutput<typeof DnsZonesSchema>

export const DnsRecordCreateSchema = v.partial(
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
)

export type DnsRecordCreate = v.InferOutput<typeof DnsRecordCreateSchema>

export const DnsRecordsSchema = v.array(DnsRecordSchema)

export type DnsRecords = v.InferOutput<typeof DnsRecordsSchema>

export const SniCertificateSchema = v.partial(
  v.object({
    state: v.string(),
    domains: v.array(v.string()),
    created_at: v.string(),
    updated_at: v.string(),
    expires_at: v.string(),
  }),
)

export type SniCertificate = v.InferOutput<typeof SniCertificateSchema>

export const TicketSchema = v.partial(
  v.object({
    id: v.string(),
    client_id: v.string(),
    authorized: v.boolean(),
    created_at: v.string(),
  }),
)

export type Ticket = v.InferOutput<typeof TicketSchema>

export const AccessTokenSchema = v.partial(
  v.object({
    id: v.string(),
    access_token: v.string(),
    user_id: v.string(),
    user_email: v.string(),
    created_at: v.string(),
  }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AssetSchema = v.partial(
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
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetFormSchema = v.partial(
  v.object({ url: v.string(), fields: v.record(v.string(), v.string()) }),
)

export type AssetForm = v.InferOutput<typeof AssetFormSchema>

export const AssetSignatureSchema = v.partial(
  v.object({ form: AssetFormSchema, asset: AssetSchema }),
)

export type AssetSignature = v.InferOutput<typeof AssetSignatureSchema>

export const AssetPublicSignatureSchema = v.partial(v.object({ url: v.string() }))

export type AssetPublicSignature = v.InferOutput<typeof AssetPublicSignatureSchema>

export const DeployKeySchema = v.partial(
  v.object({ id: v.string(), public_key: v.string(), created_at: v.string() }),
)

export type DeployKey = v.InferOutput<typeof DeployKeySchema>

export const MemberSchema = v.partial(
  v.object({
    id: v.string(),
    full_name: v.string(),
    email: v.string(),
    avatar: v.string(),
    role: v.string(),
  }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const PaymentMethodSchema = v.partial(
  v.object({
    id: v.string(),
    method_name: v.string(),
    type: v.string(),
    state: v.string(),
    data: v.partial(v.object({ card_type: v.string(), last4: v.string(), email: v.string() })),
    created_at: v.string(),
    updated_at: v.string(),
  }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const AccountTypeSchema = v.partial(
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
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const AccountSetupSchema = v.object({
  name: v.string(),
  type_id: v.string(),
  payment_method_id: v.optional(v.string()),
  period: v.optional(v.picklist(['monthly', 'yearly'])),
  extra_seats_block: v.optional(v.pipe(v.number(), v.integer())),
})

export type AccountSetup = v.InferOutput<typeof AccountSetupSchema>

export const AccountUpdateSetupSchema = v.partial(
  v.object({
    name: v.string(),
    slug: v.string(),
    type_id: v.string(),
    extra_seats_block: v.pipe(v.number(), v.integer()),
    billing_name: v.string(),
    billing_email: v.string(),
    billing_details: v.string(),
  }),
)

export type AccountUpdateSetup = v.InferOutput<typeof AccountUpdateSetupSchema>

export const AccountAddMemberSetupSchema = v.partial(
  v.object({
    role: v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer']),
    email: v.string(),
  }),
)

export type AccountAddMemberSetup = v.InferOutput<typeof AccountAddMemberSetupSchema>

export const AccountUpdateMemberSetupSchema = v.partial(
  v.object({
    role: v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer']),
    site_access: v.picklist(['all', 'none', 'selected']),
    site_ids: v.array(v.string()),
  }),
)

export type AccountUpdateMemberSetup = v.InferOutput<typeof AccountUpdateMemberSetupSchema>

export const AccountUsageCapabilitySchema = v.partial(
  v.object({ included: v.pipe(v.number(), v.integer()), used: v.pipe(v.number(), v.integer()) }),
)

export type AccountUsageCapability = v.InferOutput<typeof AccountUsageCapabilitySchema>

export const AccountMembershipSchema = v.partial(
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
)

export type AccountMembership = v.InferOutput<typeof AccountMembershipSchema>

export const AuditLogSchema = v.partial(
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
)

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const AgentRunnerUserSchema = v.partial(
  v.object({ id: v.string(), full_name: v.string(), email: v.string(), avatar_url: v.string() }),
)

export type AgentRunnerUser = v.InferOutput<typeof AgentRunnerUserSchema>

export const AgentRunnerSchema = v.partial(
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
)

export type AgentRunner = v.InferOutput<typeof AgentRunnerSchema>

export const AgentRunnerSetupSchema = v.object({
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
})

export type AgentRunnerSetup = v.InferOutput<typeof AgentRunnerSetupSchema>

export const AgentRunnerSessionConfigSchema = v.partial(
  v.object({ agent: v.string(), model: v.string() }),
)

export type AgentRunnerSessionConfig = v.InferOutput<typeof AgentRunnerSessionConfigSchema>

export const AgentRunnerSessionUsageSchema = v.partial(
  v.object({
    total_input_tokens: v.pipe(v.number(), v.integer()),
    total_output_tokens: v.pipe(v.number(), v.integer()),
    total_cached_input_tokens: v.pipe(v.number(), v.integer()),
    total_cached_output_tokens: v.pipe(v.number(), v.integer()),
    total_tokens: v.pipe(v.number(), v.integer()),
    total_credits_cost: v.pipe(v.number(), v.description('Credits the session used.')),
  }),
)

export type AgentRunnerSessionUsage = v.InferOutput<typeof AgentRunnerSessionUsageSchema>

export const AgentRunnerSessionInteractionSchema = v.partial(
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
)

export type AgentRunnerSessionInteraction = v.InferOutput<
  typeof AgentRunnerSessionInteractionSchema
>

export const AgentRunnerSessionStepSchema = v.partial(
  v.object({ title: v.string(), message: v.string() }),
)

export type AgentRunnerSessionStep = v.InferOutput<typeof AgentRunnerSessionStepSchema>

export const AgentRunnerSessionSchema = v.partial(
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
)

export type AgentRunnerSession = v.InferOutput<typeof AgentRunnerSessionSchema>

export const AgentRunnerSessionSetupSchema = v.partial(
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
)

export type AgentRunnerSessionSetup = v.InferOutput<typeof AgentRunnerSessionSetupSchema>

export const AgentRunnerSessionAnswerSchema = v.object({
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
})

export type AgentRunnerSessionAnswer = v.InferOutput<typeof AgentRunnerSessionAnswerSchema>

export const ErrorSchema = v.object({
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
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const AgentRunnerErrorSchema = v.intersect([
  ErrorSchema,
  v.partial(
    v.object({
      error_code: v.pipe(
        v.string(),
        v.description('Machine-readable reason. Each operation lists the codes it can return.'),
      ),
    }),
  ),
])

export type AgentRunnerError = v.InferOutput<typeof AgentRunnerErrorSchema>

export const AgentRunnerHookSchema = v.partial(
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
)

export type AgentRunnerHook = v.InferOutput<typeof AgentRunnerHookSchema>

export const AgentRunnerHookSetupSchema = v.partial(
  v.object({ title: v.string(), branch: v.string(), prompt: v.string(), agent: v.string() }),
)

export type AgentRunnerHookSetup = v.InferOutput<typeof AgentRunnerHookSetupSchema>

export const AgentRunnerHookCreatedSchema = v.intersect([
  AgentRunnerHookSchema,
  v.partial(v.object({ secret: v.string() })),
])

export type AgentRunnerHookCreated = v.InferOutput<typeof AgentRunnerHookCreatedSchema>

export const BuildSetupSchema = v.partial(v.object({ image: v.string(), clear_cache: v.boolean() }))

export type BuildSetup = v.InferOutput<typeof BuildSetupSchema>

export const BuildHookSetupSchema = v.partial(v.object({ title: v.string(), branch: v.string() }))

export type BuildHookSetup = v.InferOutput<typeof BuildHookSetupSchema>

export const BuildHookSchema = v.partial(
  v.object({
    id: v.string(),
    title: v.string(),
    branch: v.string(),
    url: v.string(),
    site_id: v.string(),
    created_at: v.string(),
  }),
)

export type BuildHook = v.InferOutput<typeof BuildHookSchema>

export const DeployedBranchSchema = v.partial(
  v.object({
    id: v.string(),
    deploy_id: v.string(),
    name: v.string(),
    slug: v.string(),
    url: v.string(),
    ssl_url: v.string(),
  }),
)

export type DeployedBranch = v.InferOutput<typeof DeployedBranchSchema>

export const UserSchema = v.partial(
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
)

export type User = v.InferOutput<typeof UserSchema>

export const SiteFunctionSchema = v.partial(
  v.object({
    branch: v.string(),
    created_at: v.string(),
    functions: v.array(v.object({})),
    id: v.string(),
    log_type: v.string(),
    provider: v.string(),
  }),
)

export type SiteFunction = v.InferOutput<typeof SiteFunctionSchema>

export const DevServerSchema = v.partial(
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
)

export type DevServer = v.InferOutput<typeof DevServerSchema>

export const DevServerHookSchema = v.partial(
  v.object({
    id: v.string(),
    title: v.string(),
    branch: v.string(),
    url: v.string(),
    site_id: v.string(),
    created_at: v.string(),
    type: v.picklist(['new_dev_server', 'content_refresh']),
  }),
)

export type DevServerHook = v.InferOutput<typeof DevServerHookSchema>

export const DevServerHookSetupSchema = v.partial(
  v.object({
    title: v.string(),
    branch: v.string(),
    type: v.picklist(['new_dev_server', 'content_refresh']),
  }),
)

export type DevServerHookSetup = v.InferOutput<typeof DevServerHookSetupSchema>

export const ProviderDefinitionSchema = v.partial(
  v.object({ token_env_var: v.string(), url_env_var: v.string(), models: v.array(v.string()) }),
)

export type ProviderDefinition = v.InferOutput<typeof ProviderDefinitionSchema>

export const AiGatewayTokenSchema = v.partial(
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
)

export type AiGatewayToken = v.InferOutput<typeof AiGatewayTokenSchema>

export const PageParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const PerPageParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const RetryCountParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)

export const NetlifyAuthSecurityScheme = {
  type: 'oauth2',
  flows: { implicit: { authorizationUrl: 'https://app.netlify.com/authorize', scopes: {} } },
}

export const DevServerHookSetupRequestBody = {
  content: { 'application/json': { schema: DevServerHookSetupSchema } },
  required: true,
}
export const CreateServiceInstanceConfigRequestBody = {
  content: { 'application/json': { schema: v.object({}) } },
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: SnippetSchema } },
  required: true,
}
export const DeployFilesRequestBody = {
  content: { 'application/json': { schema: DeployFilesSchema } },
  required: true,
}
export const UploadDeployFileFileBodyRequestBody = {
  content: { 'application/octet-stream': { schema: v.file() } },
  required: true,
}
export const SiteSetupRequestBody = {
  content: { 'application/json': { schema: SiteSetupSchema } },
  required: true,
}
export const BuildHookSetupRequestBody = {
  content: { 'application/json': { schema: BuildHookSetupSchema } },
  required: true,
}
export const HookRequestBody = {
  content: { 'application/json': { schema: HookSchema } },
  required: true,
}
export const SplitTestSetupRequestBody = {
  content: { 'application/json': { schema: SplitTestSetupSchema } },
  required: true,
}
export const DatabaseComputeSettingsRequestRequestBody = {
  content: { 'application/json': { schema: DatabaseComputeSettingsRequestSchema } },
  required: true,
}

export const ErrorResponse = {
  description: 'error',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const getSitesHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      filter: v.picklist(['all', 'owner', 'guest']),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SiteSchema),
})

export const postSitesHandler = defineHandler({
  query: v.partial(
    v.object({
      configure_dns: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: SiteSetupSchema,
  response: SiteSchema,
})

export const getSitesSiteIdHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: SiteSchema,
})

export const deleteSitesSiteIdHandler = defineHandler({ param: v.object({ site_id: v.string() }) })

export const patchSitesSiteIdHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: SiteSetupSchema,
  response: SiteSchema,
})

export const getSitesSiteIdSslHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: SniCertificateSchema,
})

export const postSitesSiteIdSslHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({ certificate: v.string(), key: v.string(), ca_certificates: v.string() }),
  ),
  response: SniCertificateSchema,
})

export const getSitesSiteIdSslCertificatesHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.object({ domain: v.string() }),
  response: v.array(SniCertificateSchema),
})

export const getSitesSiteIdFunctionsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(v.object({ filter: v.string() })),
  response: v.array(SiteFunctionSchema),
})

export const getSitesSiteIdFormsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(FormSchema),
})

export const deleteSitesSiteIdFormsFormIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), form_id: v.string() }),
})

export const getSitesSiteIdSubmissionsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SubmissionSchema),
})

export const getSitesSiteIdFilesHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(FileSchema),
})

export const getSitesSiteIdAssetsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(AssetSchema),
})

export const postSitesSiteIdAssetsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.object({
    name: v.string(),
    size: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content_type: v.string(),
    visibility: v.optional(v.string()),
  }),
  response: AssetSignatureSchema,
})

export const getSitesSiteIdAssetsAssetIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), asset_id: v.string() }),
  response: AssetSchema,
})

export const putSitesSiteIdAssetsAssetIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), asset_id: v.string() }),
  query: v.object({ state: v.string() }),
  response: AssetSchema,
})

export const deleteSitesSiteIdAssetsAssetIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), asset_id: v.string() }),
})

export const getSitesSiteIdAssetsAssetIdPublicSignatureHandler = defineHandler({
  param: v.object({ site_id: v.string(), asset_id: v.string() }),
  response: AssetPublicSignatureSchema,
})

export const getSitesSiteIdFilesFilePathHandler = defineHandler({
  param: v.object({ site_id: v.string(), file_path: v.string() }),
  response: FileSchema,
})

export const getSitesSiteIdSnippetsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(SnippetSchema),
})

export const postSitesSiteIdSnippetsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: SnippetSchema,
  response: SnippetSchema,
})

export const getSitesSiteIdSnippetsSnippetIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), snippet_id: v.string() }),
  response: SnippetSchema,
})

export const putSitesSiteIdSnippetsSnippetIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), snippet_id: v.string() }),
  json: SnippetSchema,
})

export const deleteSitesSiteIdSnippetsSnippetIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), snippet_id: v.string() }),
})

export const getSitesSiteIdMetadataHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: MetadataSchema,
})

export const putSitesSiteIdMetadataHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: MetadataSchema,
})

export const getSitesSiteIdBuildHooksHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(BuildHookSchema),
})

export const postSitesSiteIdBuildHooksHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: BuildHookSetupSchema,
  response: BuildHookSchema,
})

export const getSitesSiteIdBuildHooksIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  response: BuildHookSchema,
})

export const putSitesSiteIdBuildHooksIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  json: BuildHookSetupSchema,
})

export const deleteSitesSiteIdBuildHooksIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
})

export const getSitesSiteIdDeploysHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({
      'deploy-previews': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      production: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      state: v.picklist([
        'new',
        'pending_review',
        'accepted',
        'rejected',
        'enqueued',
        'building',
        'uploading',
        'uploaded',
        'preparing',
        'prepared',
        'processing',
        'processed',
        'ready',
        'error',
        'retrying',
      ]),
      branch: v.string(),
      'latest-published': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(DeploySchema),
})

export const postSitesSiteIdDeploysHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({
      'deploy-previews': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      production: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      state: v.picklist([
        'new',
        'pending_review',
        'accepted',
        'rejected',
        'enqueued',
        'building',
        'uploading',
        'uploaded',
        'preparing',
        'prepared',
        'processing',
        'processed',
        'ready',
        'error',
        'retrying',
      ]),
      branch: v.string(),
      'latest-published': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      title: v.string(),
    }),
  ),
  json: DeployFilesSchema,
  response: DeploySchema,
})

export const getSitesSiteIdDeploysDeployIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), deploy_id: v.string() }),
  response: DeploySchema,
})

export const putSitesSiteIdDeploysDeployIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), deploy_id: v.string() }),
  query: v.partial(v.object({ commit_ref: v.string() })),
  json: DeployFilesSchema,
  response: DeploySchema,
})

export const deleteSitesSiteIdDeploysDeployIdHandler = defineHandler({
  param: v.object({ deploy_id: v.string(), site_id: v.string() }),
})

export const postSitesSiteIdDeploysDeployIdRestoreHandler = defineHandler({
  param: v.object({ site_id: v.string(), deploy_id: v.string() }),
  response: DeploySchema,
})

export const getSitesSiteIdBuildsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(BuildSchema),
})

export const postSitesSiteIdBuildsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({
      branch: v.string(),
      clear_cache: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      commit_sha: v.string(),
      draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      image: v.string(),
      review_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      template_id: v.string(),
      title: v.string(),
    }),
  ),
  form: v.partial(
    v.object({
      zip: v.pipe(
        v.file(),
        v.description(
          "A zip file containing the site files to build.\nOnly used with Content-Type 'multipart/form-data'.\nAlternatively, set Content-Type to 'application/zip' and send the zip as the raw request body (no 'zip' parameter needed).\n",
        ),
      ),
    }),
  ),
  response: BuildSchema,
})

export const getSitesSiteIdDeployedBranchesHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(DeployedBranchSchema),
})

export const putSitesSiteIdUnlinkRepoHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: SiteSchema,
})

export const putSitesSiteIdEnableHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
})

export const putSitesSiteIdDisableHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.object({ reason: v.string() }),
})

export const getSitesSiteIdDnsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(DnsZoneSchema),
})

export const putSitesSiteIdDnsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(DnsZoneSchema),
})

export const putSitesSiteIdRollbackHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
})

export const postSitesSiteIdAgentRunnersHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: AgentRunnerSetupSchema,
  response: AgentRunnerSchema,
})

export const getSitesSiteIdServiceInstancesHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(ServiceInstanceSchema),
})

export const postSitesSiteIdServicesAddonInstancesHandler = defineHandler({
  param: v.object({ site_id: v.string(), addon: v.string() }),
  json: v.object({}),
  response: ServiceInstanceSchema,
})

export const getSitesSiteIdServicesAddonInstancesInstanceIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }),
  response: ServiceInstanceSchema,
})

export const putSitesSiteIdServicesAddonInstancesInstanceIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }),
  json: v.object({}),
})

export const deleteSitesSiteIdServicesAddonInstancesInstanceIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }),
})

export const getSitesSiteIdIdentityIdentityIdUsersUserIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), identity_id: v.string(), user_id: v.string() }),
  response: IdentityUserSchema,
})

export const postSitesSiteIdIdentityIdentityIdUsersLookupHandler = defineHandler({
  param: v.object({ site_id: v.string(), identity_id: v.string() }),
  json: v.object({ email: v.string() }),
  response: IdentityUserSchema,
})

export const getSitesSiteIdTrafficSplitsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: SplitTestsSchema,
})

export const postSitesSiteIdTrafficSplitsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: SplitTestSetupSchema,
  response: SplitTestSchema,
})

export const getSitesSiteIdTrafficSplitsSplitTestIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), split_test_id: v.string() }),
  response: SplitTestSchema,
})

export const putSitesSiteIdTrafficSplitsSplitTestIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), split_test_id: v.string() }),
  json: SplitTestSetupSchema,
  response: SplitTestSchema,
})

export const postSitesSiteIdTrafficSplitsSplitTestIdPublishHandler = defineHandler({
  param: v.object({ site_id: v.string(), split_test_id: v.string() }),
})

export const postSitesSiteIdTrafficSplitsSplitTestIdUnpublishHandler = defineHandler({
  param: v.object({ site_id: v.string(), split_test_id: v.string() }),
})

export const getSitesSiteIdDevServersHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(DevServerSchema),
})

export const postSitesSiteIdDevServersHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(v.object({ branch: v.string() })),
  response: v.array(DevServerSchema),
})

export const deleteSitesSiteIdDevServersHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(v.object({ branch: v.string() })),
})

export const getSitesSiteIdDevServersDevServerIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), dev_server_id: v.string() }),
  response: DevServerSchema,
})

export const postSitesSiteIdDevServersDevServerIdStateHandler = defineHandler({
  param: v.object({ site_id: v.string(), dev_server_id: v.string() }),
  json: v.object({
    state: v.picklist(['starting', 'live', 'error', 'done']),
    task_id: v.optional(v.string()),
    error: v.optional(v.string()),
  }),
  response: DevServerSchema,
})

export const getSitesSiteIdDevServerHooksHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: v.array(DevServerHookSchema),
})

export const postSitesSiteIdDevServerHooksHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: DevServerHookSetupSchema,
  response: DevServerHookSchema,
})

export const getSitesSiteIdDevServerHooksIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  response: DevServerHookSchema,
})

export const putSitesSiteIdDevServerHooksIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  json: DevServerHookSetupSchema,
})

export const deleteSitesSiteIdDevServerHooksIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
})

export const getSitesSiteIdAiGatewayTokenHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: AiGatewayTokenSchema,
})

export const getSitesSiteIdDatabaseHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(v.object({ role: v.picklist(['netlifydb_owner', 'netlifydb_readonly']) })),
  response: DatabaseResponseSchema,
})

export const postSitesSiteIdDatabaseHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: CreateDatabaseRequestSchema,
  response: DatabaseResponseSchema,
})

export const deleteSitesSiteIdDatabaseHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
})

export const postSitesSiteIdDatabaseBranchHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: CreateDatabaseBranchRequestSchema,
  response: DatabaseBranchResponseSchema,
})

export const getSitesSiteIdDatabaseBranchesHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: DatabaseBranchesResponseSchema,
})

export const getSitesSiteIdDatabaseBranchBranchIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), branch_id: v.string() }),
  query: v.partial(v.object({ role: v.picklist(['netlifydb_owner', 'netlifydb_readonly']) })),
  response: DatabaseBranchResponseSchema,
})

export const deleteSitesSiteIdDatabaseBranchBranchIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), branch_id: v.string() }),
})

export const postSitesSiteIdDatabaseBranchBranchIdResetHandler = defineHandler({
  param: v.object({ site_id: v.string(), branch_id: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      role: v.picklist(['netlifydb_owner', 'netlifydb_readonly']),
    }),
  ),
  json: ResetDatabaseBranchRequestSchema,
  response: ResetDatabaseBranchResponseSchema,
})

export const putSitesSiteIdDatabaseBranchBranchIdComputeSettingsHandler = defineHandler({
  param: v.object({ site_id: v.string(), branch_id: v.string() }),
  json: DatabaseComputeSettingsRequestSchema,
  response: DatabaseComputeSettingsSchema,
})

export const getSitesSiteIdDatabaseComputeSettingsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: DatabaseComputeSettingsSchema,
})

export const putSitesSiteIdDatabaseComputeSettingsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: DatabaseComputeSettingsRequestSchema,
  response: DatabaseComputeSettingsSchema,
})

export const deleteSitesSiteIdDatabaseComputeSettingsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
})

export const getSitesSiteIdDatabaseMigrationsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(v.object({ branch: v.string() })),
  response: ListDatabaseMigrationsResponseSchema,
})

export const getSitesSiteIdDatabaseMigrationsNameHandler = defineHandler({
  param: v.object({ site_id: v.string(), name: v.string() }),
  query: v.partial(v.object({ branch: v.string() })),
  response: DatabaseMigrationDetailSchema,
})

export const postSitesSiteIdDatabaseMigrationsDeployIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), deploy_id: v.string() }),
  json: RunDatabaseMigrationsRequestSchema,
})

export const postSitesSiteIdDatabaseSnapshotHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: CreateDatabaseSnapshotRequestSchema,
  response: DatabaseSnapshotSchema,
})

export const getSitesSiteIdDatabaseSnapshotsHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: DatabaseSnapshotsResponseSchema,
})

export const deleteSitesSiteIdDatabaseSnapshotSnapshotIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), snapshot_id: v.string() }),
})

export const postSitesSiteIdDatabaseSnapshotSnapshotIdRestoreHandler = defineHandler({
  param: v.object({ site_id: v.string(), snapshot_id: v.string() }),
  json: RestoreDatabaseSnapshotRequestSchema,
})

export const getAccountsAccountIdEnvHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  query: v.partial(
    v.object({
      context_name: v.picklist([
        'all',
        'dev',
        'dev-server',
        'branch-deploy',
        'deploy-preview',
        'production',
      ]),
      scope: v.picklist(['builds', 'functions', 'runtime', 'post-processing']),
      site_id: v.string(),
    }),
  ),
  response: v.array(EnvVarSchema),
})

export const postAccountsAccountIdEnvHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  query: v.partial(v.object({ site_id: v.string() })),
  json: v.array(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'The existing or new name of the key, if you wish to rename it (case-sensitive)',
          ),
        ),
        scopes: v.pipe(
          v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
          v.description(
            'The scopes that this environment variable is set to (Pro plans and above)',
          ),
        ),
        values: v.array(EnvVarValueSchema),
        is_secret: v.pipe(
          v.boolean(),
          v.description(
            "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
          ),
        ),
      }),
    ),
  ),
  response: v.array(EnvVarSchema),
})

export const getAccountsAccountIdEnvKeyHandler = defineHandler({
  param: v.object({ account_id: v.string(), key: v.string() }),
  query: v.partial(v.object({ site_id: v.string() })),
  response: EnvVarSchema,
})

export const putAccountsAccountIdEnvKeyHandler = defineHandler({
  param: v.object({ account_id: v.string(), key: v.string() }),
  query: v.partial(v.object({ site_id: v.string() })),
  json: v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'The existing or new name of the key, if you wish to rename it (case-sensitive)',
        ),
      ),
      scopes: v.pipe(
        v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
        v.description('The scopes that this environment variable is set to (Pro plans and above)'),
      ),
      values: v.array(EnvVarValueSchema),
      is_secret: v.pipe(
        v.boolean(),
        v.description(
          "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
        ),
      ),
    }),
  ),
  response: EnvVarSchema,
})

export const deleteAccountsAccountIdEnvKeyHandler = defineHandler({
  param: v.object({ account_id: v.string(), key: v.string() }),
  query: v.partial(v.object({ site_id: v.string() })),
})

export const patchAccountsAccountIdEnvKeyHandler = defineHandler({
  param: v.object({ account_id: v.string(), key: v.string() }),
  query: v.partial(v.object({ site_id: v.string() })),
  json: v.partial(
    v.object({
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
          'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
        ),
      ),
      context_parameter: v.pipe(
        v.string(),
        v.description(
          'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
        ),
      ),
      value: v.pipe(v.string(), v.description("The environment variable's unencrypted value")),
    }),
  ),
  response: EnvVarSchema,
})

export const deleteAccountsAccountIdEnvKeyValueIdHandler = defineHandler({
  param: v.object({ account_id: v.string(), id: v.string(), key: v.string() }),
  query: v.partial(v.object({ site_id: v.string() })),
})

export const getAccountsTypesHandler = defineHandler({ response: v.array(AccountTypeSchema) })

export const getAccountsHandler = defineHandler({ response: v.array(AccountMembershipSchema) })

export const postAccountsHandler = defineHandler({
  json: AccountSetupSchema,
  response: AccountMembershipSchema,
})

export const getAccountsAccountIdHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  response: AccountMembershipSchema,
})

export const putAccountsAccountIdHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  json: AccountUpdateSetupSchema,
  response: AccountMembershipSchema,
})

export const deleteAccountsAccountIdHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
})

export const getAccountsAccountIdAuditHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  query: v.partial(
    v.object({
      query: v.string(),
      log_type: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(AuditLogSchema),
})

export const getAccountsAccountIdAiGatewayTokenHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  response: AiGatewayTokenSchema,
})

export const getApiV1SitesSiteIdEnvHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({
      context_name: v.picklist([
        'all',
        'dev',
        'dev-server',
        'branch-deploy',
        'deploy-preview',
        'production',
      ]),
      scope: v.picklist(['builds', 'functions', 'runtime', 'post_processing']),
    }),
  ),
  response: v.array(EnvVarSchema),
})

export const postPurgeHandler = defineHandler({ json: PurgeSchema })

export const postDeploysDeployIdCancelHandler = defineHandler({
  param: v.object({ deploy_id: v.string() }),
  response: DeploySchema,
})

export const getDeploysDeployIdHandler = defineHandler({
  param: v.object({ deploy_id: v.string() }),
  response: DeploySchema,
})

export const deleteDeploysDeployIdHandler = defineHandler({
  param: v.object({ deploy_id: v.string() }),
})

export const postDeploysDeployIdLockHandler = defineHandler({
  param: v.object({ deploy_id: v.string() }),
  response: DeploySchema,
})

export const postDeploysDeployIdUnlockHandler = defineHandler({
  param: v.object({ deploy_id: v.string() }),
  response: DeploySchema,
})

export const putDeploysDeployIdFilesPathHandler = defineHandler({
  param: v.object({ deploy_id: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: FileSchema,
})

export const putDeploysDeployIdFunctionsNameHandler = defineHandler({
  param: v.object({ deploy_id: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      runtime: v.string(),
      invocation_mode: v.string(),
      timeout: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-nf-retry-count': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: FunctionSchema,
})

export const putDeploysDeployIdServerCodeShaHandler = defineHandler({
  param: v.object({ deploy_id: v.string(), code_sha: v.string() }),
  query: v.partial(
    v.object({
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-nf-retry-count': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const putDeploysDeployIdEdgeFunctionsCodeShaHandler = defineHandler({
  param: v.object({ deploy_id: v.string(), code_sha: v.string() }),
  header: v.partial(
    v.object({
      'x-nf-retry-count': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getBuildsBuildIdHandler = defineHandler({
  param: v.object({ build_id: v.string() }),
  response: BuildSchema,
})

export const postBuildsBuildIdLogHandler = defineHandler({
  param: v.object({ build_id: v.string() }),
})

export const postBuildsBuildIdStartHandler = defineHandler({
  param: v.object({ build_id: v.string() }),
  query: v.partial(
    v.object({ buildbot_version: v.string(), build_version: v.string(), task_id: v.string() }),
  ),
})

export const getAccountIdBuildsStatusHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  response: v.array(BuildStatusSchema),
})

export const getFormsFormIdSubmissionsHandler = defineHandler({
  param: v.object({ form_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SubmissionSchema),
})

export const getHooksHandler = defineHandler({
  query: v.object({
    site_id: v.string(),
    form_id: v.optional(v.string()),
    event: v.optional(v.string()),
  }),
  response: v.array(HookSchema),
})

export const postHooksHandler = defineHandler({
  query: v.object({ site_id: v.string() }),
  json: HookSchema,
  response: HookSchema,
})

export const getHooksHookIdHandler = defineHandler({
  param: v.object({ hook_id: v.string() }),
  response: HookSchema,
})

export const putHooksHookIdHandler = defineHandler({
  param: v.object({ hook_id: v.string() }),
  json: HookSchema,
  response: HookSchema,
})

export const deleteHooksHookIdHandler = defineHandler({ param: v.object({ hook_id: v.string() }) })

export const postHooksHookIdEnableHandler = defineHandler({
  param: v.object({ hook_id: v.string() }),
  response: HookSchema,
})

export const getHooksTypesHandler = defineHandler({
  query: v.partial(v.object({ site_id: v.string() })),
  response: v.array(HookTypeSchema),
})

export const postOauthTicketsHandler = defineHandler({
  query: v.object({ client_id: v.string() }),
  json: v.partial(v.object({ message: v.string() })),
  response: TicketSchema,
})

export const getOauthTicketsTicketIdHandler = defineHandler({
  param: v.object({ ticket_id: v.string() }),
  response: TicketSchema,
})

export const postOauthTicketsTicketIdExchangeHandler = defineHandler({
  param: v.object({ ticket_id: v.string() }),
  response: AccessTokenSchema,
})

export const getDeployKeysHandler = defineHandler({ response: v.array(DeployKeySchema) })

export const postDeployKeysHandler = defineHandler({ response: DeployKeySchema })

export const getDeployKeysKeyIdHandler = defineHandler({
  param: v.object({ key_id: v.string() }),
  response: DeployKeySchema,
})

export const deleteDeployKeysKeyIdHandler = defineHandler({
  param: v.object({ key_id: v.string() }),
})

export const getAccountSlugSitesHandler = defineHandler({
  param: v.object({ account_slug: v.string() }),
  query: v.partial(
    v.object({
      name: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SiteSchema),
})

export const postAccountSlugSitesHandler = defineHandler({
  param: v.object({ account_slug: v.string() }),
  query: v.partial(
    v.object({
      configure_dns: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: SiteSetupSchema,
  response: SiteSchema,
})

export const getAccountSlugMembersHandler = defineHandler({
  param: v.object({ account_slug: v.string() }),
  response: v.array(MemberSchema),
})

export const postAccountSlugMembersHandler = defineHandler({
  param: v.object({ account_slug: v.string() }),
  json: AccountAddMemberSetupSchema,
  response: v.array(MemberSchema),
})

export const getAccountSlugMembersMemberIdHandler = defineHandler({
  param: v.object({ account_slug: v.string(), member_id: v.string() }),
  response: MemberSchema,
})

export const putAccountSlugMembersMemberIdHandler = defineHandler({
  param: v.object({ account_slug: v.string(), member_id: v.string() }),
  json: AccountUpdateMemberSetupSchema,
  response: MemberSchema,
})

export const deleteAccountSlugMembersMemberIdHandler = defineHandler({
  param: v.object({ account_slug: v.string(), member_id: v.string() }),
})

export const getBillingPaymentMethodsHandler = defineHandler({
  response: v.array(PaymentMethodSchema),
})

export const getAgentRunnersHandler = defineHandler({
  query: v.object({
    site_id: v.string(),
    account_id: v.string(),
    page: v.optional(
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
    ),
    per_page: v.optional(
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
    ),
    state: v.optional(v.string()),
    title: v.optional(v.string()),
    branch: v.optional(v.string()),
    result_branch: v.optional(v.string()),
    user_id: v.optional(v.string()),
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.array(AgentRunnerSchema),
})

export const postAgentRunnersHandler = defineHandler({
  query: v.object({
    site_id: v.string(),
    deploy_id: v.optional(v.string()),
    branch: v.optional(v.string()),
    prompt: v.optional(v.string()),
    agent: v.optional(v.string()),
    model: v.optional(v.string()),
    parent_agent_runner_id: v.optional(v.string()),
    dev_server_image: v.optional(v.string()),
    file_keys: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: AgentRunnerSchema,
})

export const getAgentRunnersAgentRunnerIdHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string() }),
  response: AgentRunnerSchema,
})

export const deleteAgentRunnersAgentRunnerIdHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string() }),
})

export const patchAgentRunnersAgentRunnerIdHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string() }),
  response: AgentRunnerSchema,
})

export const postAgentRunnersAgentRunnerIdStopHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string() }),
})

export const getAgentRunnersAgentRunnerIdDiffHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      strip_binary: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postAgentRunnersAgentRunnerIdArchiveHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string() }),
})

export const getAgentRunnersAgentRunnerIdSessionsHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      state: v.string(),
      from: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      to: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      order_by: v.picklist(['asc', 'desc']),
    }),
  ),
  response: v.array(AgentRunnerSessionSchema),
})

export const postAgentRunnersAgentRunnerIdSessionsHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string() }),
  query: v.partial(
    v.object({
      prompt: v.string(),
      agent: v.string(),
      model: v.string(),
      file_keys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: AgentRunnerSessionSetupSchema,
  response: AgentRunnerSessionSchema,
})

export const getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
  response: AgentRunnerSessionSchema,
})

export const deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
})

export const patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
  query: v.partial(
    v.object({
      is_published: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AgentRunnerSessionSchema,
})

export const postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopHandler = defineHandler({
  param: v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
})

export const postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersHandler =
  defineHandler({
    param: v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
    json: AgentRunnerSessionAnswerSchema,
    response: AgentRunnerSessionSchema,
  })

export const getSubmissionsSubmissionIdHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
  query: v.partial(
    v.object({
      query: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SubmissionSchema),
})

export const deleteSubmissionsSubmissionIdHandler = defineHandler({
  param: v.object({ submission_id: v.string() }),
})

export const getServicesIndexHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(ServiceSchema),
})

export const getServicesAddonNameHandler = defineHandler({
  param: v.object({ addonName: v.string() }),
  response: ServiceSchema,
})

export const getServicesAddonNameManifestHandler = defineHandler({
  param: v.object({ addonName: v.string() }),
  response: v.object({}),
})

export const getUserHandler = defineHandler({ response: UserSchema })

export const getDnsZonesHandler = defineHandler({
  query: v.partial(v.object({ account_slug: v.string() })),
  response: DnsZonesSchema,
})

export const postDnsZonesHandler = defineHandler({
  json: DnsZoneSetupSchema,
  response: DnsZoneSchema,
})

export const getDnsZonesZoneIdHandler = defineHandler({
  param: v.object({ zone_id: v.string() }),
  response: DnsZoneSchema,
})

export const deleteDnsZonesZoneIdHandler = defineHandler({
  param: v.object({ zone_id: v.string() }),
})

export const putDnsZonesZoneIdTransferHandler = defineHandler({
  param: v.object({ zone_id: v.string() }),
  query: v.object({
    account_id: v.string(),
    transfer_account_id: v.string(),
    transfer_user_id: v.string(),
  }),
  response: DnsZoneSchema,
})

export const getDnsZonesZoneIdDnsRecordsHandler = defineHandler({
  param: v.object({ zone_id: v.string() }),
  response: DnsRecordsSchema,
})

export const postDnsZonesZoneIdDnsRecordsHandler = defineHandler({
  param: v.object({ zone_id: v.string() }),
  json: DnsRecordCreateSchema,
  response: DnsRecordSchema,
})

export const getDnsZonesZoneIdDnsRecordsDnsRecordIdHandler = defineHandler({
  param: v.object({ zone_id: v.string(), dns_record_id: v.string() }),
  response: DnsRecordSchema,
})

export const deleteDnsZonesZoneIdDnsRecordsDnsRecordIdHandler = defineHandler({
  param: v.object({ zone_id: v.string(), dns_record_id: v.string() }),
})

export const getAiGatewayProvidersHandler = defineHandler({
  response: v.partial(v.object({ providers: v.record(v.string(), ProviderDefinitionSchema) })),
})
